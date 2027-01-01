// Draws the player guide from data.js. No game numbers live in this file.
{
const D=window.FAS,$=id=>document.getElementById(id);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RC={Common:"#5f6a75",Uncommon:"#2a7536",Rare:"#2468b0",Epic:"#7d43cc",Legendary:"#a85200",Mythic:"#bd2656",Celestial:"#0d7386",Astral:"#4448c9",Infernal:"#ad231b",Aetheric:"#1b6f5f",Obsidian:"#2a2a33",Hallowed:"#5270b5",Exalted:"#8a6500",Ascended:"#8a5a12"};
const tag=r=>`<span class="r" style="background:${RC[r]||"#5f6a75"}">${esc(r)}</span>`;
const n=v=>v?(typeof v==="number"&&v>0?"+"+v:v):"-";
const nw=v=>v?'<span class="nw">New</span>':"";
const DR=D.draft||[],dr=v=>DR.includes(v)?'<span class="nw dr">Draft</span>':"",firm=a=>a.filter(r=>!DR.includes(r[0]));
const rows=(id,a,f)=>{$(id).innerHTML=a.map(f).join("");};
const slug=s=>s.toLowerCase().replace(/^the /,"").replace(/[^a-z]+/g,"-");
const at=(k,v)=>`id="${k}-${key(v)}"`,key=v=>slug(v).replace(/^-+|-+$/g,"");
const LEARN={npc:"More about Libby",rod:"See the Driftwood Rod",line:"See the Silk Line",isle:"See Lagoon Cay"};
const rodPic=(r,i)=>`../img/${i>32?"asc":"fas"}/rod-${slug(r[0])}.webp`;
const th=(f,i)=>`<span class="th" style="background-image:url(../img/fas/${f}.webp);background-position:-${i*52}px 0"></span>`;
const area=r=>D.regions[r]||r;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};

// ---- spoilers: covered until asked for, one by one or all at once
let spoil=load("fas-spoilers")==="1";
const opened=new Set();
const covers=[];
const cover=(id,what,draw)=>{covers.push([id,what,draw]);};
const drawCovers=()=>covers.forEach(([id,what,draw])=>{$(id).innerHTML=spoil||opened.has(id)?draw():`<div class="cover"><p><b>Spoilers.</b> ${esc(what)}</p><button type="button" data-open="${id}">Show this</button></div>`;});

$("ver").textContent=D.version;

// ---- start here
rows("hour",D.firstHour,(h,i)=>`<li class="${h[6].includes("isle-")?"full":""}"><div class="im${h[6].includes("npc-")?" face":""}"><img src="../img/${h[6]}.webp" alt="" loading="lazy"></div><div><div class="sign"><b>${i+1}</b><h3>${esc(h[0])}</h3></div><div class="txt"><p>${esc(h[2])}</p>${h[3]?`<dl class="keys"><dt>Desktop</dt><dd>${esc(h[3])}</dd><dt>VR</dt><dd>${esc(h[4])}</dd></dl>`:""}${h[1]?`<p class="get">You get ${esc(h[5])}</p><small>Quest: ${esc(h[1])}</small>`:""}${h[7]?`<p class="more"><a href="#${h[7]}">${LEARN[h[7].split("-")[0]]}</a></p>`:""}</div></div></li>`);

