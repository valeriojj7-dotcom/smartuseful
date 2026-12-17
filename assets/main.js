document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("newsletter-form");
 if(form){form.addEventListener("submit",e=>{e.preventDefault();
  const email=document.getElementById("newsletter-email").value.trim();
  const consent=document.getElementById("newsletter-consent").checked;
  const msg=document.getElementById("newsletter-msg");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.textContent="Please enter a valid email address.";msg.className="error";return;}
  if(!consent){msg.textContent="Please tick the consent box so we know you want updates.";msg.className="error";return;}
  const list=JSON.parse(localStorage.getItem("smartuseful_newsletter")||"[]");
  if(!list.includes(email))list.push(email);
  localStorage.setItem("smartuseful_newsletter",JSON.stringify(list));
  msg.className="result";msg.textContent="Saved on this device. Email delivery is not connected yet, so no email has been sent. We will only email you after a provider is connected and you confirm.";
  form.reset();});}
 const searchInput=document.getElementById("site-search");
 if(searchInput && window.SMARTUSEFUL_INDEX){
  const out=document.getElementById("search-results");
  const render=q=>{const items=window.SMARTUSEFUL_INDEX.filter(x=>(x.title+" "+x.description+" "+x.category).toLowerCase().includes(q.toLowerCase()));
   out.innerHTML=items.length?items.map(x=>`<div class="card"><span class="tag">${x.category}</span><h3><a href="${x.url}">${x.title}</a></h3><p>${x.description}</p></div>`).join(""):"<p>No results. Try another keyword.</p>";};
  render("");searchInput.addEventListener("input",()=>render(searchInput.value));
 }
});
