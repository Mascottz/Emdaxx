const iconPaths=[
'<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M1.5 20h21M9 17l-.5 3m6.5-3 .5 3"/>',
'<rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M9 9h6v6H9z"/>',
'<path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 4l-4 16"/>',
'<path d="M12 19V4m-5 5 5-5 5 5M4 15v5h16v-5"/>',
'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M10.5 7v3.5l2.5 2"/>',
'<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M1.5 20h21M8 9h8m-3-2 3 2-3 2M16 13H8m3-2-3 2 3 2"/>',
'<rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M9 12h6m-3-3v6"/>'
];
const icon=(i)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[i]}</svg>`;
const app=document.getElementById('app');
if(app) app.addEventListener('error',e=>{
  const t=e.target;
  if(t && t.tagName==='IMG' && t.hasAttribute('data-cover')){
    const box=t.closest('.journal-cover, .article-cover');
    if(box) box.hidden=true;
  }
},true);
const services=[['01','Laptop & desktop repair','From screens and batteries to charging issues, we help bring your computer back to life.'],['02','Motherboard repair','Careful diagnosis and repair for the little components doing the big work.'],['03','Software solutions','Slow computer? We can help with software issues, installation, updates and more.'],['04','Upgrades & maintenance','Give your device room to grow with upgrades and preventative care.'],['05','Diagnostics','Not sure what is wrong? We will take a closer look and help you understand your options.'],['06','Buy & sell computers','Looking for a computer or ready to part with one? Let’s find the right fit.'],['07','BIOS reprogramming','Help with firmware issues and BIOS chip reprogramming for compatible computers.']];

// ---- Default/fallback data (used if CMS is unavailable) ----
const defaultArticles=[
  {slug:'5-simple-ways-to-keep-your-laptop-running-smoothly',category:'DEVICE CARE',title:'5 simple ways to keep your laptop running smoothly',summary:'A little regular care can make a big difference to your laptop. Keep vents clear, install updates, back up important files, and use your device on a clean, flat surface. If something does not feel right, get it checked before the issue grows.',body_html:`<p>Your laptop does a lot of work in a small space. Heat, storage pressure and neglected updates can turn a reliable machine into one that feels frustratingly slow. These checks are a useful place to start before assuming you need a replacement.</p><h2>1. Give it room to breathe</h2><p>Use your laptop on a firm surface rather than a bed or cushion. Soft material can block the vents and trap heat. If the fan is constantly loud or the case feels unusually hot, shut the machine down and have the cooling system checked. Do not spray liquid into the vents.</p><h2>2. Make space on the drive</h2><p>A nearly full drive can affect updates and everyday performance. Review large downloads and files you no longer need, then move important documents to a backup drive or trusted cloud storage. Empty the recycle bin only after checking its contents.</p><h2>3. Keep updates under control</h2><p>Operating system and application updates can fix security problems and improve compatibility. Install them from trusted sources, keep the charger connected during major updates and restart when prompted. If an update repeatedly fails, make a note of the error rather than trying random fixes.</p><h2>4. Protect your files before trouble starts</h2><p>Keep at least one separate copy of documents, photos and work projects. Test that you can open the backup. A computer can fail without warning, and a backup stored only on the same laptop will not help if its drive stops working.</p><h2>5. Pay attention to small changes</h2><p>A loose charging port, flickering screen or battery that suddenly drains deserves attention. Stop using a swollen battery and disconnect the charger if it is safe to do so. Tell your technician when the problem started and what changed; those details can make diagnosis more useful.</p>`},
  {slug:'is-it-time-to-upgrade-your-computer',category:'UPGRADES',title:'Is it time to upgrade your computer?',summary:'If your computer struggles with everyday tasks, an upgrade may be worth considering. Depending on your device, more memory or a solid-state drive could make a noticeable difference. Ask a technician to check compatibility first.',body_html:`<p>A slow computer is not always a broken computer. The right upgrade can make a familiar machine easier to use, but the best choice depends on what is actually slowing it down. Start by noticing when the delay happens: during startup, with many browser tabs open, or only in a particular application.</p><h2>Storage: the everyday difference</h2><p>If your computer still uses a mechanical hard drive, moving to a compatible solid-state drive can improve startup and application loading. Storage capacity matters too: choose enough room for your files and leave some free space. Before replacing a drive, back up your data and ask how your files and operating system will be transferred.</p><h2>Memory: room to work</h2><p>Memory, often called RAM, helps a computer manage active tasks. If it slows down with several applications or browser tabs open, additional RAM may help. Some laptops have soldered memory or limited slots, so the model needs to be checked before buying a part.</p><h2>When an upgrade is not the answer</h2><p>A failing battery, overheating, damaged motherboard or malware can feel like a performance problem. Adding memory will not fix those faults. Older devices may also have compatibility limits that make a repair or replacement more sensible.</p><h2>Before you spend</h2><p>Write down the model, your main applications and the problem you want to solve. Ask for a diagnosis and an explanation of compatible options. Emdax can help you weigh an upgrade against the cost of another computer, without assuming that newer is always better.</p>`},
  {slug:'what-to-check-before-buying-a-used-laptop',category:'BUYING GUIDE',title:'What to check before buying a used laptop',summary:'Look beyond appearances. Check the screen, keyboard, ports and battery, and make sure the specifications suit the work you need to do. It is also worth asking about the device’s history and testing it before you buy.',body_html:`<p>A used laptop can be a practical choice for work, school or a home office. The important question is not simply whether it turns on, but whether its condition and specifications match what you need it to do.</p><h2>Start with the work you actually do</h2><p>List your essential applications, the files you handle and whether you need to carry the laptop regularly. Check the processor, memory and storage against the requirements of your software. A machine for documents and browsing may have different needs from one used for design or video editing.</p><h2>Inspect the parts you touch</h2><p>Look closely at the hinges, casing and screen. Open and close the lid gently, test the keyboard and touchpad, and check the webcam, speakers and wireless connection. Plug into available ports where possible. Cosmetic wear is not automatically a problem, but cracks around hinges or a loose charging socket deserve a closer look.</p><h2>Ask about the battery and charger</h2><p>Battery life varies with age and use. Ask about its condition, check that the charger connects securely, and find out whether a replacement battery is available for that model. A laptop that works only when plugged in may still be useful, but the price and your expectations should reflect that.</p><h2>Check access and ownership</h2><p>Make sure the seller can remove their accounts and that the device is not locked to an organisation or previous owner. Ask about its history, any repairs and what happens if a fault is discovered after purchase. Never rely on appearance alone.</p><h2>Make an informed choice</h2><p>Compare the total cost, including any upgrades or repairs you expect to need. If you are unsure, ask Emdax about current computer availability and what to check for your particular use.</p>`}
];
const defaultProducts=[{name:'Dell Latitude 7400',brand:'Dell',smallWidth:575,imageWidth:862,condition:'Second hand',price:'₦295,000',specs:['Intel Core i5, 8th generation','8 GB RAM','256 GB storage','Touchscreen','Backlit keyboard'],image:'assets/dell-latitude-7400-optimized.webp',smallImage:'assets/dell-latitude-7400-small.webp',alt:'Second hand Dell Latitude 7400 laptop'},{name:'HP EliteBook 840 G3',brand:'HP',smallWidth:450,imageWidth:675,condition:'UK used',price:'₦290,000',specs:['Intel Core i5, 7th generation','256 GB storage','Backlit keyboard','Original charger'],image:'assets/hp-elitebook-840-g3-optimized.webp',smallImage:'assets/hp-elitebook-840-g3-small.webp',alt:'UK used HP EliteBook 840 G3 laptop'}];

let posts = defaultArticles.map(p => ({...p}));
let products = defaultProducts.map(p => ({...p}));

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

// Blog bodies pasted as plain text (from docs/word processors) lose their
// formatting in the browser. Detect that and rebuild simple structure:
// blank line = new paragraph, short standalone line = heading, tab/pipe
// rows = table, leading "-"/numbered lines = list, "Title: ..." = bold lead.
// Bodies that already contain block HTML are returned untouched.
function formatPostBody(body){
  const raw=String(body??'');
  if(/<\s*(?:p|h[1-6]|ul|ol|li|table|blockquote|pre|div|section|article)[\s>]/i.test(raw)) return raw;
  const escInline=(s)=>esc(s)
    .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
    .replace(/(^|[^*])\*(\S(?:[^*]*\S)?)\*/g,'$1<em>$2</em>');
  const isHeading=(line)=>{
    const x=line.trim();
    return x.length>=3 && x.length<=90 && x.split(/\s+/).length<=14
      && !/[.!?;,]$/.test(x) && /^[A-Z0-9"“‘(]/.test(x);
  };
  const isSepRow=(cells)=>cells.length>0 && cells.every(c=>/^:?-{2,}:?$/.test(c));
  const trimCellEdges=(cells)=>{
    const c=[...cells];
    while(c.length && c[0]==='') c.shift();
    while(c.length && c[c.length-1]==='') c.pop();
    return c;
  };
  const tableCells=(line, nextLine)=>{
    if(line.includes('\t')) return trimCellEdges(line.split('\t').map(c=>c.trim()));
    const pipes=(line.match(/\|/g)||[]).length;
    if(pipes>=2) return trimCellEdges(line.split('|').map(c=>c.trim()));
    if(pipes===1){
      const x=line.trim();
      const nextCells=nextLine && nextLine.includes('|') ? nextLine.split('|').map(c=>c.trim()).filter(c=>c!=='') : [];
      const nextIsSep=nextCells.length>0 && isSepRow(nextCells);
      if(x.startsWith('|') || x.endsWith('|') || table.length>0 || nextIsSep)
        return trimCellEdges(line.split('|').map(c=>c.trim()));
    }
    return null;
  };
  const paraHtml=(text)=>{
    let x=escInline(text.replace(/\s+/g,' ').trim());
    const m=x.match(/^([^:]{3,70}):\s+(.+)$/);
    if(m){
      const lead=m[1].replace(/<[^>]+>/g,'').trim();
      const words=lead.split(/\s+/);
      if(/^[A-Z]/.test(lead) && words.length<=8 && !/[.!?]/.test(lead) && m[2].length>40)
        x=`<strong>${m[1]}:</strong> ${m[2]}`;
    }
    return `<p>${x}</p>`;
  };
  const lines=raw.replace(/\r\n?/g,'\n').split('\n');
  let out='', para=[], list=null, table=[];
  const flushPara=()=>{ if(para.length){ out+=paraHtml(para.join(' ')); para=[]; } };
  const flushList=()=>{ if(list){ out+=`<${list.tag}>${list.items.map(i=>`<li>${escInline(i)}</li>`).join('')}</${list.tag}>`; list=null; } };
  const flushTable=()=>{
    if(!table.length) return;
    const rows=table.filter(r=>!isSepRow(r)); table=[];
    if(!rows.length) return;
    const headHtml=rows.length>1?`<thead><tr>${rows[0].map(c=>`<th>${escInline(c)}</th>`).join('')}</tr></thead>`:'';
    const bodyRows=(rows.length>1?rows.slice(1):rows).map(r=>`<tr>${r.map(c=>`<td>${escInline(c)}</td>`).join('')}</tr>`).join('');
    out+=`<div class="table-wrap"><table>${headHtml}<tbody>${bodyRows}</tbody></table></div>`;
  };
  const flushAll=()=>{ flushPara(); flushList(); flushTable(); };
  for(let li=0; li<lines.length; li++){
    const line=lines[li];
    const x=line.trim();
    if(!x){ flushAll(); continue; }
    const cells=tableCells(line, lines[li+1]||'');
    if(cells && cells.some(c=>c!=='')){
      flushPara(); flushList(); table.push(cells); continue;
    }
    const bullet=x.match(/^(?:[-*•]\s+)(.+)$/);
    const numbered=x.match(/^\d+[.)]\s+(.+)$/);
    if(bullet||numbered){
      flushPara(); flushTable();
      const tag=numbered?'ol':'ul';
      if(!list||list.tag!==tag){ flushList(); list={tag,items:[]}; }
      list.items.push((bullet||numbered)[1]);
      continue;
    }
    if(isHeading(line) && !para.length && !list && !table.length){
      out+=`<h2>${escInline(x)}</h2>`; continue;
    }
    flushList(); flushTable();
    para.push(x);
  }
  flushAll();
  return out;
}
function postHref(p, i){ return p.slug ? `post.html?slug=${encodeURIComponent(p.slug)}` : `article-${i}.html`; }

const catalogue=()=>`<section class="section catalogue" id="catalogue"><div class="section-heading"><div><div class="eyebrow">COMPUTERS FOR SALE</div><h2>Find your next computer.</h2></div><p>Explore our current listings and get in touch to confirm availability or ask a question.</p></div><div class="catalogue-grid">${products.map(product=>{
  const img = product.image || product.image_url || '';
  const small = product.smallImage || product.small_image_url || img;
  const sw = product.smallWidth || 575;
  const iw = product.imageWidth || 862;
  const alt = esc(product.alt || product.name || 'Laptop');
  const specs = Array.isArray(product.specs) ? product.specs : [];
  const wa = product.whatsapp_text || ('Hello Emdax, I am interested in the '+product.name+' listed for '+product.price+'. Is it available?');
  const srcset = (small && img && small !== img) ? ` srcset="${esc(small)} ${sw}w, ${esc(img)} ${iw}w" sizes="(max-width: 800px) 90vw, 40vw"` : '';
  return `<article class="product-card"><div class="product-image"><img src="${esc(img)}"${srcset} alt="${alt}" loading="lazy" decoding="async"><span class="product-condition">${esc(product.condition||'')}</span></div><div class="product-info"><div class="product-heading"><div><p class="product-category">LAPTOP / ${esc((product.brand||'').toUpperCase())}</p><h3>${esc(product.name||'')}</h3></div><strong class="product-price">${esc(product.price||'')}</strong></div><ul class="product-specs">${specs.map(spec=>`<li>${esc(spec)}</li>`).join('')}</ul><a class="button" href="https://wa.me/2348030506052?text=${encodeURIComponent(wa)}">Enquire on WhatsApp <span>↗</span></a></div></article>`;
}).join('')}</div></section>`;

const coverUrl=(p)=>String(p && (p.cover_image || p.coverImage) || '').trim();
const coverMarkup=(p,cls)=>coverUrl(p) ? `<div class="${cls}"><img src="${esc(coverUrl(p))}" alt="${esc(p.title||'')}" data-cover loading="lazy" decoding="async"></div>` : '';
const journal=()=>`<div class="journal-grid">${posts.map((a,i)=>`<a class="journal-card" href="${postHref(a,i)}">${coverMarkup(a,'journal-cover')}<span class="tag">${esc(a.category||'')} &nbsp; / &nbsp; THE EMDAX JOURNAL</span><h3>${esc(a.title||'')}</h3><span class="card-link">Read article &nbsp; ↗</span></a>`).join('')}</div>`;
const card=(s,i)=>`<a class="service-card" href="${i===5?'buy-sell.html':'contact.html'}"><div class="card-top"><div class="service-glyph" aria-hidden="true">${icon(i)}</div><span class="card-number">${s[0]}</span></div><h3>${s[1]}</h3><p>${s[2]}</p><span class="card-link">Learn more <span>↗</span></span></a>`;
const processStep=(n,t,d)=>`<div><b>${n}</b><h3>${t}</h3><p>${d}</p></div>`;
const pageHero=(eyebrow,title,copy)=>`<section class="page-hero"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${copy}</p></section>`;
const cta=()=>`<section class="cta"><div><div class="eyebrow">HERE WHEN YOU NEED US</div><h2>Let's get your tech back on track.</h2><p>Tell us what is going on. We are ready to listen.</p></div><a class="button" href="contact.html">Get in touch <span>↗</span></a></section>`;