// ---- simple tables
rows("tStats",D.stats,r=>`<tr><td class="c"><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`);
rows("tOdds",D.odds,(r,i)=>`<tr><td>${tag(r[0])}</td><td class="n">${r[1]}</td><td class="n">${D.fish.filter(f=>f[1]===i).length}</td></tr>`);
rows("tGems",D.gems,r=>`<tr><td>${tag(r[0])}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td></tr>`);
const oneIn=p=>"1 in "+Math.round(1/p).toLocaleString("en-US");
const SPLIT=[["Rough",.86,"Fuse three for a Cut"],["Cut",.135,"Celestial rods ask for these"],["Abyssal",.005,"The best rolls, and the top forges"]];
rows("tGF",D.gemFind,r=>{const c=.035*(1+(parseInt(r[1].slice(1),10)||0)/100);return`<tr><td><b>${esc(r[0])}</b></td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td>${SPLIT.map(g=>`<td class="n">${oneIn(c*g[1])}</td>`).join("")}</tr>`;});
rows("gGems",SPLIT,g=>`<figure><img src="../img/fas/gem-${g[0].toLowerCase()}.webp" alt="${g[0]} Gem" width="200" height="200" loading="lazy"><figcaption><b>${g[0]} Gem</b><span>${+(g[1]*100).toFixed(1)}% of gems. About ${oneIn(.035*g[1])} catches with no bonuses.<br>${g[2]}.</span></figcaption></figure>`);
// ---- forges: rods and prices come from the rod list
rows("tMag",D.rods.filter(r=>r[7].includes("forged at the Lodestone")),r=>`<tr><td><b>${esc(r[0])}</b></td><td>${tag(r[1])}</td><td>${esc(r[7].replace(/, forged at.*/,""))}</td><td class="n">${esc(r[8])}</td></tr>`);
const forgeRows=k=>D.tiers.map(t=>[t,D.rods.filter(r=>r[1]===t&&r[7].includes(k))]).filter(x=>x[1].length).map(([t,l])=>`<tr><td>${tag(t)}</td><td>${l.map(r=>esc(r[0])).join(", ")}</td><td>${esc(l[0][8])}</td></tr>`).join("");
$("tHell").innerHTML=forgeRows("at the Hellforge");
cover("cLoom","Where the last forge stands, who keeps it and how to use it.",()=>`<div class="st" style="margin-top:16px"><img src="../img/asc/st-loom.webp" alt="The Loom forge: a marble and gold workbench on a purple carpet, with a dark screen above it" width="620" height="440" loading="lazy"><div><p class="lede">A frame of golden thread on the dais at the heart of Aurelis. Thessaly keeps it.</p><dl><dt>Where</dt><dd>The central island of Aurelis, up on the dais</dd><dt>Unlocks at</dt><dd>Level 60. Anyone can visit, at any level</dd><dt>Costs</dt><dd>3 Forge Parts, plus gold and Abyssal Gems</dd></dl><ol class="how"><li><div>Own the rod one rarity below. Hallowed parts need The Obsidian Echo, Exalted parts need a Hallowed rod, Ascended parts need an Exalted one.</div></li><li><div>Fish up the Blank, Reel and Tip. Parts drop at sea and in both realms.</div></li><li><div>Slot a Dawnforge Crystal and make the trip. <a href="#aurelis">How to reach Aurelis</a>.</div></li><li><div>Use the Loom, pick the rod and pay. You keep the parts.</div></li></ol><div class="tw"><table><thead><tr><th>Rarity</th><th>Rods</th><th>Cost each</th></tr></thead><tbody>${forgeRows("at the Loom")}</tbody></table></div><p class="note">Forge Sense, Stoke and Attune work here the same way.</p></div></div>`);
rows("tParts",D.parts,r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<td><b>${esc(c)}</b></td>`).join("")}</tr>`);
rows("tLines",D.lines,(r,i)=>`<tr ${at("line",r[0])}><td class="c"><div class="it">${th("lines",i)}<b>${esc(r[0])}</b></div></td><td class="n">${n(r[1])}</td><td class="n">${n(r[3])}</td><td class="n">${r[5].toFixed(1)} s</td><td>${esc(r[6])}</td><td class="c">${esc(r[7])}</td></tr>`);
rows("tBobs",D.bobbers,(r,i)=>`<tr ${at("bobber",r[0])}><td><div class="it">${th("bobbers",i)}<div><b>${esc(r[0])}</b>${r[5]?`<br><small>+${r[5]} s bite</small>`:""}</div></div></td><td class="n">${n(r[1])}</td><td class="n">${n(r[2])}</td><td class="n">${n(r[3])}</td><td class="n">${n(r[4])}</td><td>${esc(r[6])}</td><td class="c">${esc(r[7])}</td></tr>`);
const bites=b=>{const i=D.types.findIndex(t=>t[1]===b);return i>0?` <button class="link see" type="button" data-type="${i}">See these creatures</button>`:"";};
rows("tBait",D.bait.slice(1),(r,i)=>`<tr ${at("bait",r[0])}><td class="c"><div class="it">${th("bait",i+1)}<b>${esc(r[0])}</b></div></td><td class="n">${n(r[1])}</td><td class="n">${n(r[2])}</td><td class="n">${n(r[5])}</td><td>${esc(r[3])}${bites(r[0])}</td><td class="c">${esc(r[4])}</td></tr>`);
const tank=r=>`<figure ${at("tank",r[0])}><img src="../img/fas/tank-${slug(r[0].replace("'",""))}.webp?v=2" alt="${esc(r[0])}, full of fish" width="840" height="630" loading="lazy"><figcaption><h3>${esc(r[0])}${dr(r[0])}</h3><span class="price">${esc(r[4])}</span><p>Holds <b>${r[1]}</b> fish, with <b>${r[2]}</b> on show.</p><p>${esc(r[3])}</p></figcaption></figure>`;
$("gTanks").innerHTML=D.tanks.map(tank).join("");
// the Aurelis tanks and the gold limit only show once they are in the data
if(D.bigTanks){$("bigTanks").innerHTML=`<h3>Bigger tanks in Aurelis</h3><div id="cTanks"></div>`;cover("cTanks","How big they get, where they stand and what they cost.",()=>`<p>Each one stands on its own. Click it to buy it.</p><div class="gal stall tank">${D.bigTanks.map(tank).join("")}</div>`);}
if(D.purse)$("purse").innerHTML=`<h3>Gold limit</h3><p>Your purse holds ${D.purse.toLocaleString("en-US")}g. At the limit you can't sell until you spend some, and you keep your fish.</p>`;
rows("tWx",D.weather,r=>`<tr><td class="c"><b>${esc(r[0])}</b></td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td><td class="n">${r[4]}</td><td>${esc(r[5])}</td></tr>`);
rows("tEv",D.events,r=>`<tr ${at("event",r[0])}><td class="c"><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td class="n">${esc(r[2])}</td><td class="n">${esc(r[3])}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td></tr>`);
$("gMut").innerHTML=[["Normal","x1","Most of the time"],...D.mutations].map((r,i)=>`<figure${i?" "+at("mutation",r[0]):""}><img src="../img/fas/mut-${slug(r[0])}.webp" alt="${i?esc(r[0])+" Tidefin Perch":"Plain Tidefin Perch"}" width="570" height="456" loading="lazy"><figcaption><h3>${esc(r[0])}</h3><span class="price">${r[1]} price</span><p>${esc(r[2])}</p></figcaption></figure>`).join("");
rows("tEng",D.engine,r=>`<tr><td><b>${r[0]}</b></td><td class="n">${r[1]}</td><td class="n">${r[2]}</td></tr>`);
rows("gPets",D.pets,r=>`<figure ${at("pet",r[0])}><img src="../img/fas/pet-${slug(r[0])}.webp" alt="${esc(r[0])}" width="300" height="300" loading="lazy"><figcaption><b>${esc(r[0])}${nw(r[2])}</b><span>${esc(r[1])}</span></figcaption></figure>`);
rows("tLev",D.levelTitles,r=>`<tr><td class="n">${r[0]}</td><td><b>${esc(r[1])}</b></td></tr>`);
rows("gSkins",D.skins,r=>`<figure ${at("skin",r[0])}>${r[1]?`<img src="../img/asc/ship-${r[1]}.webp" alt="The ship in ${esc(r[0])}" width="620" height="440" loading="lazy">`:`<div class="none wide">No picture yet</div>`}<figcaption><b>${esc(r[0])}${dr(r[0])}</b><span>${esc(r[2])}</span></figcaption></figure>`);
const TOPS=[3,4,5].map(k=>Math.max(...D.rods.map(r=>r[k])));
const stall=(r,i,id)=>`<figure${id?" "+at("rod",r[0]):""}${i>32?' class="up"':""}><div class="pic"><img src="${rodPic(r,i)}" alt="${esc(r[0])}" width="880" height="408" loading="lazy"><span class="price">${esc(r[8])}</span></div><figcaption><h3>${esc(r[0])}${nw(id&&i>32)}</h3>${tag(r[1])}<div class="pow">${["Luck","Strength","Salvage"].map((k,x)=>`<div><span>${k}</span><i><b style="width:${Math.round(r[3+x]/TOPS[x]*100)}%"></b></i><em>${r[3+x]}</em></div>`).join("")}${r[6]?`<div><span>Mutation</span><i><b style="width:${Math.min(100,r[6])}%"></b></i><em>${r[6]}</em></div>`:""}</div><p>Catches up to <b>${esc(r[2])}</b>. ${esc(r[7])}.</p></figcaption></figure>`;
rows("gRods",D.rods.slice(33),(r,i)=>stall(r,i+33));
const qAll=firm(D.quests).reduce((a,q)=>a.concat(q[4]),[]),aAll=D.achievements.reduce((a,g)=>a.concat(g[1]),[]);
$("nums").innerHTML=[[D.fish.filter(f=>f[4]).length,"new creatures"],[qAll.filter(q=>q[4]).length,"new quests"],[8,"new islands"],[D.rods.length-33,"new rods"],[D.enchants.filter(e=>e[9]).length,"new enchants"],[3,"new rarities"],[firm(D.skins).length,"ship skins"]].map(x=>`<div><b>${x[0]}</b>${x[1]}</div>`).join("");
$("aLede").textContent=`${aAll.length} to earn. Rewards are coins, titles for your name tag, charms for your rod and one ship skin.`;
const achT=g=>`<div class="tw"><table><thead><tr><th>Name</th><th>Goal</th><th>Reward</th></tr></thead><tbody>${g[1].map(a=>`<tr ${at("goal",a[0])}><td><b>${esc(a[0])}</b></td><td>${esc(a[1])}</td><td>${esc(a[2])}</td></tr>`).join("")}</tbody></table></div>`;
$("aList").innerHTML=D.achievements.map((g,i)=>`<h3>${esc(g[0])}</h3>${g[2]==="a"?`<div id="cAch"></div>`:achT(g)}`).join("");
cover("cAch",`${D.achievements.find(g=>g[2]==="a")[1].length} achievements from the realm above.`,()=>achT(D.achievements.find(g=>g[2]==="a")));
// charms: one sheet, 6 across
rows("gCharms",D.charms,(r,i)=>`<figure${i>=D.charmPics?' class="np"':""} ${at("charm",r[0])}>${i>=D.charmPics?"":`<div class="ch" role="img" aria-label="${esc(r[0])}" style="background-position:${i%6*20}% ${Math.floor(i/6)/(Math.ceil(D.charmPics/6)-1)*100}%"></div>`}<figcaption><b>${esc(r[0])}</b><span>${esc(r[1])}</span></figcaption></figure>`);

