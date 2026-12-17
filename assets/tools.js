const $=id=>document.getElementById(id);
const show=(id,text,err=false)=>{const e=$(id);if(e){e.textContent=text;e.className=err?"error":"result";}};
const download=(blob,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);};
async function copyText(t){await navigator.clipboard.writeText(t);alert("Copied.");}
document.addEventListener("DOMContentLoaded",()=>{
 const tool=document.body.dataset.tool; if(!tool)return;
 if(tool==="word-counter"){const f=()=>{const t=$("input").value;const words=t.trim()?t.trim().split(/\s+/).length:0;
  show("out",`Words: ${words}\nCharacters: ${t.length}\nCharacters (no spaces): ${t.replace(/\s/g,"").length}\nSentences: ${(t.match(/[.!?]+/g)||[]).length}\nParagraphs: ${t.trim()?t.trim().split(/\n\s*\n/).length:0}\nReading time: ${Math.max(1,Math.ceil(words/200))} min`);};
  $("input").addEventListener("input",f);f();}
 if(tool==="case-converter"){document.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>{let t=$("input").value;const c=b.dataset.case;
  if(c==="upper")t=t.toUpperCase();if(c==="lower")t=t.toLowerCase();
  if(c==="title")t=t.toLowerCase().replace(/\b\w/g,m=>m.toUpperCase());
  if(c==="sentence")t=t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,m=>m.toUpperCase());
  if(c==="camel")t=t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g,(m,g)=>g.toUpperCase());
  if(c==="snake")t=t.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_");
  $("input").value=t;show("out",t||"Enter text first.",!t);});
  $("copy").onclick=()=>copyText($("input").value);}
 if(tool==="password-generator"){$("generate").onclick=()=>{const len=Math.min(128,Math.max(8,+$("length").value||16));
  let chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";if($("symbols").checked)chars+="!@#$%^&*()-_=+[]{}<>?";
  const arr=new Uint32Array(len);crypto.getRandomValues(arr);let p=[...arr].map(n=>chars[n%chars.length]).join("");
  $("password").value=p;show("out",`Generated a ${len}-character password locally in your browser. Store it in a password manager.`);};
  $("copy").onclick=()=>copyText($("password").value);}
 if(tool==="age-calculator"){$("calc").onclick=()=>{const v=$("dob").value;if(!v)return show("out","Please choose your date of birth.",true);
  const dob=new Date(v+"T00:00:00"),now=new Date();if(dob>now)return show("out","Date of birth cannot be in the future.",true);
  let y=now.getFullYear()-dob.getFullYear(),m=now.getMonth()-dob.getMonth(),d=now.getDate()-dob.getDate();
  if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}if(m<0){y--;m+=12;}
  const days=Math.floor((now-dob)/86400000);const next=new Date(now.getFullYear(),dob.getMonth(),dob.getDate());if(next<now)next.setFullYear(now.getFullYear()+1);
  show("out",`Age: ${y} years, ${m} months, ${d} days\nTotal days lived: ${days.toLocaleString()}\nNext birthday: ${next.toDateString()} (in ${Math.ceil((next-now)/86400000)} days)`);};}
 if(tool==="unit-converter"){const conv={km_mi:v=>v*0.621371,mi_km:v=>v*1.60934,kg_lb:v=>v*2.20462,lb_kg:v=>v*0.453592,c_f:v=>v*9/5+32,f_c:v=>(v-32)*5/9,m_ft:v=>v*3.28084,ft_m:v=>v*0.3048,l_gal:v=>v*0.264172,gal_l:v=>v*3.78541};
  $("convert").onclick=()=>{const v=parseFloat($("value").value);if(isNaN(v))return show("out","Enter a number.",true);
   const type=$("type").value;show("out",`${v} → ${conv[type](v).toLocaleString(undefined,{maximumFractionDigits:6})} (${$("type").selectedOptions[0].text})`);};}
 if(tool==="email-writer"){$("generate").onclick=()=>{const name=$("name").value.trim(),to=$("recipient").value.trim()||"there",
   purpose=$("purpose").value,tone=$("tone").value,details=$("details").value.trim();
   if(!details)return show("out","Add the key details so the email is specific.",true);
   const open={friendly:`Hi ${to},`,professional:`Dear ${to},`,formal:`Dear ${to},`}[tone];
   const bodies={followup:`I hope you are well. I am following up on ${details}. Please let me know the next step or a good time to discuss.`,
    request:`I am writing to request ${details}. I would appreciate your help, and I am happy to provide any additional information you need.`,
    apology:`I am sorry about ${details}. I understand the inconvenience, and I am taking steps to put it right.`,
    introduction:`I would like to introduce myself regarding ${details}. I would welcome a short conversation to explore whether we can work together.`,
    thankyou:`Thank you for ${details}. I truly appreciate your time and support.`};
   const close={friendly:"Best regards,",professional:"Kind regards,",formal:"Yours faithfully,"}[tone];
   const text=`${open}\n\n${bodies[purpose]}\n\n${close}\n${name||"[Your name]"}`;
   $("output").value=text;show("out","Draft created. Review and personalize before sending.");};
  $("copy").onclick=()=>copyText($("output").value);}
 if(tool==="cv-builder"){const build=()=>{const v=id=>$(id).value.trim();
   if(!v("fullname")||!v("email")){show("out","Full name and email are required.",true);return null;}
   return `${v("fullname")}\n${v("role")}\n${v("email")} ${v("phone")?"| "+v("phone"):""} ${v("location")?"| "+v("location"):""}\n\nSUMMARY\n${v("summary")}\n\nEXPERIENCE\n${v("experience")}\n\nEDUCATION\n${v("education")}\n\nSKILLS\n${v("skills")}`;};
  $("preview").onclick=()=>{const t=build();if(t)show("out",t);};
  $("download").onclick=()=>{const t=build();if(t)download(new Blob([t],{type:"text/plain"}),"smartuseful-cv.txt");};
  $("print").onclick=()=>{const t=build();if(!t)return;const w=window.open("","_blank");w.document.write(`<pre style="font-family:Arial;white-space:pre-wrap">${t.replace(/</g,"&lt;")}</pre>`);w.document.close();w.print();};}
 if(tool==="qr-code-generator"){$("generate").onclick=()=>{const t=$("text").value.trim();if(!t)return show("out","Enter text or a URL.",true);
   $("qr").innerHTML="";new QRCode($("qr"),{text:t,width:256,height:256,correctLevel:QRCode.CorrectLevel.M});
   show("out","QR code generated locally. Test it with your phone before printing.");};
  $("download").onclick=()=>{const img=$("qr").querySelector("img"),canvas=$("qr").querySelector("canvas");
   if(canvas)canvas.toBlob(b=>download(b,"smartuseful-qr.png"));
   else if(img){const a=document.createElement("a");a.href=img.src;a.download="smartuseful-qr.png";a.click();}
   else show("out","Generate a QR code first.",true);};}
 if(tool==="image-resizer"){let img=new Image(),url="";
  $("file").onchange=e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/"))return show("out","Choose an image file.",true);
   url=URL.createObjectURL(f);img.onload=()=>{$("width").value=img.naturalWidth;$("height").value=img.naturalHeight;show("out",`Loaded ${img.naturalWidth} × ${img.naturalHeight}px.`);};img.src=url;};
  $("resize").onclick=()=>{if(!img.naturalWidth)return show("out","Choose an image first.",true);
   const w=+$("width").value,h=+$("height").value;if(w<1||h<1||w>10000||h>10000)return show("out","Enter width and height between 1 and 10000.",true);
   const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);
   c.toBlob(b=>{download(b,"smartuseful-resized.png");show("out",`Downloaded resized image: ${w} × ${h}px.`);},"image/png");};}
 // PDF tools
 const needPdf=()=>{if(!window.PDFLib){show("out","PDF library did not load. Check your connection and refresh.",true);return false;}return true;};
 if(tool==="pdf-merger"){$("merge").onclick=async()=>{if(!needPdf())return;const files=[...$("files").files];
   if(files.length<2)return show("out","Choose at least two PDF files.",true);
   try{const out=await PDFLib.PDFDocument.create();
    for(const f of files){const doc=await PDFLib.PDFDocument.load(await f.arrayBuffer());
     const pages=await out.copyPages(doc,doc.getPageIndices());pages.forEach(p=>out.addPage(p));}
    const bytes=await out.save();download(new Blob([bytes],{type:"application/pdf"}),"smartuseful-merged.pdf");
    show("out",`Merged ${files.length} PDFs into ${out.getPageCount()} pages.`);}
   catch(e){show("out","Could not merge. One file may be encrypted or damaged.",true);}};}
 if(tool==="pdf-splitter"){$("split").onclick=async()=>{if(!needPdf())return;const f=$("file").files[0];
   if(!f)return show("out","Choose a PDF file.",true);
   try{const src=await PDFLib.PDFDocument.load(await f.arrayBuffer());const total=src.getPageCount();
    const spec=$("pages").value.trim();let idx=[];
    if(!spec)idx=src.getPageIndices();
    else{for(const part of spec.split(",")){const [a,b]=part.trim().split("-").map(Number);
      if(!a||a<1||a>total||(b&&(b<a||b>total)))return show("out",`Invalid page range. This PDF has ${total} pages.`,true);
      for(let i=a;i<=(b||a);i++)idx.push(i-1);}}
    const out=await PDFLib.PDFDocument.create();const pages=await out.copyPages(src,idx);pages.forEach(p=>out.addPage(p));
    download(new Blob([await out.save()],{type:"application/pdf"}),"smartuseful-split.pdf");
    show("out",`Extracted ${idx.length} page(s) from ${total}.`);}
   catch(e){show("out","Could not split. The file may be encrypted or damaged.",true);}};}
 if(tool==="pdf-compressor"){$("compress").onclick=async()=>{if(!needPdf())return;const f=$("file").files[0];
   if(!f)return show("out","Choose a PDF file.",true);
   try{const doc=await PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});
    doc.setProducer("SmartUseful PDF Compressor");
    const bytes=await doc.save({useObjectStreams:true});
    download(new Blob([bytes],{type:"application/pdf"}),"smartuseful-compressed.pdf");
    const pct=((1-bytes.length/f.size)*100).toFixed(1);
    show("out",`Original: ${(f.size/1024).toFixed(1)} KB\nOptimized: ${(bytes.length/1024).toFixed(1)} KB\nChange: ${pct}% smaller.\nNote: this re-saves and optimizes PDF structure in your browser. Image-heavy PDFs may need stronger image recompression for large reductions.`);}
   catch(e){show("out","Could not process this PDF. It may be encrypted or damaged.",true);}};}
});