function setCoverMeta(post){
  const src=coverUrl(post);
  if(!src) return;
  let abs=src;
  try { abs=new URL(src, location.href).href; } catch { return; }
  ['meta[property="og:image"]','meta[name="twitter:image"]'].forEach(sel=>{
    const tag=document.querySelector(sel);
    if(tag) tag.setAttribute('content', abs);
  });
}

function renderPost(post){
  if(!post){
    return pageHero('THE EMDAX JOURNAL','Post not found','The article you are looking for may have been moved or removed.')+
      `<section class="section page-content"><div class="article"><a class="text-link" href="blog.html">← Back to the journal</a><p>Please browse the journal for our latest notes and guides.</p><a class="button" href="blog.html">Visit the journal <span>↗</span></a></div></section>`;
  }
  setCoverMeta(post);
  return pageHero(esc(post.category||'THE EMDAX JOURNAL'),esc(post.title||''),'A note from the Emdax journal.')+
    `<section class="section page-content"><div class="article"><a class="text-link" href="blog.html">← Back to the journal</a>${coverMarkup(post,'article-cover')}<h2>${esc(post.title||'')}</h2>${formatPostBody(post.body_html)}<p>Need a hand with your computer? Emdax is here to help you explore your options.</p><a class="button" href="contact.html">Get in touch <span>↗</span></a></div></section>`;
}