// ---- rods and enchants
let rodF="All",encF="All",encR="All";
const rodT=["All",...D.tiers.filter(t=>D.rods.some(r=>r[1]===t))];
const chips=(id,a,on)=>{$(id).innerHTML=a.map(t=>`<button type="button" aria-pressed="${t===on}" data-t="${esc(t)}">${esc(t)}</button>`).join("");};
const drawRods=()=>{chips("rodChips",rodT,rodF);
rows("gAll",D.rods.map((r,i)=>[r,i]).filter(x=>rodF==="All"||x[0][1]===rodF),([r,i])=>stall(r,i,1));
rows("tRods",D.rods.map((r,i)=>[r,i]).filter(x=>rodF==="All"||x[0][1]===rodF),([r,i])=>`<tr><td class="c"><b>${esc(r[0])}</b>${nw(i>32)}</td><td>${tag(r[1])}</td><td>${tag(r[2])}</td><td class="n">${n(r[3])}</td><td class="n">${n(r[4])}</td><td class="n">${n(r[5])}</td><td class="n">${n(r[6])}</td><td>${esc(r[7])}</td><td>${esc(r[8])}</td></tr>`);};
const conds=["All",...new Set(D.enchants.map(r=>r[8]))];
const NEW="New in 1.2.0",encT=["All",NEW,...D.tiers.filter(t=>D.enchants.some(r=>r[1]===t))];
const encS=D.enchants.map((r,i)=>[r,i]).sort((a,b)=>D.tiers.indexOf(a[0][1])-D.tiers.indexOf(b[0][1])||a[1]-b[1]);
const drawEnc=()=>{chips("encRar",encT,encR);chips("encChips",conds,encF);const q=$("encSearch").value.toLowerCase();
$("tEnc").innerHTML=encS.map(x=>x[0]).filter(r=>(encR==="All"||(encR===NEW?r[9]:r[1]===encR))&&(encF==="All"||r[8]===encF)&&(!q||(r[0]+" "+r[7]).toLowerCase().includes(q))).map(r=>`<tr ${at("enchant",r[0])}><td class="c"><b>${esc(r[0])}</b>${nw(r[9])}</td><td>${tag(r[1])}</td><td class="n">${n(r[2])}</td><td class="n">${n(r[3])}</td><td class="n">${n(r[4])}</td><td class="n">${n(r[5])}</td><td class="n">${n(r[6])}</td><td>${esc(r[7]||"-")}</td><td class="c">${esc(r[8])}</td></tr>`).join("")||`<tr><td colspan="9">No enchants match.</td></tr>`;};
const pick=(id,f)=>$(id).addEventListener("click",e=>{const b=e.target.closest("button");if(b){f(b.dataset.t);const x=[...$(id).children].find(c=>c.dataset.t===b.dataset.t);if(x)x.focus();}});
pick("rodChips",t=>{rodF=t;drawRods();});
pick("encRar",t=>{encR=t;drawEnc();});
pick("encChips",t=>{encF=t;drawEnc();});
$("encSearch").addEventListener("input",drawEnc);
drawRods();drawEnc();

