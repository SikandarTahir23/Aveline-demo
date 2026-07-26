// Zero-dep CDP screenshot driver for the Phase 6 pages (Home, About).
// Captures each at 1280px and 390px for the §11 visual check. Mirrors shoot.mjs.
import fs from "node:fs";

const BASE = process.env.SHOOT_BASE || "http://127.0.0.1:3007";
const OUT = decodeURIComponent(new URL("./", import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, "$1");
const DEBUG = process.env.CDP_PORT || "9222";

async function wsList() {
  const r = await fetch(`http://127.0.0.1:${DEBUG}/json/version`);
  return (await r.json()).webSocketDebuggerUrl;
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let id = 0;
    const pending = new Map();
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
      }
    };
    ws.onerror = (e) => reject(e);
    ws.onopen = () => resolve({
      send: (method, params = {}, sessionId) =>
        new Promise((res, rej) => {
          const _id = ++id;
          pending.set(_id, { res, rej });
          ws.send(JSON.stringify({ id: _id, method, params, sessionId }));
        }),
    });
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const { send } = await connect(await wsList());
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId);

  await S("Page.enable");
  await S("Runtime.enable");

  async function shoot(name, width, height = 1000) {
    await S("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 2, mobile: width < 500 });
    await sleep(1200); // let scroll-reveal + hero cascade settle
    const { data } = await S("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
    fs.writeFileSync(`${OUT}${name}.png`, Buffer.from(data, "base64"));
    console.log("shot:", name, `${width}px`);
  }

  async function goto(url) {
    await S("Page.navigate", { url });
    await sleep(2200);
  }

  await goto(`${BASE}/`);
  await shoot("home-1280", 1280, 3200);
  await goto(`${BASE}/`);
  await shoot("home-390", 390, 4200);

  await goto(`${BASE}/about`);
  await shoot("about-1280", 1280, 2600);
  await goto(`${BASE}/about`);
  await shoot("about-390", 390, 3400);

  console.log("DONE");
  process.exit(0);
}

main().catch((e) => { console.error("FAIL:", e); process.exit(1); });
