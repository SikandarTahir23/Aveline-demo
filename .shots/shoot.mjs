// Zero-dep CDP screenshot driver (Node 22 global WebSocket).
// Connects to a headless Chrome DevTools websocket, seeds the persisted cart,
// walks the checkout flow, and captures each step at 1280px and 390px.
import fs from "node:fs";

const BASE = "http://127.0.0.1:3007";
const OUT = decodeURIComponent(new URL("./", import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, "$1");
const DEBUG = process.env.CDP_PORT || "9222";

const CART = {
  state: { lines: [
    { productId: "pr1", size: "M", quantity: 1 },
    { productId: "pr2", size: "S", quantity: 2 },
  ] },
  version: 0,
};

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

  const evId = async (expr) => (await S("Runtime.evaluate", { expression: expr, returnByValue: true })).result.value;

  async function shoot(name, width, height = 1000) {
    await S("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 2, mobile: width < 500 });
    await sleep(650);
    const { data } = await S("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
    fs.writeFileSync(`${OUT}${name}.png`, Buffer.from(data, "base64"));
    console.log("shot:", name, `${width}px`);
  }

  async function goto(url) {
    await S("Page.navigate", { url });
    await sleep(1800);
  }

  // Fill the input/select whose associated <label> text starts with `label`.
  const fillByLabel = (label, val, tag = "input") => evId(`(()=>{
    const labels=[...document.querySelectorAll('label')];
    const lb=labels.find(l=>l.textContent.trim().toLowerCase().startsWith(${JSON.stringify(label.toLowerCase())}));
    if(!lb)return 'no-label:'+${JSON.stringify(label)};
    const el=document.getElementById(lb.htmlFor);
    if(!el)return 'no-control';
    const proto=el.tagName==='SELECT'?window.HTMLSelectElement.prototype:window.HTMLInputElement.prototype;
    const set=Object.getOwnPropertyDescriptor(proto,'value').set;
    set.call(el, ${JSON.stringify(val)});
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
    el.dispatchEvent(new Event('blur',{bubbles:true}));
    return 'ok';})()`);

  // Click the (last) button whose text includes `text`.
  const clickBtn = (text) => evId(`(()=>{
    const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.toLowerCase().includes(${JSON.stringify(text.toLowerCase())}));
    if(!b.length)return 'no-btn:'+${JSON.stringify(text)};
    b[b.length-1].click();return 'ok';})()`);

  const clickRadio = (text) => evId(`(()=>{
    const r=[...document.querySelectorAll('[role=radio]')].find(x=>x.textContent.toLowerCase().includes(${JSON.stringify(text.toLowerCase())}));
    if(!r)return 'no-radio';r.click();return 'ok';})()`);

  // 1) Empty-bag guard (no seed yet)
  await goto(`${BASE}/checkout`);
  await shoot("01-empty-1280", 1280, 900);
  await shoot("01-empty-390", 390, 900);

  // 2) Seed cart + reload -> Step 1 Shipping
  await evId(`localStorage.setItem('aveline-cart', ${JSON.stringify(JSON.stringify(CART))}); 'seeded'`);
  await goto(`${BASE}/checkout`);
  await shoot("02-shipping-1280", 1280, 1150);
  await shoot("02-shipping-390", 390, 1250);

  // Fill shipping
  console.log("fill full:", await fillByLabel("full", "Layla Haddad"));
  console.log("fill addr:", await fillByLabel("address", "Villa 12, Jumeirah Beach Road"));
  console.log("fill city:", await fillByLabel("city", "Dubai"));
  console.log("fill emirate:", await fillByLabel("emirate", "Dubai"));
  console.log("fill phone:", await fillByLabel("phone", "0501234567"));
  await sleep(300);

  // Continue -> Step 2 Delivery
  console.log("continue1:", await clickBtn("continue"));
  await sleep(900);
  await shoot("03-delivery-1280", 1280, 1000);
  await shoot("03-delivery-390", 390, 1050);

  // pick Express then continue -> Step 3 Payment
  console.log("express:", await clickRadio("express"));
  await sleep(400);
  console.log("continue2:", await clickBtn("continue"));
  await sleep(1500); // Stripe Elements mount
  await shoot("04-payment-1280", 1280, 1150);
  await shoot("04-payment-390", 390, 1250);

  // Continue -> Step 4 Review (payment advance button reads "Review order")
  console.log("continue3:", await clickBtn("review order"));
  await sleep(1200);
  await shoot("05-review-1280", 1280, 1200);
  await shoot("05-review-390", 390, 1300);

  // Place Order -> confirmation
  console.log("place:", await clickBtn("place order"));
  await sleep(2200); // stubbed 1200ms + draw
  await shoot("06-confirm-1280", 1280, 900);
  await shoot("06-confirm-390", 390, 950);

  console.log("DONE");
  process.exit(0);
}

main().catch((e) => { console.error("FAIL:", e); process.exit(1); });