// ---- fish index
const hid=f=>!spoil&&(f[1]>5||f[2]>23);
const PAGE=60;let shown=PAGE;
$("fArea").innerHTML=`<option value="">Everywhere</option>`+[["At sea",r=>r<13],["Sea events",r=>r>19&&r<24],["The Underburn",r=>r===15||r===16],["Aurelis",r=>r>23]].map(([g,t])=>`<optgroup label="${g}">${Object.keys(D.regions).map(Number).filter(t).map(r=>`<option value="${r}">${esc(area(r))}</option>`).join("")}</optgroup>`).join("");
$("fTier").innerHTML=`<option value="">Any rarity</option>`+D.tiers.map((t,i)=>`<option value="${i}">${t}</option>`).join("");
// types: a hidden creature never says its type, and never shows up under one
$("fType").innerHTML=`<option value="">Any type</option><optgroup label="A bait for these">${D.types.map((t,i)=>t[1]?`<option value="${i}">${esc(t[0])}: ${esc(t[1])}</option>`:"").join("")}</optgroup><optgroup label="No bait targets these"><option value="${D.types.length-1}">Giants</option><option value="0">No type</option></optgroup>`;
const kind=f=>{const t=D.types[f[6]];return`<span class="ty">${t[1]?`<b>${esc(t[0])}</b><br>Bait: ${esc(t[1])}`:t[0]?`<b>${esc(t[0])}</b><br>No bait targets it`:"No type, no bait targets it"}</span>`;};
const SHEET=["asc/aurelis-fish","fas/fish-1","fas/fish-2","fas/fish-3","asc/new-fish"];
const pic=f=>{if(f[5]==null||hid(f))return"";const k=f[5]%1000,x=k%12*72,y=Math.floor(k/12)*72;return`<span class="sp" style="background-image:url(../img/${SHEET[Math.floor(f[5]/1000)]}.webp);background-position:-${x}px -${y}px"></span>`;};
const drawFish=()=>{
  const a=$("fArea").value,t=$("fTier").value,k=$("fType").value,q=$("fSearch").value.trim().toLowerCase();
  const l=D.fish.filter(f=>(a===""||f[2]===+a)&&(t===""||f[1]===+t)&&(k===""||(!hid(f)&&f[6]===+k))&&(!q||(!hid(f)&&f[0].toLowerCase().includes(q)))).sort((x,y)=>x[2]-y[2]||x[1]-y[1]);
  const h=l.filter(hid).length;
  const un=k!==""&&!spoil?" Hidden creatures aren't listed by type. Show spoilers to include them.":"";
  $("fCount").textContent=l.length?`${l.length} ${l.length===1?"creature":"creatures"}${h?`, ${h} still hidden. Show spoilers to see their names.`:"."}${un}`:un?"No match."+un:(q?"No match. Hidden creatures don't show up in a search.":"Nothing of that rarity lives here.");
  const ty=k===""?null:D.types[k];$("fBait").hidden=!ty;if(ty)$("fBait").innerHTML=ty[1]?`${esc(ty[0])} are 5x as likely with <b>${esc(ty[1])}</b>. <a href="#bait-${key(ty[1])}">See the bait</a>`:`No bait targets ${ty[0]?esc(ty[0]):"creatures with no type"}. Pick a bait for Luck or speed instead. <a href="#bait">See all bait</a>`;
  $("fGrid").innerHTML=l.slice(0,shown).map(f=>`<div class="fi"${hid(f)?"":" "+at("fish",f[0])}>${pic(f)}<div><b>${hid(f)?"???":esc(f[0])}${nw(f[4])}</b>${tag(D.tiers[f[1]])} <small>${esc(area(f[2]))}</small>${hid(f)?"":kind(f)}</div></div>`).join("");
  $("fGrid").hidden=!l.length;
  $("fMore").hidden=l.length<=shown;$("fMore").textContent=`Show ${Math.min(PAGE,l.length-shown)} more`;
  const finds=D.finds.map((x,i)=>[...x,i]).filter(x=>a!==""&&(x[1]===+a||(+a===0&&x[1]<0))),nm=k=>finds.filter(x=>x[2]===k).map(x=>`<div class="fi" ${at("find",x[0])}><span class="sp" style="background-image:url(../img/fas/finds.webp);background-position:-${x[3]%12*72}px -${Math.floor(x[3]/12)*72}px"></span><div><b>${esc(x[0])}</b><small>${x[1]<0?"Anywhere at sea":k?"Treasure":"Junk"}</small></div></div>`).join("");
  $("fFinds").innerHTML=a===""||k!==""||!finds.length||(+a>23&&!spoil)?"":`${nm(1)?`<h3>Treasure here</h3><div class="fish">${nm(1)}</div>`:""}${nm(0)?`<h3>Junk here</h3><div class="fish">${nm(0)}</div>`:""}`;
};
$("fLede").textContent=`${D.fish.length} creatures across ${D.tiers.length} rarities. Anything past Mythic, and everything in Aurelis, stays ??? until you show spoilers. The type tells you which bait works: the right one makes a creature 5x as likely.`;
["fArea","fTier","fType"].forEach(k=>$(k).addEventListener("change",()=>{shown=PAGE;drawFish();}));
$("fSearch").addEventListener("input",()=>{shown=PAGE;drawFish();});
$("fMore").addEventListener("click",()=>{shown+=PAGE;drawFish();});

