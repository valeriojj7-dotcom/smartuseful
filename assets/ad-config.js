// Adsterra GitHub site codes 2026-12-17: Native 32919569, 728x90, 300x250. Adult ads OFF.
window.SMARTUSEFUL_ADS = { enabled: true };
document.addEventListener("DOMContentLoaded", () => {
  const native = '<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/3aadebcd91303f338ed6b30e56c67629"><\/script><div id="container-3aadebcd91303f338ed6b30e56c67629"></div>';
  const banner728 = "<script>atOptions={'key':'0f3a0a6a0b8c7ed1f5b9b58f4ea6a5f0','format':'iframe','height':90,'width':728,'params':{}};<\/script><script src='https://www.highperformanceformat.com/0f3a0a6a0b8c7ed1f5b9b58f4ea6a5f0/invoke.js'><\/script>";
  const banner300 = "<script>atOptions={'key':'818676e29110bc3142890b1b1770cbc8','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src='https://www.highperformanceformat.com/818676e29110bc3142890b1b1770cbc8/invoke.js'><\/script>";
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