const pages={
home:()=>`<section class="hero"><div class="hero-copy"><div class="eyebrow">YOUR GO-TO TECH PEOPLE</div><h1>Good tech.<br><em>Great hands.</em></h1><p>Computers are a big part of your day. We are here to keep them working, get them fixed, and help you find your next one.</p><div class="hero-actions"><a class="button" href="services.html">Explore our services <span>↗</span></a><a class="text-link" href="contact.html">Get in touch <span>↗</span></a></div></div><div class="hero-image"><img src="assets/repair-technician.webp" srcset="assets/repair-technician-768.webp 768w, assets/repair-technician.webp 1264w" sizes="(max-width: 800px) 90vw, 47vw" alt="Technician carefully working on a laptop motherboard" fetchpriority="high" loading="eager" decoding="async"><div class="image-index">EMDAX / 01</div><div class="image-label"><span class="symbol brand-mini" aria-hidden="true"></span><div><b>Tech troubles? Sorted.</b><small>Care for the devices you rely on.</small></div></div></div></section><div class="trust"><span class="trust-label">A LITTLE BIT OF EVERYTHING</span><span class="trust-item"><i>${icon(0)}</i> Hardware repairs</span><span class="trust-item"><i>${icon(2)}</i> Software solutions</span><span class="trust-item"><i>${icon(5)}</i> Buy & sell computers</span></div><section class="showcase"><div class="showcase-heading"><div><div class="eyebrow">INSIDE EMDAX</div><h2>For every chapter<br>of your computer.</h2></div><p>From a closer look at what is inside to finding a device that fits your day.</p></div><div class="carousel" aria-label="Computer services gallery"><div class="carousel-track"><figure class="slide active"><img src="assets/laptop-workspace.webp" srcset="assets/laptop-workspace-768.webp 768w, assets/laptop-workspace.webp 1536w" sizes="(max-width: 800px) 90vw, 88vw" alt="Laptops on a computer workspace" loading="lazy" decoding="async"><figcaption><span>01 / BUY AND SELL</span><strong>Find your next computer.</strong></figcaption></figure><figure class="slide"><img src="assets/motherboard.webp" srcset="assets/motherboard-768.webp 768w, assets/motherboard.webp 1536w" sizes="(max-width: 800px) 90vw, 88vw" alt="Laptop motherboard being inspected" loading="lazy" decoding="async"><figcaption><span>02 / HARDWARE</span><strong>Care for the details.</strong></figcaption></figure><figure class="slide"><img src="assets/repair-technician.webp" srcset="assets/repair-technician-768.webp 768w, assets/repair-technician.webp 1264w" sizes="(max-width: 800px) 90vw, 88vw" alt="Technician repairing a laptop" loading="lazy" decoding="async"><figcaption><span>03 / REPAIR</span><strong>Back to what matters.</strong></figcaption></figure><figure class="slide"><img src="assets/bios-reprogramming.webp" srcset="assets/bios-reprogramming-768.webp 768w, assets/bios-reprogramming.webp 1536w" sizes="(max-width: 800px) 90vw, 88vw" alt="A BIOS chip connected to a programmer on a laptop motherboard" loading="lazy" decoding="async"><figcaption><span>04 / BIOS REPROGRAMMING</span><strong>Precision at the chip level.</strong></figcaption></figure></div><div class="carousel-controls"><button type="button" class="carousel-prev" aria-label="Previous image">←</button><span class="carousel-count">01 / 04</span><button type="button" class="carousel-next" aria-label="Next image">→</button></div></div></section><section class="section"><div class="section-heading"><div><div class="eyebrow">WHAT WE DO</div><h2>Tech problems meet<br>thoughtful solutions.</h2></div><p>From the smallest glitch to the bigger fixes, we are here to help you get more out of your technology.</p></div><div class="service-grid">${services.slice(0,3).map(card).join('')}</div><div style="margin-top:28px"><a class="text-link" href="services.html">See all services <span>↗</span></a></div></section><section class="split"><div class="split-art"><img src="assets/laptop-workspace.webp" srcset="assets/laptop-workspace-768.webp 768w, assets/laptop-workspace.webp 1536w" sizes="(max-width: 800px) 100vw, 50vw" alt="Laptops ready for their next chapter" loading="lazy" decoding="async"><span class="art-label">GOOD TECH DESERVES A NEXT CHAPTER / 02</span></div><div class="split-copy"><div class="eyebrow">BUY & SELL WITH EMDAX</div><h2>New beginnings for<br>good computers.</h2><p>Whether you are looking for your next computer or have one you are ready to sell, including a scrap or non-working system, we are here to make the process feel a little simpler.</p><a class="button" href="buy-sell.html">Explore buy & sell <span>↗</span></a></div></section><section class="section"><div class="section-heading"><div><div class="eyebrow">THE EMDAX JOURNAL</div><h2>A little tech know-how.</h2></div><a class="text-link" href="blog.html">Visit the blog <span>↗</span></a></div>${journal()}</section>${cta()}`,
services:()=>`${pageHero('OUR SERVICES','Thoughtful care for your tech.','A look at the ways we can help keep your devices working beautifully.')}<section class="section page-content"><div class="service-grid">${services.map(card).join('')}</div></section>${cta()}`,
'buy-sell':()=>`${pageHero('BUY & SELL','Good computers deserve a next chapter.','Looking for a computer, or have one you no longer need? Talk to us about buying and selling with Emdax.')}${catalogue()}<section class="section page-content"><div class="details-grid"><div class="detail-box"><div class="service-glyph" aria-hidden="true">${icon(0)}</div><h2>Looking to buy?</h2><p>Tell us what you need your computer to do. We can help you explore available options that suit your work, study or everyday life.</p><ul><li>Laptops and desktop computers</li><li>Help finding the right fit</li><li>Ask us about current availability</li></ul><a class="button" href="contact.html">Enquire about buying <span>↗</span></a></div><div class="detail-box"><div class="service-glyph" aria-hidden="true">${icon(5)}</div><h2>Looking to sell?</h2><p>Ready to move on from your computer? We also buy scrap and non-working systems. Share the make, model and condition with us so we can discuss your options.</p><ul><li>Tell us the make and model</li><li>Working, faulty and scrap systems considered</li><li>Describe its condition and any faults</li><li>Ask us about the next steps</li></ul><a class="button" href="contact.html">Enquire about selling <span>↗</span></a></div></div><div class="catalogue-note"><div class="eyebrow">CURRENT AVAILABILITY</div><h2>Find a computer that fits.</h2><p>Our available computers and specifications can change. Message us for the latest options, prices and condition details. Have a working or scrap computer to sell? Send us its make, model and condition.</p><a class="button" href="https://wa.me/2348030506052?text=Hello%20Emdax%2C%20please%20share%20your%20current%20computer%20availability.">Ask about availability <span>↗</span></a></div></section>${cta()}`,
about:()=>`${pageHero('ABOUT EMDAX','People who care about your tech.','We believe good technology should work for you, not get in your way.')}<section class="section page-content"><div class="details-grid"><div><div class="eyebrow">A MORE HUMAN APPROACH</div><h2 style="font:800 38px Manrope;letter-spacing:-.05em">Here to make tech feel simpler.</h2></div><div class="article"><p>At Emdax, we understand how much you rely on your computer. When something goes wrong, you need someone who will listen, take a closer look and help you find a way forward.</p><p>From hardware and motherboard repairs to software support, upgrades and buying or selling computers, we are here for the devices that keep your world moving.</p><a class="button" href="contact.html">Get to know us <span>↗</span></a></div></div></section>${cta()}`,
blog:()=>`${pageHero('THE EMDAX JOURNAL','A little tech know-how.','Helpful notes, practical tips and everyday advice for getting more out of your devices.')}<section class="section page-content">${journal()}</section>${cta()}`,
faq:()=>`${pageHero('FREQUENTLY ASKED QUESTIONS','Questions? We have answers.','Helpful information about repairs, buying and selling computers, and visiting Emdax in Dutse.')}<section class="section page-content faq"><div class="eyebrow">GOOD TO KNOW</div><h2>How can we help?</h2><details><summary>What computer problems can Emdax help with?</summary><p>We handle laptop and desktop hardware issues, motherboard repairs, BIOS reprogramming, software problems and upgrades. Tell us your device model and the symptoms so we can discuss the next step.</p></details><details><summary>How much will a repair cost?</summary><p>Costs depend on the fault, the device and any parts needed. We can discuss pricing and options after assessing your device, before you decide whether to proceed.</p></details><details><summary>How long will a repair take?</summary><p>Timing depends on the issue and whether suitable parts are available. Ask us for an estimate after we have assessed your device.</p></details><details><summary>What should I do before bringing in my computer?</summary><p>Back up important files if you can, remove external drives and accessories, and tell us about any sensitive data. Do not send passwords in a public message. Ask us how device access will be handled if needed.</p></details><details><summary>Do you offer a warranty?</summary><p>Warranty terms can vary by service and part. Please ask about the terms for your device before approving any work.</p></details><details><summary>Can I buy or sell a computer through Emdax?</summary><p>Yes. We also buy scrap and non-working systems. Contact us for current availability and prices, or send the make, model and condition of the computer you would like to sell.</p></details><details><summary>Where is Emdax located?</summary><p>Find us at Olajumoke plaza, opposite Zenith Bank, First-gate, Dutse-Alhaji, Dutse, Bwari, FCT, Abuja. You can also message us on <a href="https://wa.me/2348030506052">WhatsApp at +234 803 050 6052</a>.</p></details></section>${cta()}`,
contact:()=>`${pageHero('GET IN TOUCH','Let’s talk tech.','Have a question, a computer to sell, or a device that needs attention? Tell us a little about it.')}<section class="section page-content"><div class="contact-grid"><div><div class="eyebrow">WE ARE HERE TO HELP</div><h2>Start with a hello.</h2><p>Send us a message on WhatsApp or visit us in Dutse. Include your device make and model if you know them.</p><p><strong>WhatsApp</strong><br><a href="https://wa.me/2348030506052">+234 803 050 6052 ↗</a></p><p><strong>Email</strong><br><a href="mailto:info@emdaxx.online">info@emdaxx.online ↗</a></p><p><strong>X (Twitter)</strong><br><a href="https://x.com/emdaxx_ltd" target="_blank" rel="noopener">@emdaxx_ltd ↗</a></p><p><strong>Facebook</strong><br><a href="https://www.facebook.com/profile.php?id=61597437497978" target="_blank" rel="noopener">Emdaxx Solutions ltd ↗</a></p><p><strong>Visit us</strong><br>Olajumoke plaza, opposite Zenith Bank, First-gate, Dutse-Alhaji, Dutse, Bwari, FCT, Abuja.</p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=Olajumoke+plaza+opposite+Zenith+Bank+First-gate+Dutse-Alhaji+Dutse+Bwari+Abuja" target="_blank" rel="noopener">Find us on the map ↗</a></div><form class="form" id="contact-form"><label for="name">Your name</label><input id="name" required placeholder="Your name"><label for="device">Device type</label><select id="device"><option>Laptop</option><option>Desktop computer</option><option>Other device</option></select><label for="model">Make and model, if known</label><input id="model" placeholder="For example, Dell Latitude 5420"><label for="topic">What can we help with?</label><select id="topic"><option>Computer repair</option><option>Software support</option><option>Buying a computer</option><option>Selling a computer</option><option>Something else</option></select><label for="message">Tell us more</label><textarea id="message" required placeholder="Tell us about your device or question"></textarea><button class="button" type="submit">Send on WhatsApp <span>↗</span></button><small>This opens WhatsApp with your message ready to send.</small></form></div></section>`
};