// ---- islands
const isle=i=>{
  const r=typeof i[0]==="number"?i[0]:null,name=area(i[0]);
  const live=D.npcs.filter(p=>p[1].replace(", Aurelis","").replace("The Loom","The Cloud Sea").includes(name)).map(p=>p[0]);
  const w=D.weather.find(x=>x[0]===name),c=r===null?0:D.fish.filter(f=>f[2]===r).length;
  const d=[];
  if(i[3].length)d.push(["Fish at",i[3].join(", ")]);
  if(live.length)d.push(["Who's here",live.join(", ")]);
  if(w)d.push(["Weather",w[5]]);
  if(i[4])d.push(["Distance",i[4].toLocaleString("en-US")+" m from Fox Harbor"]);
  return`<div class="panel" ${at("isle",r===24?"The Loom":name)}>${i[5]?`<img src="../img/${i[5]}.webp" alt="" width="760" height="483" loading="lazy">`:""}<h3>${esc(r===24?"The Cloud Sea and the Loom":name)}${dr(name)}</h3><p>${esc(i[2])}</p><dl>${d.map(x=>`<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join("")}</dl>${c?`<button class="link" type="button" data-fish="${r}">See all ${c} creatures here</button>`:""}</div>`;
};
$("iSea").innerHTML=D.islands.filter(i=>i[1]==="sea").map(isle).join("");
$("iUnder").innerHTML=D.islands.filter(i=>i[1]==="under").map(isle).join("");
cover("cIsles","The seven islands of Aurelis, what's on them and who lives there.",()=>`<div class="isl">${D.islands.filter(i=>i[1]==="aur").map(isle).join("")}</div>`);
cover("cReach","How the trip works. The first ride up is worth seeing for yourself.",()=>`<ol class="go"><li><b>Find a Dawnforge Crystal.</b> Fish at sea, outside both realms. 1 in 900 catches, better with Salvage, up to 2.5%.</li><li><b>Slot it at the helm.</b> Use the white marble stand. Only one key can be in at a time.</li><li><b>Sail at The Halo.</b> It refuses the ship. Hold your course and something answers from above.</li><li><b>Going home is free.</b> Sail back into the pillar of light where you arrived.</li></ol>`);

// ---- NPCs and quests
$("qLede").textContent=`${firm(D.npcs).length} NPCs and ${qAll.length} quests. Steps in a chain go in order. A secret chain and everyone in Aurelis stay covered.`;
const groups=[["On the ship",p=>p[1].startsWith("The ship")],["Fox Harbor",p=>p[1]==="Fox Harbor"],["The islands",p=>!p[1].startsWith("The ship")&&p[1]!=="Fox Harbor"&&!p[1].includes("Aurelis")],["Aurelis",p=>p[1].includes("Aurelis")]];
const npcOpen=new Set(["Pip"]);
const step=s=>`<li ${at("quest",s[0])}><div><b>${esc(s[0])}</b>${nw(s[4])}<span>${esc(s[1])}</span></div><div class="rw">${esc(s[2])}</div></li>`;
const drawQ=()=>{
  const q=$("qSearch").value.trim().toLowerCase();let any=false;
  const h=groups.map(([g,t])=>{
    const aur=g==="Aurelis",lock=aur&&!spoil&&!opened.has("q-aur");
    if(lock){if(q)return"";any=true;return`<h3>${g}</h3><div class="cover"><p><b>Spoilers.</b> Four new faces and the chain that holds the realm together.</p><button type="button" data-open="q-aur">Show this</button></div>`;}
    const b=D.npcs.filter(t).map(p=>{
      let ch=D.quests.filter(c=>c[0]===p[0]);const total=ch.reduce((a,c)=>a+c[4].length,0);
      const me=(p.slice(0,4).join(" ")).toLowerCase().includes(q);
      const sec=c=>c[3]==="s"&&!spoil&&!opened.has("q-sec");
      if(q&&!me){ch=ch.filter(c=>!sec(c)&&(c[1]+" "+c[4].map(s=>s.slice(0,3).join(" ")).join(" ")).toLowerCase().includes(q));if(!ch.length)return"";}
      any=true;let hiddenDone=false;
      const body=ch.map(c=>{if(sec(c)){if(hiddenDone)return"";hiddenDone=true;return`<div class="cover"><p><b>Spoilers.</b> A secret chain, and what comes after it.</p><button type="button" data-open="q-sec">Show this</button></div>`;}
        return`<div><h4>${esc(c[1])}${c[2]?`<small>Opens after ${esc(c[2])}</small>`:""}</h4><ol class="steps">${c[4].map(step).join("")}</ol></div>`;}).join("");
      const isNew=ch.some(c=>c[4].some(s=>s[4]));
      return`<details class="who" ${at("npc",p[0])} data-npc="${esc(p[0])}"${(q||npcOpen.has(p[0]))?" open":""}><summary>${p[4]?`<img src="../img/${p[4]}.webp" alt="" width="48" height="48" loading="lazy">`:""}<b>${esc(p[0])}</b><span>${esc(p[1])}, ${total} ${total===1?"quest":"quests"}</span>${nw(isNew)}${dr(p[0])}</summary><div class="in${p[4]?" pic":""}">${p[4]?`<img src="../img/${p[4]}.webp" alt="${esc(p[0])}" width="300" height="500" loading="lazy">`:""}<div><p>${esc(p[2])}.</p>${p[3]?`<p><b>Sells:</b> ${esc(p[3])}</p>`:""}${body}</div></div></details>`;}).join("");
    return b?`<h3>${g}</h3>${b}`:"";}).join("");
  $("qList").innerHTML=any?h:`<p class="note">Nothing matches. Covered quests don't show up in a search.</p>`;
};
$("qList").addEventListener("toggle",e=>{const k=e.target.dataset&&e.target.dataset.npc;if(k&&!$("qSearch").value)npcOpen[e.target.open?"add":"delete"](k);},true);
$("qSearch").addEventListener("input",drawQ);

// ---- spoiler switch and shared clicks
const drawSpoil=()=>{const b=$("spoil");b.setAttribute("aria-pressed",spoil);b.textContent=spoil?"Hide spoilers":"Show spoilers";drawCovers();drawFish();drawQ();};
$("spoil").addEventListener("click",()=>{spoil=!spoil;opened.clear();save("fas-spoilers",spoil?"1":"0");drawSpoil();});
document.addEventListener("click",e=>{
  const o=e.target.closest("[data-open]"),f=e.target.closest("[data-fish]"),ty=e.target.closest("[data-type]");
  if(o){opened.add(o.dataset.open);if(o.dataset.open==="q-sec")npcOpen.add("Tobias");drawCovers();drawQ();}
  if(f||ty){$("fArea").value=f?f.dataset.fish:"";$("fType").value=ty?ty.dataset.type:"";$("fTier").value="";$("fSearch").value="";shown=PAGE;drawFish();location.hash="fish";}
});
drawSpoil();

