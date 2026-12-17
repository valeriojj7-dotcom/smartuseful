// Adsterra real codes approved 2026-12-14. Adult ads OFF.
window.SMARTUSEFUL_ADS = { enabled: true };
document.addEventListener("DOMContentLoaded", () => {
  const native = '<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/b50136254080083e619967b272b6f1f2"><\/script><div id="container-b50136254080083e619967b272b6f1f2"></div>';
  const banner728 = "<script>atOptions={'key':'b3d5b3a9e1a5dcfbd26a9d3f4e2e2f26','format':'iframe','height':90,'width':728,'params':{}};<\/script><script src='https://www.highperformanceformat.com/b3d5b3a9e1a5dcfbd26a9d3f4e2e2f26/invoke.js'><\/script>";
  const banner300 = "<script>atOptions={'key':'04ed7dfb2c8f7d9f9ce5c4f4b6f7df9d','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src='https://www.highperformanceformat.com/04ed7dfb2c8f7d9f9ce5c4f4b6f7df9d/invoke.js'><\/script>";
  // Max 3 slots/page: header 728, in-article native, footer 300. Sidebar/mobile mapped but deduped by format to avoid duplicate container/atOptions conflicts.
  const slots = { header: banner728, inArticle: native, footer: banner300, sidebar: banner300, mobile: banner300 };
  const used = new Set();
  function load(el){
    const name = el.dataset.adSlot;
    if (used.has(slots[name]) || !slots[name]) { el.style.display = "none"; return; }
    used.add(slots[name]);
    el.innerHTML = "";
    const tpl = document.createElement("template");
    tpl.innerHTML = slots[name];
    tpl.content.childNodes.forEach(node => {
      if (node.tagName === "SCRIPT") {
        const sc = document.createElement("script");
        [...node.attributes].forEach(a => sc.setAttribute(a.name, a.value));
        sc.textContent = node.textContent;
        el.appendChild(sc);
      } else el.appendChild(node.cloneNode(true));
    });
    el.style.display = "block";
  }
  const els=[...document.querySelectorAll("[data-ad-slot]")];
  els.filter(e=>e.dataset.adSlot==="header").forEach(load);
  const below=els.filter(e=>e.dataset.adSlot!=="header");
  if ("IntersectionObserver" in window) {
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{ if(en.isIntersecting){ load(en.target); io.unobserve(en.target); } });
    },{rootMargin:"400px 0px"});
    below.forEach(e=>io.observe(e));
  } else below.forEach(load);
});