function currentRoute(){
  let route=location.pathname.split('/').pop().replace(/\.html$/, '')||'index';
  if(route==='index')route='home';
  return route;
}

function initPageBehaviors(route){
  const form=document.getElementById('contact-form');
  if(form && !form.dataset.bound){
    form.dataset.bound='1';
    form.addEventListener('submit',e=>{e.preventDefault();const body=encodeURIComponent('Hello Emdax, I am enquiring about '+document.getElementById('topic').value+'.\nDevice: '+document.getElementById('device').value+'\nMake and model: '+(document.getElementById('model').value || 'Not provided')+'\n\n'+document.getElementById('message').value+'\n\nFrom: '+document.getElementById('name').value);window.open('https://wa.me/2348030506052?text='+body,'_blank','noopener')});
  }
  const slides=[...document.querySelectorAll('.slide')];
  const carousel=document.querySelector('.carousel');
  if(slides.length && carousel && !carousel.dataset.bound){
    carousel.dataset.bound='1';
    let current=0;
    const show=n=>{slides[current].classList.remove('active');current=(n+slides.length)%slides.length;slides[current].classList.add('active');const count=document.querySelector('.carousel-count');if(count)count.textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')};
    let timer;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop=()=>clearInterval(timer);
    const start=()=>{stop();if(!reduced.matches)timer=setInterval(()=>show(current+1),5000)};
    const prev=document.querySelector('.carousel-prev');
    const next=document.querySelector('.carousel-next');
    if(prev)prev.addEventListener('click',()=>{show(current-1);start()});
    if(next)next.addEventListener('click',()=>{show(current+1);start()});
    carousel.addEventListener('mouseenter',stop);
    carousel.addEventListener('mouseleave',start);
    carousel.addEventListener('focusin',stop);
    carousel.addEventListener('focusout',e=>{if(!carousel.contains(e.relatedTarget))start()});
    reduced.addEventListener('change',start);
    start();
  }
}

function render(){
  if(!app) return;
  const route=currentRoute();
  if(route.startsWith('article-')){
    const m=route.match(/article-(\d+)/);
    const idx=m?Number(m[1]):-1;
    const a=posts[idx];
    if(a){ app.innerHTML=renderPost(a); }
    else { location.href='blog.html'; return; }
    setActiveNav('blog');
  } else if(route==='post'){
    const slug=new URLSearchParams(location.search).get('slug')||'';
    const a=posts.find(p=>p.slug===slug);
    app.innerHTML=renderPost(a);
    if(a) document.title = a.title + ' | Emdax';
    setActiveNav('blog');
  } else {
    app.innerHTML=(pages[route]||pages.home)();
    setActiveNav(route);
  }
  const nav=document.querySelector('nav');
  const menuButton=document.querySelector('.menu-toggle');
  if(nav) nav.classList.remove('open');
  if(menuButton) menuButton.setAttribute('aria-expanded','false');
  window.scrollTo(0,0);
  initPageBehaviors(route);
}

function setActiveNav(route){
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.page===route));
}