// ---- planner
const fill=(id,a,f)=>{$(id).innerHTML=a.map((r,i)=>`<option value="${i}">${esc(f(r))}</option>`).join("");};
fill("pRod",D.rods,r=>`${r[0]} (${r[1]})`);
fill("pLine",D.lines,r=>`${r[0]} (${r[5].toFixed(1)} s)`);
fill("pBob",D.bobbers,r=>r[0]);
fill("pBait",D.bait,r=>r[0]);
$("pEnc").innerHTML='<option value="0">No enchant</option>'+encT.slice(2).map(t=>`<optgroup label="${t}">${encS.filter(x=>x[0][1]===t).map(([r,i])=>`<option value="${i+1}">${esc(r[0])}</option>`).join("")}</optgroup>`).join("");
const KEY="fas-planner",ids=["pRod","pLine","pBob","pBait","pEnc"];
$("pRod").value="3";$("pLine").value="1";$("pBob").value="1";$("pBait").value="3";
try{const s=JSON.parse(load(KEY)||"null");if(s)ids.forEach((k,i)=>{if(s[i]!=null&&$(k).options[s[i]])$(k).value=s[i];});}catch(e){}
const pct=v=>v>=10?v.toFixed(0)+"%":v>=1?v.toFixed(1)+"%":v.toFixed(2)+"%";
const ladder=(luck,max)=>{const w=D.weights.map((x,i)=>i<=max?x*(1+luck/100)**i:0),s=w.reduce((a,b)=>a+b,0);return w.map(x=>x/s);};
const calc=()=>{
  const rod=D.rods[$("pRod").value],ln=D.lines[$("pLine").value],bob=D.bobbers[$("pBob").value],bt=D.bait[$("pBait").value];
  const ri=+$("pRod").value;if($("pPic").getAttribute("src")!==rodPic(rod,ri)){$("pPic").src=rodPic(rod,ri);$("pPic").alt=rod[0];}
  const ei=+$("pEnc").value,base=ei?D.enchants[ei-1]:null,rank=Math.max(1,D.tiers.indexOf(rod[1])),grow=(v,top)=>{const g=v<0?v:v+Math.floor((v*(rank-1)+12)/24);return top===undefined?g:v<0?top:Math.min(g,top);};
  // most enchants grow with the rod: listed points on Common and Uncommon, the game's own Ascended value at the top
  const en=base&&base[11]?base.map((v,i)=>i>1&&i<7&&v?grow(v,base[11][i-2]):i===7&&base[10]?v.replace("+"+base[10],"+"+grow(base[10])):v):base,e=en||["",0,0,0,0,0,0,"",""];
  let max=D.tiers.indexOf(rod[2]);const pact=en&&en[0]==="Abyssal Pact";
  const lure=Math.max(-50,ln[2]+bob[2]+bt[2]+e[2]+(pact&&max>4?10:0)),luck=Math.max(-80,rod[3]+ln[1]+bob[1]+bt[1]+e[3]);
  const str=Math.min(300,Math.max(-50,rod[4]+ln[3]+bob[3]+e[4])),salv=rod[5]+bob[4]+e[5],mut=rod[6]+e[6]+(bt[5]||0),bite=ln[5]+bob[5];
  if(pact&&max<5)max++;
  const gf=en?D.gemFind.find(g=>g[0]===en[0]):null;
  const gem=Math.min(35,3.5*(1+salv/100)*(1+(gf?parseInt(gf[1].slice(1),10):0)/100));
  const mu=2.5*(1+mut/100)*(en&&en[7]==="Mutation x2"?2:1);
  const S=[["Lure",lure],["Luck",luck],["Strength",str],["Salvage",salv],["Mutation",mut]],top=Math.max(100,...S.map(s=>Math.abs(s[1])));
  $("rBars").innerHTML=S.map(([k,v])=>`<div class="bar"><span>${k}</span><div class="t"><div class="f${v<0?" neg":""}" style="width:${Math.abs(v)/top*100}%"></div></div><span class="v">${v>0?"+":""}${v}</span></div>`).join("");
  $("rOut").innerHTML=[[(16.5/(1+lure/100)).toFixed(1)+" s","Average wait for a bite"],[bite.toFixed(1)+" s","Bite window to click"],[D.tiers[max],"Rarest fish you can catch"],[pct(4*(1+str/100)),"Chance of a Huge fish"],[pct(.3*(1+str/100)),"Chance of a Titanic fish"],[pct(gem),"Gem chance per catch"],[pct(mu),"Mutation chance per catch"]].map(o=>`<div><b>${esc(o[0])}</b><span>${esc(o[1])}</span></div>`).join("");
  const p=ladder(luck,max);
  $("rLad").innerHTML=D.tiers.map((t,i)=>i>max?"":`<div>${tag(t)}<span>${p[i]>=.1?pct(p[i]*100):"1 in "+Math.max(1,p[i]>=.02?+(1/p[i]).toFixed(1):Math.round(1/p[i])).toLocaleString("en-US")}</span></div>`).join("")+(max<13?`<div class="off">${D.tiers[max+1]} and up need a better rod</div>`:"");
  const notes=["Counts fish only, before trolling and events."];
  if(max>10)notes.push("Hallowed fish only live in Aurelis."+(max>11?` Exalted${max>12?" and Ascended":""} fish also live at ${max>12?"seven":"two"} of the islands at sea, only in the special pools.`:""));
  if(en&&en[8]!=="Always")notes.push(`${en[0]} only counts when: ${en[8]}.`);
  if(en&&en[7])notes.push(`Also: ${en[7]}.${en[10]?" The bars leave that out.":""}`);
  notes.push("Trolling cuts the wait by a quarter. Sea events double mutation chance.");
  $("rNote").textContent=notes.join(" ");
  save(KEY,JSON.stringify(ids.map(k=>$(k).value)));
};
ids.forEach(k=>$(k).addEventListener("change",calc));
$("pReset").addEventListener("click",()=>{ids.forEach(k=>{$(k).value="0";});calc();});
calc();

// ---- five tabs, and the pages inside each
const PLACE=[
["Start here","New to the ship, or back for the update?",[["start","Your first hour","new player begin beginner tutorial play walkthrough help cast first quest sail"],["ascension","New in Ascension","whats new update 1.2.0 patch expansion"]]],
["Gear","What you fish with, and how to make it better.",[["rods","Rods","fishing rod"],["tackle","Lines and bobbers","tackle line bobber bite window"],["bait","Bait","worm luck lure"],["tanks","Fish tanks","bag space full aquarium gold limit purse"],["enchants","Enchants","enchantment list"],["stations","Forges and gems","crafting anvil forge altar"]]],
["Fish","What you can catch, and how rare it is.",[["fish","Fish index","creatures treasure junk type types which bait"],["mutations","Mutations","golden prismatic price worth"],["odds","Catch odds","chance rarity rarities common uncommon rare epic legendary mythic celestial astral infernal aetheric obsidian hallowed exalted ascended trolling size fish"]]],
["World","Where to sail, who to meet and what to look for.",[["islands","Islands","map distance sail travel"],["quests","NPCs and quests","characters people missions"],["weather","Weather and events","rain storm sea event night"],["extras","Your ship","skins paint engine speed captain"],["pets","Pets","polly pet mastery training"],["achievements","Achievements and charms","titles rewards"]]],
["Planner","Try gear before you buy it.",[["planner","Loadout planner","build calculator best"],["stats","What each stat does","luck lure strength salvage mutation bite window max catch"]]]];
// the parts of longer pages that people look for by name
const PARTS=[["next","What to do after your first hour","next goal"],["help","Stuck? Common questions","sell selling fish bag full money coins copper silver gold help"],["aurelis","How to reach Aurelis","dawnforge crystal halo cloud sea"],["new-rods","The nine new rods","hallowed exalted ascended"],["gems","The three gems","rough cut abyssal gem find"],["fusion","Gem fusion","fuse combine gems"],["enchanting","Enchanting station","enchant roll console"],["magnetic-forge","Magnetic forge","quest rods lodestone"],["hellforge","Hellforge","anvil celestial astral infernal aetheric obsidian"],["forging","Forge Parts","blank reel tip forge sense stoke attune"],["loom","The Loom","weave last forge"],["underburn","The Underburn","hellforge crystal halo lava"],["aurelis-islands","The islands of Aurelis","cloud sea"],["events","Sea events","blood moon aurora starfall tempest"],["engine","Engine upgrades","ship speed"],["charms","Charms","rod charm"]];
const PAGES=PLACE.flatMap(([t,,l])=>l.map(p=>[...p,t]));
// where a single thing lives, by the first word of its address
const HOME={rod:"rods",line:"tackle",bobber:"tackle",bait:"bait",tank:"tanks",enchant:"enchants",fish:"fish",find:"fish",mutation:"mutations",isle:"islands",quest:"quests",npc:"quests",event:"weather",skin:"extras",pet:"pets",goal:"achievements",charm:"achievements"};
const open=id=>spoil||opened.has(id);
const KIN={};D.quests.forEach(c=>c[4].forEach(q=>{KIN[key(q[0])]=c;}));
const aurNpc=n=>D.npcs.some(p=>p[0]===n&&p[1].includes("Aurelis"));
const qCovered=c=>(aurNpc(c[0])&&!open("q-aur"))||(c[3]==="s"&&!open("q-sec"));
// clears a filter that would hide the thing, then says which element to land on. A covered thing lands on its cover, never on its name
const reach=h=>{
  const [,k,v]=h.match(/^([a-z]+)-(.+)$/)||[];
  if(!HOME[k])return null;
  if(k==="rod"&&rodF!=="All"){rodF="All";drawRods();}
  if(k==="enchant"){encF=encR="All";$("encSearch").value="";drawEnc();}
  if(k==="fish"){const f=D.fish.find(x=>key(x[0])===v);if(f&&!hid(f)){$("fArea").value=$("fTier").value=$("fType").value="";$("fSearch").value=f[0];shown=PAGE;drawFish();}}
  if(k==="find"){const f=D.finds.find(x=>key(x[0])===v);if(f&&(f[1]<24||spoil)){$("fArea").value=String(Math.max(0,f[1]));$("fTier").value=$("fType").value=$("fSearch").value="";shown=PAGE;drawFish();}}
  if(k==="quest"||k==="npc"){const c=KIN[v],p=D.npcs.find(x=>key(x[0])===v),who=k==="npc"?p&&p[0]:c&&!qCovered(c)&&c[0];if(who)npcOpen.add(who);$("qSearch").value="";drawQ();}
  const el=document.getElementById(h);
  return el||(k==="isle"&&D.islands.some(i=>i[1]==="aur"&&key(area(i[0]))===v)?$("aurelis-islands"):$(HOME[k]));
};
// the spoiler switch only shows on pages that cover something
const COVERED=new Set(["ascension","tanks","stations","fish","islands","quests","achievements"]);
const views=[...document.querySelectorAll("[data-view]")];
const show=jump=>{
  let h="";try{h=decodeURIComponent(location.hash.slice(1));}catch(e){}
  // things first: one or two share a name with nothing else, and sections keep their own addresses
  const sec=document.getElementById(h),el=sec&&sec.matches("section")?sec:reach(h),v=(el&&el.closest("[data-view]"))||views[0],id=v.dataset.view;
  const pg=PAGES.findIndex(p=>p[0]===id),tab=PLACE.find(p=>p[0]===PAGES[pg][3]);
  views.forEach(x=>{x.hidden=x!==v;});
  $("top").classList.toggle("sr",id!=="start");
  document.title=(id==="start"?"":PAGES[pg][1]+" | ")+"Fish and Ships player guide";
  [...$("tabs").children].forEach(a=>{if(a.hash==="#"+tab[2][0][0])a.setAttribute("aria-current",a.hash==="#"+id?"page":"true");else a.removeAttribute("aria-current");});
  $("sub").innerHTML=`<p><b>${tab[0]}</b>${tab[1]}</p><div>${tab[2].map(p=>`<a href="#${p[0]}"${p[0]===id?' aria-current="page"':""}>${p[1]}</a>`).join("")}</div>`;
  $("spoil").hidden=!COVERED.has(id);
  const nx=PAGES[pg+1];$("after").hidden=!nx||id==="start";
  if(nx)$("after").innerHTML=`<div class="wrap"><a href="#${nx[0]}">Next: ${nx[1]}</a></div>`;
  document.querySelectorAll(".hit").forEach(x=>x.classList.remove("hit"));
  if(!jump)return;
  if(!el||el.id===id){scrollTo(0,0);return;}
  el.scrollIntoView(el.matches("section")?undefined:{block:"center"});
  if(!el.matches("section")){el.classList.add("hit");el.tabIndex=-1;el.focus({preventScroll:true});}
};
addEventListener("hashchange",()=>show(true));
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();show(true);}});