// ---- CMS (Supabase) ----
async function loadCmsData(){
  const url=window.EMDAX_SUPABASE_URL;
  const key=window.EMDAX_SUPABASE_ANON_KEY;
  const hasClient = !!(window.supabase && url && key);
  if(!hasClient) return;
  try{
    const sb = window.supabase.createClient(url, key);
    const [postsRes, invRes] = await Promise.all([
      sb.from('blog_posts').select('slug,category,title,summary,body_html,cover_image,published,created_at').eq('published', true).order('created_at', {ascending:false}),
      sb.from('inventory').select('name,brand,condition,price,specs,image_url,small_image_url,alt,whatsapp_text,published,sort_order,created_at').eq('published', true).order('sort_order', {ascending:true}).order('created_at', {ascending:false})
    ]);
    if(!postsRes.error && Array.isArray(postsRes.data) && postsRes.data.length){
      posts = postsRes.data.map(p=>({
        slug:p.slug, category:p.category, title:p.title, summary:p.summary, body_html:p.body_html, cover_image:p.cover_image
      }));
    }
    if(!invRes.error && Array.isArray(invRes.data)){
      // If CMS has inventory rows (even empty is a valid state? no - empty means admin removed all; honor it only if query succeeded)
      // Use CMS inventory when the query succeeds, even if empty, so admin can clear listings.
      products = invRes.data.map(p=>({
        name:p.name, brand:p.brand, condition:p.condition, price:p.price,
        specs:Array.isArray(p.specs)?p.specs:[],
        image:p.image_url, smallImage:p.small_image_url || p.image_url,
        alt:p.alt || p.name, whatsapp_text:p.whatsapp_text
      }));
    }
    const route=currentRoute();
    if(['home','blog','buy-sell','post'].includes(route) || route.startsWith('article-')){
      render();
    }
  }catch(e){
    console.warn('Emdax CMS load failed, using defaults', e);
  }
}

render();
loadCmsData();

// Menu
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('nav');
function closeMenu(){if(!navigation||!menuButton)return;navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation')}
if(menuButton && navigation){
  menuButton.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',open);menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('open')){closeMenu();menuButton.focus()}});
  document.addEventListener('click',e=>{if(!navigation.contains(e.target)&&!menuButton.contains(e.target))closeMenu()});
}