// ---- one search box over the whole guide. It is built fresh each time, so a covered name is never in it
const all=()=>{
  const l=[],add=(kind,name,id,more,words)=>l.push({kind,name,id,more:more||"",n:name.toLowerCase(),w:(words||"").toLowerCase()});
  PAGES.forEach(p=>add("Page",p[1],p[0],p[3],p[2]));PARTS.forEach(p=>add("Page",p[1],p[0],"",p[2]));
  const each=(kind,k,a,f)=>a.forEach(r=>add(kind,r[0],k+"-"+key(r[0]),f?f(r):""));
  each("Rod","rod",D.rods,r=>r[1]);each("Line","line",D.lines);each("Bobber","bobber",D.bobbers);each("Bait","bait",D.bait.slice(1));
  each("Tank","tank",D.tanks);if(open("cTanks"))each("Tank","tank",D.bigTanks||[]);
  each("Enchant","enchant",D.enchants,r=>r[1]);
  each("Fish","fish",D.fish.filter(f=>!hid(f)),f=>D.tiers[f[1]]+", "+area(f[2])+(f[6]?", "+D.types[f[6]][0]:""));
  D.finds.filter(f=>f[1]<24||spoil).forEach(f=>add(f[2]?"Treasure":"Junk",f[0],"find-"+key(f[0]),f[1]<0?"Anywhere at sea":area(f[1])));
  each("NPC","npc",D.npcs.filter(p=>!p[1].includes("Aurelis")||open("q-aur")),p=>p[1]);
  D.quests.filter(c=>!qCovered(c)).forEach(c=>c[4].forEach(q=>add("Quest",q[0],"quest-"+key(q[0]),c[0])));
  D.islands.filter(i=>i[1]!=="aur"||open("cIsles")).forEach(i=>{const m=i[0]===24?"The Loom":area(i[0]);add("Island",m,"isle-"+key(m));});
  each("Event","event",D.events);each("Mutation","mutation",D.mutations);
  each("Pet","pet",D.pets);each("Ship skin","skin",D.skins);
  D.achievements.filter(g=>g[2]!=="a"||open("cAch")).forEach(g=>each("Achievement","goal",g[1]));
  const locked=open("cAch")?[]:D.achievements.filter(g=>g[2]==="a").flatMap(g=>g[1].map(a=>a[0]));
  each("Charm","charm",D.charms.filter(c=>!locked.some(a=>c[1].includes(a))));
  return l;
};
const plain=v=>v.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/\s+/g," ").trim();
// small words that people type in a question and no page is about
const SMALL=/^(a|an|the|how|do|does|i|my|to|can|get|is|are|what|where|of|for|in|on|me|with)$/;
const look=q=>{
  const w=q.replace(/[?!.,]/g,"").split(" "),k=w.filter(x=>!SMALL.test(x)),t=k.length?k:w;
  return all().map((x,i)=>{
    const s=x.n===q||x.n==="the "+q?0:x.n.startsWith(q)||x.n.startsWith("the "+q)?1:(" "+x.n).includes(" "+q)?2:x.n.includes(q)?3:t.every(w=>(x.n+" "+x.w+" "+x.kind.toLowerCase()+" "+x.more.toLowerCase()).includes(w))?4:9;
    return[s,i,x];}).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
};
const box=$("find"),list=$("found");
const MOST=12;
const drawFound=()=>{
  const q=plain(box.value);list.hidden=q.length<2;if(list.hidden)return;
  const r=look(q);
  list.innerHTML=r.slice(0,MOST).map(x=>`<a href="#${x.id}"><b>${esc(x.name)}</b><span>${x.kind}${x.more?", "+esc(x.more):""}</span></a>`).join("")+(r.length>MOST?`<p>${r.length-MOST} more. Keep typing to narrow it down.</p>`:"")||`<p role="status">Nothing matches.${spoil?"":" Names under a spoiler cover don't show up here."}</p>`;
};
const shut=()=>{list.hidden=true;};
box.addEventListener("input",drawFound);box.addEventListener("focus",drawFound);
box.addEventListener("keydown",e=>{const a=list.querySelector("a");
  if(e.key==="Enter"&&!list.hidden&&a){e.preventDefault();a.click();}
  if(e.key==="ArrowDown"&&!list.hidden&&a){e.preventDefault();a.focus();}
  if(e.key==="Escape")shut();});
list.addEventListener("keydown",e=>{const a=e.target.closest("a");if(!a)return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const to=e.key==="ArrowDown"?a.nextElementSibling:a.previousElementSibling;(to&&to.matches("a")?to:box).focus();}
  if(e.key==="Escape"){box.focus();shut();}});
list.addEventListener("click",e=>{if(e.target.closest("a")){box.value="";box.blur();shut();}});
document.addEventListener("click",e=>{if(!e.target.closest(".find"))shut();});
show(!!location.hash);
// a link from outside: the browser jumps to the section by itself, so go back up to the tabs once it has
addEventListener("load",()=>{const n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];if(location.hash&&(!n||n.type==="navigate"))setTimeout(()=>show(true),60);});
}
