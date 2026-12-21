/* Stasera? Cosa mangiamo? — categorie, cataloghi e illustrazioni originali.
   Riga prodotto: nome|illustrazione|ingredienti|prezzo   ("#Titolo" = sezione)
   I prezzi delle catene variano da locale a locale: si lasciano vuoti e si inseriscono nell'ordine. */
(function(){
const KEY=s=>String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,40)||'x';

/* ---------------- illustrazioni (SVG originali, 64x64) ---------------- */
const RICE='#f7f4ee',NORI='#1f2b25',BUN='#d68c3c',BUN2='#e7a85a',GOLD='#d9a441';
const col=s=>(s||'').split(',').filter(Boolean);
const svg=b=>`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;
function scatter(cx,cy,R,cols,n,r,seed){let o='';if(!cols.length)return o;for(let i=0;i<n;i++){const a=i*2.39996+(seed||0),rr=R*Math.sqrt((i+.5)/n);o+=`<circle cx="${(cx+rr*Math.cos(a)).toFixed(1)}" cy="${(cy+rr*Math.sin(a)).toFixed(1)}" r="${r}" fill="${cols[i%cols.length]}"/>`}return o}
const K={
  pizza(a,b){const sauce=a||'#d8452b',tops=col(b||'#2f8f46');const white=/^#f/i.test(sauce);
    return `<circle cx="32" cy="32" r="29" fill="#e2a95b"/><circle cx="32" cy="32" r="29" fill="none" stroke="#c98a3e" stroke-width="2"/><circle cx="32" cy="32" r="23.5" fill="${sauce}"/>`+(white?'':scatter(32,32,17,['#fff3d6'],7,4.2,1))+scatter(32,32,19,tops,12,2.6,.5)+`<path d="M32 8.5v47M11.6 20.2l40.8 23.6M11.6 43.8l40.8-23.6" stroke="#0000001f" stroke-width="1"/>`},
  calzone(){return `<path d="M5 44A27 27 0 0 1 59 44Z" fill="#dda157"/><path d="M5 44A27 27 0 0 1 59 44" fill="none" stroke="#b9782f" stroke-width="3" stroke-dasharray="2 4"/>`+scatter(32,32,12,['#b0662a','#c27a38'],7,1.6,2)+`<path d="M5 44h54" stroke="#b9782f" stroke-width="2"/>`},
  nigiri(a,b,c){const f=a||'#f4774f',s=b||'#ffd2c2';return `<rect x="11" y="31" width="42" height="18" rx="9" fill="${RICE}" stroke="#e3dccd"/>`+scatter(32,40,7,['#e9e2d2'],8,1.1,3)+`<path d="M7 33c3-11 47-13 50-2 1 4-2 6-6 6H13c-4 0-7-1-6-4z" fill="${f}"/><path d="M17 25l7 10M28 23l6 12M39 23l6 12" stroke="${s}" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`+(c?`<rect x="27" y="22" width="10" height="27" fill="${NORI}" rx="1"/>`:'')},
  sashimi(a,b){const cs=col(a||'#f4774f'),s=b||'#ffffff';return `<ellipse cx="32" cy="38" rx="27" ry="14" fill="#5f9e3e"/><path d="M8 38h48" stroke="#3f7a28" stroke-width="1.5"/>`+[0,1,2].map(i=>`<g transform="translate(${14+i*12} ${28+(i%2)*2}) rotate(-12)"><rect width="13" height="20" rx="3" fill="${cs[i%cs.length]}"/><path d="M3 4l7 3M3 10l7 3M3 16l7 3" stroke="${s}" stroke-width="1.6" opacity=".55"/></g>`).join('')},
  maki(a,b){const f=col(a||'#f4774f');return `<circle cx="32" cy="32" r="25" fill="${NORI}"/><circle cx="32" cy="32" r="20.5" fill="${RICE}"/>`+scatter(32,32,17,['#e9e2d2'],14,1.1,1)+`<circle cx="32" cy="32" r="8.5" fill="${f[0]}"/>`+(f[1]?`<circle cx="35" cy="29" r="4" fill="${f[1]}"/>`:'')},
  uramaki(a,b){const f=col(a||'#f4774f,#9ccc65'),top=b;return `<circle cx="32" cy="34" r="25" fill="${RICE}" stroke="#e3dccd"/>`+scatter(32,34,22,['#3a3a3a','#e8d49c'],22,1,2)+`<circle cx="32" cy="34" r="14" fill="none" stroke="${NORI}" stroke-width="3"/><path d="M32 22a12 12 0 0 0 0 24z" fill="${f[0]}"/><path d="M32 22a12 12 0 0 1 0 24z" fill="${f[1]||f[0]}"/>`+(f[2]?`<circle cx="32" cy="34" r="4" fill="${f[2]}"/>`:'')+(top?`<path d="M9 22c8-14 38-14 46 0-8-5-38-5-46 0z" fill="${col(top)[0]}"/>`+(col(top)[1]?`<path d="M15 16c6-6 28-6 34 0" stroke="${col(top)[1]}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`:''):'')},
  futomaki(a){const f=col(a||'#f4774f,#9ccc65,#ffcc80,#c3283f');return `<circle cx="32" cy="32" r="27" fill="${NORI}"/><circle cx="32" cy="32" r="23" fill="${RICE}"/>`+f.map((c,i)=>`<circle cx="${32+8*Math.cos(i*6.283/f.length)}" cy="${32+8*Math.sin(i*6.283/f.length)}" r="5.5" fill="${c}"/>`).join('')},
  temaki(a){const f=col(a||'#f4774f,#9ccc65');return `<path d="M30 60 8 14c10-6 38-8 50 2z" fill="${NORI}"/><ellipse cx="33" cy="15" rx="25" ry="8" fill="${RICE}"/>`+f.map((c,i)=>`<ellipse cx="${24+i*12}" cy="${11-i}" rx="8" ry="5" fill="${c}"/>`).join('')+`<path d="M22 22l16 30" stroke="#ffffff22" stroke-width="2"/>`},
  gunkan(a,b){const t=a||'#f4774f';return `<rect x="10" y="26" width="44" height="26" rx="12" fill="${NORI}"/><ellipse cx="32" cy="27" rx="21" ry="8" fill="${RICE}"/>`+(b==='r'?scatter(32,22,12,[t,t,'#ffd0a8'],26,2.6,1):`<ellipse cx="32" cy="21" rx="16" ry="8" fill="${t}"/>`+scatter(32,20,10,['#ffffff66'],6,1.2,2))},
  bowl(a,b){const f=col(a||'#f4774f,#9ccc65');const c=b||'#2e2a2f';return `<ellipse cx="32" cy="28" rx="27" ry="9" fill="${RICE}"/>`+scatter(32,26,18,f,14,4,1)+`<path d="M5 28c0 18 12 28 27 28s27-10 27-28" fill="${c}"/><ellipse cx="32" cy="28" rx="27" ry="9" fill="none" stroke="${c}" stroke-width="2"/>`},
  tartare(a){const f=a||'#f4774f';return `<ellipse cx="32" cy="46" rx="27" ry="10" fill="#e9eef0"/><rect x="18" y="22" width="28" height="22" rx="3" fill="${f}"/>`+scatter(32,32,10,['#ffffff55','#9ccc65'],12,1.6,2)+`<ellipse cx="32" cy="22" rx="14" ry="5" fill="#9ccc65"/>`},
  gyoza(){return [0,1].map(i=>`<g transform="translate(${i*20-10} ${i*6})"><path d="M14 40c0-14 12-22 22-22s20 8 20 22z" fill="#f3dcae"/><path d="M14 40h42" stroke="#cf9443" stroke-width="4" stroke-linecap="round"/><path d="M22 26l3 6M30 21l1 7M38 21l-1 7M46 26l-3 6" stroke="#d9b77a" stroke-width="1.6"/></g>`).join('')},
  tempura(a){const v=a==='veg';return v?scatter(32,34,16,['#e8b04c','#d99a32','#f0c46b'],9,7,1):[0,1,2].map(i=>`<g transform="translate(${i*12-12} ${i*4-4}) rotate(${-20+i*10} 32 32)"><path d="M14 44c6-22 24-30 34-26 4 2 2 6-2 7-10 2-20 10-24 22z" fill="#e7ae47"/><path d="M48 18l8-6-1 9z" fill="#e2522f"/></g>`).join('')},
  soup(a){return `<ellipse cx="32" cy="27" rx="26" ry="9" fill="${a||'#c79a5b'}"/>`+scatter(32,26,14,['#f5f0e1','#5e9e3a'],9,2.4,1)+`<path d="M6 27c0 18 11 29 26 29s26-11 26-29" fill="#7a1f1f"/><ellipse cx="32" cy="27" rx="26" ry="9" fill="none" stroke="#7a1f1f" stroke-width="2"/>`},
  edamame(){return [0,1,2].map(i=>`<g transform="rotate(${-30+i*30} 32 34)"><path d="M10 34c4-8 40-8 44 0-4 8-40 8-44 0z" fill="#7cb342"/>`+[18,28,38,46].map(x=>`<circle cx="${x}" cy="34" r="3.4" fill="#9ccc65"/>`).join('')+`</g>`).join('')},
  salad(a){const f=col(a||'#4c8c2b');return `<ellipse cx="32" cy="28" rx="26" ry="9" fill="${f[0]}"/>`+scatter(32,25,17,f.slice(1).length?f.slice(1):['#6fae4a','#3d7a2a'],16,3,1)+`<path d="M6 28c0 17 11 28 26 28s26-11 26-28" fill="#f2efe9"/><ellipse cx="32" cy="28" rx="26" ry="9" fill="none" stroke="#e0dbd2" stroke-width="2"/>`},
  noodles(a,b){const n=a||'#d9b26a';return `<ellipse cx="32" cy="28" rx="26" ry="9" fill="${n}"/>`+(b==='rice'?scatter(32,26,18,['#fff7e6','#f2c94c','#7cb342','#e57c3a'],30,1.8,1):`<path d="M12 27c4-4 8 4 12 0s8 4 12 0 8 4 12 0M14 31c4-4 8 4 12 0s8 4 12 0 8 4 10 0" stroke="#b88b3e" stroke-width="2" fill="none"/>`+scatter(32,24,14,['#7cb342','#e57c3a'],6,2,2))+`<path d="M6 28c0 17 11 28 26 28s26-11 26-28" fill="#2e2a2f"/><ellipse cx="32" cy="28" rx="26" ry="9" fill="none" stroke="#2e2a2f" stroke-width="2"/>`},
  mochi(a){const f=col(a||'#f8bbd0,#c5e1a5,#fff3c4');return f.slice(0,3).map((c,i)=>`<circle cx="${16+i*16}" cy="${38-(i%2)*8}" r="12" fill="${c}"/><ellipse cx="${12+i*16}" cy="${33-(i%2)*8}" rx="4" ry="2.5" fill="#ffffff99"/>`).join('')},
  burger(L,b){
    const T={l:[3,'#6db33f'],t:[3.5,'#e04a32'],c:[3,'#f4c430'],p:[6,'#5b331d'],b:[3,'#b5442f'],k:[7,GOLD],f:[6,'#f0d6a0'],v:[6,'#6f8f3a'],o:[2.5,'#efe6f5'],m:[5,BUN],s:[2,'#f6e7c1'],j:[2.5,'#3f8f3a'],e:[4,'#fff6d8']};
    const ls=String(L||'lcp').split('').reverse().filter(x=>T[x]);
    let h=6+ls.reduce((s,x)=>s+T[x][0],0)+14,y=32+h/2,o='';
    o+=`<rect x="8" y="${y-6}" width="48" height="6" rx="3" fill="${BUN}"/>`;y-=6;
    for(const x of ls){const [t,c]=T[x];y-=t;
      if(x==='l'||x==='j')o+=`<path d="M6 ${y+t}q4 -${t+2} 8 0t8 0t8 0t8 0t8 0t8 0z" fill="${c}"/>`;
      else if(x==='c')o+=`<path d="M9 ${y}h46l-6 ${t+4}-5 -${t+1}-6 ${t+3}-6 -${t+3}-6 ${t+3}z" fill="${c}"/>`;
      else if(x==='k')o+=`<rect x="6" y="${y}" width="52" height="${t}" rx="${t/2}" fill="${c}"/>`+scatter(32,y+t/2,6,['#c38a2c'],8,1.1,1);
      else o+=`<rect x="${x==='m'?8:7}" y="${y}" width="${x==='m'?48:50}" height="${t}" rx="${t/2}" fill="${c}"/>`;}
    o+=`<path d="M8 ${y}c0-16 48-16 48 0z" fill="${b==='x'?'#e9c48a':BUN2}"/>`+(b==='x'?'':scatter(32,y-6,9,['#fff3d0'],7,1.1,1));
    return o},
  toast(a){return `<rect x="10" y="14" width="44" height="38" rx="8" fill="#e9c48a"/><rect x="10" y="14" width="44" height="38" rx="8" fill="none" stroke="#b27a3a" stroke-width="3"/><path d="M16 24l32 20M16 34l22 14M26 20l24 16" stroke="#9c6a32" stroke-width="2"/>`+(a?`<path d="M10 40h44v4c-6 3-10-2-14 2s-10-2-14 2-10-2-16 1z" fill="${a}"/>`:'')},
  wrap(a){const f=col(a||'#d9a441,#6db33f,#e04a32');return `<path d="M10 50 44 12c6-2 12 4 10 10L18 58c-4 2-10-4-8-8z" fill="#efd8a6"/><path d="M14 46 48 10" stroke="#d8b878" stroke-width="2"/><ellipse cx="48" cy="17" rx="8" ry="6" transform="rotate(45 48 17)" fill="#f6e7c1"/>`+scatter(48,17,4,f,7,2,1)},
  fries(a,b){const box=a||'#d7261e';let s='';for(let i=0;i<8;i++)s+=`<rect x="${16+i*4}" y="${8+(i%3)*4}" width="4" height="30" rx="1.5" fill="#f2c14e" transform="rotate(${-12+i*3.5} ${18+i*4} 40)"/>`;
    return s+(b?`<path d="M16 28c6 4 10-2 16 2s10-2 16 2" stroke="${col(b)[0]}" stroke-width="4" fill="none" stroke-linecap="round"/>`+(col(b)[1]?scatter(32,26,8,[col(b)[1]],6,1.6,2):''):'')+`<path d="M12 30h40l-5 28H17z" fill="${box}"/><path d="M12 30c6 5 34 5 40 0" fill="none" stroke="#00000033" stroke-width="2"/>`},
  nuggets(a){return `<path d="M8 36h48l-5 20H13z" fill="${a||'#d7261e'}"/>`+[[20,30],[33,27],[45,31],[26,20],[39,19]].map(([x,y],i)=>`<path d="M${x-8} ${y}c0-7 5-9 9-9s8 3 7 9-4 7-8 7-8-2-8-7z" fill="${i%2?GOLD:'#e3b259'}"/>`).join('')},
  strips(a){return `<path d="M8 36h48l-5 20H13z" fill="${a||'#d7261e'}"/>`+[0,1,2,3].map(i=>`<rect x="${12+i*9}" y="${8+(i%2)*4}" width="9" height="30" rx="4.5" fill="${i%2?GOLD:'#e3b259'}" transform="rotate(${-14+i*9} ${16+i*9} 36)"/>`).join('')},
  wings(a){const c=a||'#c8742c';return [0,1,2].map(i=>`<g transform="translate(${i*14-14} ${(i%2)*8}) rotate(${-25+i*20} 32 32)"><path d="M22 40c-4-10 4-20 14-18 8 2 10 12 4 18-6 5-14 6-18 0z" fill="${c}"/><rect x="38" y="20" width="4" height="10" rx="2" fill="#f3e3c6" transform="rotate(40 40 25)"/></g>`).join('')},
  bucket(a){return `<path d="M10 26h44l-6 32H16z" fill="#fff"/>`+[0,1,2,3,4].map(i=>`<path d="M${13+i*9} 26h4.5l-1.5 32h-4.5z" fill="${a||'#c8102e'}"/>`).join('')+[[18,18],[30,14],[42,18],[24,22],[38,22]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="${i%2?GOLD:'#c8842e'}"/>`).join('')+`<path d="M10 26h44" stroke="#00000022" stroke-width="2"/>`},
  rings(){return [[22,30],[40,28],[30,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#e0a83f" stroke-width="7"/><circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#f2c86b" stroke-width="2" stroke-dasharray="3 3"/>`).join('')},
  bites(a){return scatter(32,34,16,[a||'#f0b54a','#e0a03a'],9,6.5,1)},
  sticks(){return [0,1,2].map(i=>`<g transform="rotate(${-20+i*20} 32 32)"><rect x="12" y="${26}" width="40" height="11" rx="5.5" fill="#e3a447"/><rect x="48" y="27" width="6" height="9" rx="3" fill="#fff6dc"/></g>`).join('')},
  nachos(a){return `<ellipse cx="32" cy="44" rx="27" ry="10" fill="#e9e2d4"/>`+[0,1,2,3,4].map(i=>`<path d="M${10+i*9} 44l${8} -22 ${8} 22z" fill="${i%2?'#f2c14e':'#e6ae35'}"/>`).join('')+`<path d="M12 36c6 4 10-2 16 2s10-2 16 2 8-2 10 0" stroke="${a||'#f4a300'}" stroke-width="4" fill="none" stroke-linecap="round"/>`},
  drink(a,b){return `<path d="M17 16h30l-4 42H21z" fill="${a||'#c8102e'}"/><rect x="14" y="12" width="36" height="6" rx="3" fill="#f2f2f2"/><path d="M36 12l6-10" stroke="#f2f2f2" stroke-width="3" stroke-linecap="round"/>`+(b?`<rect x="22" y="30" width="20" height="10" rx="2" fill="${b}"/>`:'')},
  can(a,b){return `<rect x="20" y="10" width="24" height="46" rx="5" fill="${a||'#c8102e'}"/><rect x="20" y="10" width="24" height="6" rx="3" fill="#cfd2d6"/><rect x="20" y="50" width="24" height="6" rx="3" fill="#cfd2d6"/><path d="M24 28h16" stroke="${b||'#ffffff'}" stroke-width="3" stroke-linecap="round"/>`},
  bottle(a){return `<path d="M27 6h10v10c6 4 8 8 8 14v24a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4V30c0-6 2-10 8-14z" fill="${a||'#8fc7e8'}" opacity=".9"/><rect x="26" y="4" width="12" height="5" rx="2" fill="#3a6ea5"/><rect x="19" y="32" width="26" height="12" fill="#ffffff88"/>`},
  sundae(a){return `<path d="M14 30h36l-6 22H20z" fill="#eef3f6"/><rect x="24" y="52" width="16" height="5" rx="2" fill="#dfe7ec"/><path d="M18 30c0-14 28-14 28 0z" fill="#fff8ec"/><path d="M22 20c4-6 16-6 20 0" fill="none" stroke="#f1e6d1" stroke-width="3"/><path d="M18 30c4-6 8 2 12-3s8 3 10-1 6 2 6 4" fill="${a||'#8a4b22'}"/>`},
  cone(a){return `<path d="M22 30l10 28 10-28z" fill="#d9a05b"/><path d="M24 34l14 4M26 40l10 3" stroke="#b47b3a" stroke-width="1.6"/><path d="M20 30c-2-12 8-20 12-22 4 2 14 10 12 22z" fill="${a||'#fff8ec'}"/>`},
  shake(a){return `<path d="M18 18h28l-4 40H22z" fill="${a||'#f7c6d0'}"/><path d="M16 18c0-12 32-12 32 0z" fill="#ffffffcc"/><rect x="14" y="16" width="36" height="5" rx="2.5" fill="#e8e8e8"/><path d="M38 6l-4 14" stroke="#e54b4b" stroke-width="3" stroke-linecap="round"/>`},
  donut(a){return `<circle cx="32" cy="32" r="24" fill="#dca15c"/><circle cx="32" cy="32" r="20" fill="${a||'#f48fb1'}"/><circle cx="32" cy="32" r="8" fill="#fff"/>`+scatter(32,32,17,['#ffffff','#ffd54f','#81d4fa'],14,1.2,1)},
  muffin(a){return `<path d="M16 34h32l-4 22H20z" fill="#e9e3da"/><path d="M20 34l1 22M26 34v22M32 34v22M38 34v22M44 34l-1 22" stroke="#d2c9bc" stroke-width="1.4"/><path d="M12 36c-2-16 12-24 20-24s22 8 20 24z" fill="${a||'#7b4a2a'}"/>`+scatter(32,26,9,['#3d2416'],7,1.6,2)},
  cake(a){return `<path d="M8 46 46 18l10 28z" fill="#f7e7c3"/><path d="M8 46h48v8H8z" fill="#c98a3e"/><path d="M8 46 46 18l10 28" fill="none" stroke="${a||'#d64545'}" stroke-width="4"/>`},
  pancake(){return [0,1,2].map(i=>`<ellipse cx="32" cy="${46-i*7}" rx="24" ry="7" fill="#e5a95a"/>`).join('')+`<path d="M14 30c6 6 10-2 16 4s10-4 16 0" stroke="#8a4b22" stroke-width="4" fill="none" stroke-linecap="round"/>`},
  croissant(){return `<path d="M8 42c4-18 20-26 24-26s20 8 24 26c-6-4-10-4-12 2-4-6-8-8-12-8s-8 2-12 8c-2-6-6-6-12-2z" fill="#e1a14f"/><path d="M22 24l6 14M32 18v18M42 24l-6 14" stroke="#b9772e" stroke-width="2"/>`},
  sauce(a){return `<ellipse cx="32" cy="44" rx="22" ry="8" fill="#e9eef0"/><path d="M14 30h36l-4 16H18z" fill="#f4f6f7"/><ellipse cx="32" cy="30" rx="18" ry="6" fill="${a||'#d32f2f'}"/><ellipse cx="27" cy="29" rx="5" ry="1.6" fill="#ffffff66"/>`},
  piadina(a,b){const f=col(a||'#e8a0a8,#fff6dc,#6db33f');const dolce=b==='d';return `<path d="M5 40A27 27 0 0 1 59 40Z" fill="#f1d7a1"/>`+scatter(32,30,16,['#d39a55','#c98a45'],12,1.6,1)+f.map((c,i)=>`<path d="M${6+i*2} ${40+i*2.6}q6 -4 13 0t13 0t13 0t${12-i*4} 0" stroke="${c}" stroke-width="${dolce?6:4.5}" fill="none" stroke-linecap="round"/>`).join('')+`<path d="M5 40h54" stroke="#d6b376" stroke-width="2"/>`},
  rotolo(a){const f=col(a||'#e8a0a8,#fff6dc,#6db33f');return `<rect x="6" y="22" width="40" height="22" rx="11" fill="#f1d7a1"/>`+scatter(26,33,10,['#d39a55'],8,1.5,1)+`<ellipse cx="46" cy="33" rx="10" ry="11" fill="#f6e2b6"/>`+f.map((c,i)=>`<ellipse cx="46" cy="33" rx="${8-i*2.3}" ry="${9-i*2.6}" fill="none" stroke="${c}" stroke-width="2.4"/>`).join('')},
  crescione(a){const f=col(a||'#e04a32,#fff6dc');return `<path d="M5 38A27 22 0 0 1 59 38Z" fill="#e8c27f"/><path d="M5 38A27 22 0 0 1 59 38" fill="none" stroke="#c99a52" stroke-width="3" stroke-dasharray="1 3"/>`+scatter(32,28,14,['#c98a45'],10,1.6,2)+f.map((c,i)=>`<path d="M${10+i*10} 38q6 4 12 0" stroke="${c}" stroke-width="3" fill="none"/>`).join('')+`<path d="M5 38h54" stroke="#c99a52" stroke-width="2"/>`},
  poke(a,b){const f=col(a||'#f4774f,#9ccc65,#7cb342,#ffb300,#8e44ad');const base=b||RICE;let o=`<circle cx="32" cy="32" r="29" fill="#2f3b47"/><circle cx="32" cy="32" r="25" fill="${base}"/>`;
    f.forEach((c,i)=>{const ang=i*6.283/f.length-1.57;o+=scatter(32+12*Math.cos(ang),32+12*Math.sin(ang),6,[c],5,3.4,i)});
    return o+scatter(32,32,22,['#f3e3b5','#333'],16,.9,3)},
  taco(a){const f=col(a||'#d9a441,#6db33f,#e04a32');return f.map((c,i)=>`<path d="M${12+i*3} 40c2-14 10-${20-i*2} 20-${20-i*2}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')+`<path d="M6 46c0-18 12-30 26-30s26 12 26 30z" fill="#f2c14e" opacity=".0"/><path d="M8 48A24 24 0 0 1 56 48" fill="none" stroke="#f2c14e" stroke-width="7"/>`},
  combo(a,b,c){const main=(K[a]||K.burger)(b,c);return `<g transform="translate(30 -2) scale(.56)">${K.drink('#c8102e')}</g><g transform="translate(-4 0) scale(.52)">${K.fries(c&&c[0]==='#'?c:'#d7261e')}</g><g transform="translate(9 17) scale(.74)">${main}</g>`},
  generic(a){return `<circle cx="32" cy="32" r="24" fill="${a||'#e9e4dc'}"/><path d="M22 18v14a4 4 0 0 0 8 0V18M26 18v28M40 18c-4 2-6 8-6 12v4h6v12" stroke="#7a6f68" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
};
function art(spec){const [k,a,b,c]=String(spec||'generic').split(':');return svg((K[k]||K.generic)(a,b,c))}

/* ---------------- categorie ---------------- */
const CATS={
pizza:{t:'Stasera Pizza?',e:'🍕',short:'pizza',unit:'pizze',place:'Pizzeria',at:'in pizzeria',q:'pizzeria',gt:'pizza_restaurant',def:'Pizza di stasera',note:'Note (ben cotta, senza origano…)',sub:'Margherita, diavola, quattro formaggi…',fall:'pizza',
menu:`#Le classiche
Margherita|pizza:#d8452b:#2f8f46|Pomodoro, mozzarella, basilico|6
Marinara|pizza:#cf3d25:#f5f0e1,#6b8e23|Pomodoro, aglio, origano, olio extravergine|5
Diavola|pizza:#d8452b:#a3261b,#a3261b|Pomodoro, mozzarella, salame piccante|7
Capricciosa|pizza:#d8452b:#f3a3a3,#8d6e63,#1b1b1b,#7cb342|Pomodoro, mozzarella, prosciutto cotto, funghi, carciofini, olive|8
Prosciutto e funghi|pizza:#d8452b:#f3a3a3,#8d6e63|Pomodoro, mozzarella, prosciutto cotto, funghi|7.5
Quattro formaggi|pizza:#fbe9b7:#f7d774,#cfd8a8,#fff3d6|Mozzarella, gorgonzola, fontina, parmigiano|8
Napoli|pizza:#d8452b:#6d4c41,#33691e|Pomodoro, mozzarella, acciughe, capperi, origano|7
Tonno e cipolla|pizza:#d8452b:#d7b8a0,#b39ddb|Pomodoro, mozzarella, tonno, cipolla rossa|7.5
Vegetariana|pizza:#d8452b:#7cb342,#ffb300,#8e44ad,#e57c3a|Pomodoro, mozzarella, verdure grigliate|7.5
Wurstel e patatine|pizza:#d8452b:#e57373,#f2c14e|Pomodoro, mozzarella, würstel, patatine fritte|7.5
Bufala|pizza:#d8452b:#ffffff,#2f8f46|Pomodoro, mozzarella di bufala, basilico|9
Calzone|calzone|Ripieno di ricotta, prosciutto cotto, mozzarella e pomodoro|8`},
sushi:{t:'Stasera Sushi?',e:'🍣',short:'sushi',unit:'porzioni',place:'Ristorante',at:'al ristorante',q:'sushi',gt:'sushi_restaurant',def:'Sushi di stasera',note:'Note (senza wasabi, salsa a parte…)',sub:'Nigiri, uramaki, sashimi, gyoza…',fall:'uramaki',
menu:`#Nigiri (2 pezzi)
Nigiri salmone|nigiri:#f4774f:#ffd2c2|Riso per sushi, salmone crudo|4
Nigiri tonno|nigiri:#c3283f:#e46a7c|Riso per sushi, tonno crudo|5
Nigiri branzino|nigiri:#efe9e1:#cfc6ba|Riso per sushi, branzino crudo|4
Nigiri gambero|nigiri:#f49b6c:#ffffff|Riso per sushi, gambero cotto|4
Nigiri anguilla|nigiri:#6e3b1f:#a7643a:n|Riso per sushi, anguilla grigliata, salsa kabayaki, striscia di alga nori|5.5
Nigiri salmone scottato|nigiri:#e8683f:#7a3a1a|Riso per sushi, salmone scottato alla fiamma, salsa teriyaki, maionese|5
#Sashimi
Sashimi salmone (5 pezzi)|sashimi:#f4774f|Fette di salmone crudo|8
Sashimi tonno (5 pezzi)|sashimi:#c3283f:#f6a5b0|Fette di tonno crudo|10
Sashimi misto (9 pezzi)|sashimi:#f4774f,#c3283f,#efe9e1|Fette di salmone, tonno e branzino crudi|14
#Hosomaki (6 pezzi)
Hosomaki salmone|maki:#f4774f|Alga nori, riso per sushi, salmone|5
Hosomaki tonno|maki:#c3283f|Alga nori, riso per sushi, tonno|6
Hosomaki cetriolo|maki:#7cb342,#c5e1a5|Alga nori, riso per sushi, cetriolo|4
Hosomaki avocado|maki:#9ccc65,#558b2f|Alga nori, riso per sushi, avocado|4.5
#Uramaki (8 pezzi)
California roll|uramaki:#f6a68b,#9ccc65,#c5e1a5|Riso per sushi, alga nori, surimi (polpa di granchio), avocado, cetriolo, maionese, sesamo|9
Philadelphia roll|uramaki:#f4774f,#ffffff|Riso per sushi, alga nori, salmone, formaggio spalmabile, sesamo|9
Spicy tuna roll|uramaki:#c3283f,#e65100|Riso per sushi, alga nori, tonno, maionese piccante, erba cipollina, sesamo|10
Ebiten roll|uramaki:#e7ae47,#9ccc65:#6e3b1f|Riso per sushi, alga nori, gambero in tempura, avocado, maionese, salsa teriyaki|10
Dragon roll|uramaki:#e7ae47,#c5e1a5:#9ccc65,#6e3b1f|Riso per sushi, alga nori, gambero in tempura, cetriolo, avocado a fette sopra, salsa unagi|12
Rainbow roll|uramaki:#f6a68b,#9ccc65:#f4774f,#c3283f|Riso per sushi, alga nori, surimi, avocado, cetriolo; sopra salmone, tonno, branzino e avocado|12
Salmon avocado roll|uramaki:#f4774f,#9ccc65|Riso per sushi, alga nori, salmone, avocado, sesamo|9
Crunchy salmon roll|uramaki:#f4774f,#9ccc65:#e7ae47,#6e3b1f|Riso per sushi, alga nori, salmone, avocado, tempura croccante, salsa teriyaki|10
Veggie roll|uramaki:#9ccc65,#ff8a3d,#c5e1a5|Riso per sushi, alga nori, avocado, cetriolo, carota, insalata, sesamo|8
#Temaki (1 pezzo)
Temaki salmone|temaki:#f4774f,#9ccc65|Cono di alga nori con riso per sushi, salmone, avocado|5
Temaki tonno piccante|temaki:#c3283f,#e65100|Cono di alga nori con riso per sushi, tonno, salsa piccante, cetriolo|6
Temaki gambero in tempura|temaki:#e7ae47,#9ccc65|Cono di alga nori con riso per sushi, gambero in tempura, avocado, maionese|6
#Gunkan (2 pezzi)
Gunkan salmone|gunkan:#f4774f|Riso avvolto in alga nori, tartare di salmone|5
Gunkan ikura|gunkan:#ff6d1f:r|Riso avvolto in alga nori, uova di salmone|7
Gunkan tobiko|gunkan:#ff9800:r|Riso avvolto in alga nori, uova di pesce volante|6
#Piatti e contorni
Futomaki (5 pezzi)|futomaki|Grande rotolo di alga nori e riso con salmone, tonno, avocado, frittata giapponese, cetriolo|9
Chirashi salmone|bowl:#f4774f,#9ccc65,#f4774f|Ciotola di riso per sushi con salmone a fette, avocado, sesamo|13
Tartare di salmone|tartare:#f4774f|Salmone crudo battuto al coltello, avocado, erba cipollina, salsa ponzu|10
Gyoza (5 pezzi)|gyoza|Ravioli di pasta di grano ripieni di maiale e verdure, piastrati, con salsa di soia|6
Ebi tempura (4 pezzi)|tempura|Gamberi in pastella tempura fritti, salsa tentsuyu|8
Tempura di verdure|tempura:veg|Verdure miste in pastella tempura fritte|6
Zuppa di miso|soup|Brodo dashi, pasta di miso, tofu, alga wakame, cipollotto|3.5
Edamame|edamame|Baccelli di soia verde cotti al vapore con sale|4
Insalata di alghe wakame|salad:#3d7a2a:#4c8c2b,#2f6b22,#e8d49c|Alga wakame marinata, sesamo, aceto di riso|4.5
Yaki soba|noodles|Spaghetti di grano saltati con verdure, pollo o maiale e salsa yakisoba|8
Riso saltato|noodles:#f6ecd2:rice|Riso saltato con uovo, verdure e salsa di soia|6
Mochi (3 pezzi)|mochi|Dolcetti di pasta di riso glutinoso ripieni di gelato|5`},
piadina:{t:'Stasera Piadina?',e:'🫓',short:'piadina',unit:'prodotti',place:'Piadineria',at:'in piadineria',q:'piadineria',gt:'',def:'Piadina di stasera',note:'Note (piadina o rotolo, senza salse…)',sub:'Crudo e squacquerone, rotoli, crescioni…',fall:'piadina',
brands:{
'La Piadineria':`#Le combo e i menù
La Combo Salata - Il Patapollo|combo:rotolo:#d9a441,#f2c14e:#0f766e|Combo con Il Patapollo (composizione secondo il locale)|
La Combo Salata - La Leggenda|combo:piadina:#e8a0a8,#fff6dc,#6db33f:#0f766e|Combo con La Leggenda (composizione secondo il locale)|
La Combo Dolce - Il Patapollo|combo:rotolo:#d9a441,#f2c14e:#0f766e|Combo con Il Patapollo e un dolce (composizione secondo il locale)|
La Combo Dolce - La Leggenda|combo:piadina:#e8a0a8,#fff6dc,#6db33f:#0f766e|Combo con La Leggenda e un dolce (composizione secondo il locale)|
La Combo Famiglia x2|combo:piadina:#f3a3a3,#fff6dc:#0f766e|Combo per due persone (composizione secondo il locale)|
La Combo Famiglia x3|combo:piadina:#f3a3a3,#fff6dc:#0f766e|Combo per tre persone (composizione secondo il locale)|
Enjoy Menu Salato|combo:piadina:#f3a3a3,#fff6dc:#0f766e|Menù per bambini: piadina baby salata, bibita e gioco|
Enjoy Menu Salato con Patatine Fritte|combo:piadina:#f3a3a3,#fff6dc:#0f766e|Menù per bambini: piadina baby salata, patatine baby, bibita e gioco|
Enjoy Menu Dolce|combo:piadina:#5d3a1a:d|Menù per bambini: piadina baby dolce, bibita e gioco|
Enjoy Menu Salato Grande|combo:piadina:#f3a3a3,#fff6dc:#0f766e|Piadina salata, bibita e gioco|
Enjoy Menu Salato Grande con Patatine Fritte|combo:piadina:#f3a3a3,#fff6dc:#0f766e|Piadina salata, patatine baby, bibita e gioco|
Menu Coccole x4|cake:#8d6e63|Quattro dolcetti Coccole (composizione secondo il locale)|
Enjoy Menu Dolce Grande|combo:piadina:#5d3a1a:d|Piadina dolce, bibita e gioco|
#Le classiche
La Leggerezza|piadina:#e8a0a8,#fff6dc,#6db33f|Disponibile come piadina o rotolo: indicalo nelle note|
La Provenzale|piadina:#f3a3a3,#fff6dc,#e04a32|Disponibile come piadina o rotolo|
La Belpaese|piadina:#e8a0a8,#f7d774|Disponibile come piadina o rotolo|
L'Emilia|piadina:#c0392b,#fff6dc|Disponibile come piadina o rotolo|
La Leggenda|piadina:#e8a0a8,#fff6dc,#6db33f|Disponibile come piadina o rotolo|
La Schietta|piadina:#fff6dc,#6db33f,#c0392b|Provola affumicata, lattuga, salame. Disponibile come piadina o rotolo|
Crea la tua Piadina|piadina:#f3a3a3,#fff6dc,#6db33f|Piadina o rotolo con ingredienti a scelta|
#Le gustose
La Grintosa|piadina:#f3a3a3,#f7d774,#7cb342,#b5442f|Prosciutto cotto, maionese, rucola, Parmigiano Reggiano, cipolla rossa caramellata, bacon. Disponibile come piadina o rotolo|
La Golosa|piadina:#e8a0a8,#fff6dc,#f49b6c,#6db33f|Mozzarella, prosciutto crudo, salsa cocktail, lattuga, mazzancolle. Disponibile come piadina o rotolo|
La Radiosa|piadina:#f3a3a3,#f7d774,#6db33f,#8e3b46|Prosciutto cotto, provola affumicata, rucola, crema di caponata. Disponibile come piadina o rotolo (edizione limitata)|
La Straordinaria|piadina:#ffffff,#e8a0a8,#7cb342,#e04a32|Mozzarella di bufala, prosciutto crudo, zucchine grigliate, pomodoro, rucola. Disponibile come piadina o rotolo|
La San Francisco|piadina:#f4774f,#6db33f,#9ccc65,#ffffff|Salmone, lattuga, crema di avocado, formaggio cremoso. Disponibile come piadina o rotolo|
L'Allegra|piadina:#f3a3a3,#6db33f,#fff6dc,#b5442f|Prosciutto cotto, rucola, brie, cipolla rossa caramellata. Disponibile come piadina o rotolo|
La Regina Polpetta con Polpette di Carne|rotolo:#8d6e63,#f7d774,#e5c98f|Rotolo con salsa boscaiola, polpette di carne, Asiago, crema di patate arrosto (edizione limitata)|
La Regina Polpetta con Polpette di Zucca|rotolo:#e65100,#f7d774,#e5c98f|Rotolo con salsa boscaiola, polpette di zucca, Asiago, crema di patate arrosto (edizione limitata)|
La Montagna|piadina:#8d6e63,#f7d774|Disponibile come piadina o rotolo|
La Gentile|piadina:#f3a3a3,#fff6dc|Disponibile come piadina o rotolo|
La Rustica|piadina:#a1662f,#fff6dc,#7cb342|Disponibile come piadina o rotolo|
#Le smart
La Semplice|piadina:#f3a3a3,#fff6dc|Disponibile come piadina o rotolo|
L'Appetitosa|piadina:#c0392b,#f7d774|Disponibile come piadina o rotolo|
La Mediterranea|piadina:#e04a32,#fff6dc,#6db33f|Disponibile come piadina o rotolo|
La Piccante|piadina:#a3261b,#e65100|Disponibile come piadina o rotolo|
La Sobrietà|piadina:#e8a0a8,#6db33f|Disponibile come piadina o rotolo|
La Piacevole|piadina:#f3a3a3,#f7d774,#6db33f|Disponibile come piadina o rotolo|
#Il Pollorollo
Il Parmipollo|rotolo:#d9a441,#f7d774,#6db33f|Rotolo con pollo|
Il Papripollo|rotolo:#d9a441,#e65100,#6db33f|Rotolo con pollo|
Il Patapollo|rotolo:#d9a441,#f2c14e|Rotolo con pollo|
L'Avopollo|rotolo:#d9a441,#9ccc65,#e04a32|Rotolo con filetto di pollo, crema di avocado, maionese, lattuga, pomodoro|
#Le vegetariane
La Supergreen|rotolo:#6db33f,#9ccc65,#fff6dc|Rotolo vegetariano|
La Cecilia|piadina:#7cb342,#6db33f,#6d4c41,#e5c98f|Zucchine grigliate, lattuga, melanzane condite, olio e limone, hummus. Disponibile come piadina o rotolo|
#Le insalatone
La Pollo - Insalatona|salad:#6db33f:#d9a441,#e04a32,#9ccc65|Insalatona con pollo|
La Tonno - Insalatona|salad:#6db33f:#d7b8a0,#e04a32,#fdd835|Insalatona con tonno|
La Green - Insalatona|salad:#6db33f:#9ccc65,#e04a32,#fff6dc|Insalatona vegetariana|
La Bufala - Insalatona|salad:#6db33f:#ffffff,#6d4c41,#e04a32|Insalata, mozzarella di bufala, melanzane condite, olive, pomodoro datterino|
Crea la tua Insalatona|salad:#6db33f:#9ccc65,#e04a32,#f7d774|Insalatona con ingredienti a scelta|
#Dolci, fritti e bibite
Piadina grande con Nutella|piadina:#5d3a1a:d|Piadina con crema alle nocciole|
Piadina baby con Nutella|piadina:#5d3a1a:d|Piadina piccola con crema alle nocciole|
Piadina Dolce Torta di Mele|piadina:#e5c98f:d|Composta di mele, crumble di biscotto, cannella|
Piadina Dolce Dubai Style|piadina:#93c47d:d|Crema di pistacchio, pasta kataifi, Nutella|
Piadina Dolce Cheesecake ai Mirtilli|piadina:#5e35b1:d|Composta di mirtilli, crumble di biscotto, ricotta|
Coccola Dubai Style|cake:#93c47d|Tortina monoporzione|
Coccola Tiramisù|cake:#8d6e63|Tortina monoporzione|
Coccola Delizia al Limone|cake:#fdd835|Tortina monoporzione|
Coccola Cacao e Lampone|cake:#c2185b|Tortina monoporzione|
Dessert 3 Cioccolati|cake:#3e2723|Dolce al cucchiaio|
Mascarpone ai Frutti di Bosco|cake:#8e44ad|Dolce al cucchiaio|
Tiramisù|cake:#8d6e63|Dolce al cucchiaio|
Patatine fritte|fries:#0f766e|Patatine fritte|
Acqua|bottle||
Coca-Cola|drink:#c8102e||
Coca-Cola Zero|drink:#1b1b1b||
Fanta|drink:#f57c00||
Sprite|drink:#2e9e4f||
Estathè Limone|drink:#e0c33a||
Estathè Pesca|drink:#f0a35a||
FuzeTea Pesca e Rosa|drink:#f0a35a||
FuzeTea Limone e Lemongrass|drink:#e0c33a||
Aranciata|bottle:#f57c00||
Aranciata Amara|bottle:#ef6c00||
Aranciata Rossa|bottle:#c62828||
Limonata|bottle:#fdd835||
Chinotto|bottle:#3e2723||
Gazzosa|bottle:#d6eef8||
Red Bull|can:#1a4fa0:#c0c0c0||
Birra Ichnusa Non Filtrata|bottle:#e2b33c||
Birra S. Gabriel Rossa|bottle:#b5442f||
Birra Menabrea|bottle:#e2b33c||
Bibita in lattina|can:#c8102e||`,
'Altro':`#Menu
Menu piadina|combo:piadina:#e8a0a8,#fff6dc,#6db33f:#0f766e|Piadina a scelta con patatine e bibita|
Menu rotolo|combo:rotolo:#f3a3a3,#f7d774:#0f766e|Rotolo a scelta con patatine e bibita|
Menu bambini|combo:piadina:#f3a3a3,#fff6dc:#0f766e|Piadina piccola, patatine e bibita|
#Piadine classiche
Crudo, squacquerone e rucola|piadina:#e8a0a8,#fffdf5,#6db33f|Prosciutto crudo, squacquerone, rucola|
Cotto e mozzarella|piadina:#f3a3a3,#fff6dc|Prosciutto cotto, mozzarella|
Cotto e fontina|piadina:#f3a3a3,#f7d774|Prosciutto cotto, fontina|
Crudo e mozzarella|piadina:#e8a0a8,#fff6dc|Prosciutto crudo, mozzarella|
Crudo, pomodoro e mozzarella|piadina:#e8a0a8,#e04a32,#fff6dc|Prosciutto crudo, pomodoro, mozzarella|
Salsiccia e cipolla|piadina:#8d5a3a,#b39ddb|Salsiccia, cipolla stufata|
Salsiccia e friarielli|piadina:#8d5a3a,#33691e|Salsiccia, friarielli|
Porchetta e patate|piadina:#c98a6a,#f2c14e|Porchetta, patate al forno|
Mortadella e stracchino|piadina:#f4b6c2,#fffdf5|Mortadella, stracchino|
Speck e brie|piadina:#a1452f,#fff6dc|Speck, brie|
Speck, gorgonzola e noci|piadina:#a1452f,#cfd8a8,#8d6e63|Speck, gorgonzola, noci|
Bresaola, rucola e grana|piadina:#8e1d2c,#6db33f,#f7d774|Bresaola, rucola, scaglie di grana|
Salame e formaggio|piadina:#a3261b,#f7d774|Salame, formaggio|
Tonno, pomodoro e insalata|piadina:#d7b8a0,#e04a32,#6db33f|Tonno, pomodoro, insalata, maionese|
Pollo, insalata e maionese|piadina:#d9a441,#6db33f,#fff6dc|Petto di pollo, insalata, maionese|
Würstel e patatine|piadina:#e57373,#f2c14e|Würstel, patatine fritte, ketchup|
Caprese|piadina:#fff6dc,#e04a32,#2f8f46|Mozzarella, pomodoro, basilico|
Vegetariana|piadina:#7cb342,#ffb300,#8e44ad,#fff6dc|Verdure grigliate, mozzarella|
Squacquerone e rucola|piadina:#fffdf5,#6db33f|Squacquerone, rucola|
#Rotoli e crescioni
Rotolo cotto e formaggio|rotolo:#f3a3a3,#f7d774|Piadina arrotolata con prosciutto cotto e formaggio|
Rotolo crudo e squacquerone|rotolo:#e8a0a8,#fffdf5,#6db33f|Piadina arrotolata con crudo, squacquerone, rucola|
Crescione pomodoro e mozzarella|crescione:#e04a32,#fff6dc|Piadina chiusa e cotta con pomodoro e mozzarella|
Crescione patate e salsiccia|crescione:#f2c14e,#8d5a3a|Piadina chiusa con patate e salsiccia|
Crescione alle erbe|crescione:#33691e,#6db33f|Piadina chiusa con erbe di campo|
Crescione zucca e salsiccia|crescione:#f57c00,#8d5a3a|Piadina chiusa con zucca e salsiccia|
#Dolci
Piadina alla Nutella|piadina:#5d3a1a:d|Piadina con crema alle nocciole|
Piadina Nutella e banana|piadina:#5d3a1a,#fff176:d|Piadina con crema alle nocciole e banana|
Piadina con marmellata|piadina:#c2185b:d|Piadina con confettura|
#Fritti e bibite
Patatine fritte|fries:#0f766e|Patatine fritte|
Olive all'ascolana|bites:#a7792f|Olive ripiene di carne, impanate e fritte|
Acqua naturale|bottle||
Acqua frizzante|bottle:#a9d6ef||
Bibita in lattina|can:#c8102e||
Birra|can:#e2b33c:#ffffff||`
}},
hamburger:{t:'Stasera Hamburger?',e:'🍔',short:'hamburger',unit:'prodotti',place:'Locale',at:'al locale',q:'hamburger',gt:'hamburger_restaurant',def:'Hamburger di stasera',note:'Note (senza cipolla, menu grande…)',sub:'Panini, patatine, nuggets, salse…',fall:'burger',
brands:{
"McDonald's":`#Menu
McMenu Big Mac|combo:burger:lpcmlp|Big Mac con patatine medie e bibita media|
McMenu Big Tasty|combo:burger:ltcp|Big Tasty con patatine medie e bibita media|
McMenu Double Big Tasty|combo:burger:ltcpcp|Double Big Tasty con patatine medie e bibita media|
McMenu Big Tasty Bacon|combo:burger:bltcp|Big Tasty Bacon con patatine medie e bibita media|
McMenu Crispy McBacon|combo:burger:bcpbcp:x|Crispy McBacon con patatine medie e bibita media|
McMenu Gran Crispy McBacon|combo:burger:bcpbcp|Gran Crispy McBacon con patatine medie e bibita media|
McMenu McCrunchy Chicken|combo:burger:ltk|McCrunchy Chicken con patatine medie e bibita media|
McMenu Double Chicken BBQ|combo:burger:sckck|Double Chicken BBQ con patatine medie e bibita media|
McMenu Filet-O-Fish Deluxe|combo:burger:ltcf|Filet-O-Fish Deluxe con patatine medie e bibita media|
McMenu Crispy McWrap|combo:wrap:#d9a441,#6db33f,#e04a32|Crispy McWrap con patatine medie e bibita media|
McMenu 6 Chicken McNuggets|combo:nuggets:#da291c|6 Chicken McNuggets con patatine medie e bibita media|
Tasty Basket|combo:bucket:#da291c|Box da condividere (composizione secondo il locale)|
McMenu Double Cheeseburger|combo:burger:cpcp:x|Double Cheeseburger con patatine medie e bibita media|
McMenu McChicken|combo:burger:lk|McChicken con patatine medie e bibita media|
McMenu Filet-O-Fish|combo:burger:scf:x|Filet-O-Fish con patatine medie e bibita media|
McMenu 9 Chicken McNuggets|combo:nuggets:#da291c|9 Chicken McNuggets con patatine medie e bibita media|
McMenu 5 McCrunchy Chicken Strips|combo:strips:#da291c|5 McCrunchy Chicken Strips con patatine medie e bibita media|
McMenu 12 Chicken Wings per due|combo:wings|12 Chicken Wings con patatine e bibite per due persone (composizione secondo il locale)|
Happy Meal|combo:burger:cp:x|Menu per bambini: panino o nuggets, contorno, bibita e sorpresa|
McFamily Meal|combo:bucket:#da291c|Menu in compagnia per più persone (composizione secondo il locale)|
Menu Mamma, ho perso l'aereo|combo:burger:lpcmlp|Panino o 6 Chicken McNuggets a scelta, McShaker Fries Pizza, bibita e calze natalizie (edizione limitata di Natale)|
2 McMenu Large + 6 Chicken McNuggets|combo:burger:lpcmlp|Due McMenu Large e 6 Chicken McNuggets da condividere|
Menu Insalata pollo croccante e Parmigiano Reggiano|salad:#6db33f:#d9a441,#f7d774|Insalata con pollo croccante e Parmigiano Reggiano, con bibita|
Menu Insalata Mista|salad:#6db33f:#e04a32,#ff8a3d,#9ccc65|Insalata mista con bibita|
#Panini di manzo
Big Mac|burger:lpcmlp|Due hamburger di manzo, salsa Big Mac, lattuga, cheddar, cetriolini e cipolla, pane al sesamo con fetta centrale|
Big Tasty|burger:ltcp|Hamburger di manzo, salsa Big Tasty, formaggio, lattuga, pomodoro, cipolla|
Double Big Tasty|burger:ltcpcp||
Big Tasty Bacon|burger:bltcp|Hamburger di manzo, bacon, formaggio, salsa Big Tasty, lattuga, pomodoro, cipolla|
Double Big Tasty Bacon|burger:bltcpcp||
Big Tasty Tex Mex|burger:jltcp|Edizione limitata di Natale|
Double Big Tasty Tex Mex|burger:jltcpcp|Edizione limitata di Natale|
Gluten Free Burger|burger:ltp:x|Senza glutine|
McRoyal Deluxe|burger:ltcp||
1955|burger:ltbp||
Crispy McBacon|burger:bcpbcp:x|Due hamburger di manzo, bacon croccante, cheddar, salsa Crispy McBacon|
Gran Crispy McBacon|burger:bcpbcp|Versione più grande del Crispy McBacon|
Double Cheeseburger|burger:cpcp:x|Due hamburger di manzo, due fette di cheddar, cetriolini, cipolla, ketchup, senape|
Cheeseburger|burger:cp:x|Hamburger di manzo, cheddar, cetriolini, cipolla, ketchup, senape|
Hamburger|burger:op:x|Hamburger di manzo, cetriolini, cipolla, ketchup, senape|
#Pollo e pesce
CBO|burger:okb||
McChicken|burger:lk|Pollo impanato, lattuga, salsa|
Chickenburger|burger:sk:x|Pollo impanato, salsa|
Filet-O-Fish|burger:scf:x|Filetto di pesce impanato, formaggio, salsa tartara|
Filet-O-Fish Deluxe|burger:ltcf||
McCrunchy Chicken|burger:ltk||
McCrunchy Chicken Bacon|burger:bltk||
McCrunchy Chicken Bacon Cajun Ranch|burger:sbtlk|Filetto di pollo croccante, bacon, lattuga iceberg, pomodoro, salsa Cajun Ranch|
Double Chicken BBQ|burger:sckck|Due filetti di pollo, formaggio, salsa barbecue|
McWrap pollo croccante e Parmigiano Reggiano|wrap:#d9a441,#6db33f,#f7d774|Pollo croccante e Parmigiano Reggiano|
Crispy McWrap|wrap:#d9a441,#6db33f,#e04a32||
McToast|toast:#f4c430|Prosciutto cotto e formaggio|
Mac&Cheese Bites|bites:#f0b54a|Edizione limitata di Natale|
Chicken McNuggets 6 pezzi|nuggets:#da291c|Bocconcini di pollo impanati|
Chicken McNuggets 9 pezzi|nuggets:#da291c|Bocconcini di pollo impanati|
Chicken McNuggets 20 pezzi|nuggets:#da291c|Bocconcini di pollo impanati|
McCrunchy Chicken Strips|strips:#da291c|Filetti di pollo croccanti|
Snacking box con 3 McCrunchy Chicken Strips|strips:#da291c||
Chicken Wings|wings||
#Patatine
Patatine piccole|fries:#da291c||
Patatine medie|fries:#da291c||
Patatine grandi|fries:#da291c||
Le Ricche Fries Cheddar|fries:#da291c:#f4c430|Patatine con salsa al cheddar|
Le Ricche Fries Cheese&Bacon|fries:#da291c:#f4c430,#b5442f|Patatine con salsa al formaggio e bacon|
McShaker Fries Pizza|fries:#da291c:#e04a32|Patatine con condimento al pomodoro, erbe e formaggio (edizione limitata)|
McShaker Fries Spicy|fries:#da291c:#c62828|Patatine con condimento piccante|
Crocchette con spinaci e Parmigiano Reggiano|bites:#5f9e3e|Crocchette con spinaci e Parmigiano Reggiano|
Snack di Parmigiano Reggiano|bites:#f7d774||
Carotine Baby|sticks||
#Insalate
Insalata pollo croccante e Parmigiano Reggiano|salad:#6db33f:#d9a441,#f7d774|Insalata con pollo croccante e Parmigiano Reggiano|
Insalata Mista|salad:#6db33f:#e04a32,#ff8a3d,#9ccc65||
Insalata Verde con Pomodori|salad:#6db33f:#e04a32|Insalata verde e pomodori|
#Dolci
McFlurry Oreo|sundae:#2b2b2b||
McFlurry Snickers|sundae:#8d5a2b||
McFlurry Smarties|sundae:#e53950||
McFlurry Baci Perugina|sundae:#5d3a1a||
McFlurry Triple Treat|sundae:#2b2b2b|Gelato alla vaniglia con pezzi di Oreo e Smarties (edizione limitata)|
McFlurry gusto Dubai Chocolate Style|sundae:#93c47d||
Sundae caramello|sundae:#c98a3e||
Sundae cioccolato|sundae:#5d3a1a||
Cono gelato|cone||
Milkshake|shake||
Muffin|muffin||
Donut|donut||
Macaron cioccolato|mochi:#6d4c41,#6d4c41,#6d4c41||
Tiramisù|cake:#8d6e63||
Cheesecake con Fragole|cake:#e53950||
Pancake|pancake||
Cinnamon Roll|donut||
Festive Cupcake Yogurt|muffin|Edizione limitata di Natale|
Festive Cupcake Red Velvet|muffin|Edizione limitata di Natale|
Torta Cioccolato Multistrato|cake:#3e2723||
McPops alla crema|bites:#f6e7c1||
McPops al caramello|bites:#c98a3e||
Mini Donut|donut||
#Bibite
Coca-Cola|drink:#c8102e||
Coca-Cola Zero|drink:#1b1b1b||
Fanta|drink:#f57c00||
Sprite|drink:#2e9e4f||
Tè freddo|drink:#e0a33a||
Acqua|bottle||
Succo di frutta|drink:#ffb300||
Spremuta d'arancia|drink:#ff9800||
McFizz Green Apple|drink:#7cb342||
McFizz Festive Spice|drink:#c2185b|Edizione limitata di Natale|
McFizz Sakura|drink:#f8bbd0|Bibita frizzante ai fiori di ciliegio|
Iced Coconut Matcha Latte|drink:#9ccc65||
Birra Peroni|can:#1a4fa0:#ffffff||`,
'Burger King':`#Menu
Menu Whopper|combo:burger:otlp|Whopper con patatine e bibita|
Menu Double Whopper|combo:burger:otlpp|Double Whopper con patatine e bibita|
Menu Triple Whopper|combo:burger:otlppp|Triple Whopper con patatine e bibita|
Menu Bacon King|combo:burger:bcpbcp|Bacon King con patatine e bibita|
Menu Bacon King 3.0|combo:burger:bcpbcp|Bacon King 3.0 con patatine e bibita|
Menu Bacon King 3.0 Spicy|combo:burger:bcpcpcp|Bacon King 3.0 Spicy con patatine e bibita|
Menu Bacon King Compact|combo:burger:bcp|Bacon King Compact con patatine e bibita|
Menu Big King|combo:burger:lcpmp|Big King con patatine e bibita|
Menu Big King XXL|combo:burger:lcpmcp|Big King XXL con patatine e bibita|
Christmas King - menu|combo:burger:obcp|Christmas King con patatine e bibita (edizione limitata di Natale)|
Chicken Christmas King - menu|combo:burger:obck|Chicken Christmas King con patatine e bibita (edizione limitata di Natale)|
Menu Asian Fusion King|combo:burger:sop|Asian Fusion King con patatine e bibita|
Menu Asian Fusion King Chicken|combo:burger:sok|Asian Fusion King Chicken con patatine e bibita|
Menu Spicy King|combo:burger:scp|Spicy King con patatine e bibita|
Menu Spicy King Chicken|combo:burger:sck|Spicy King Chicken con patatine e bibita|
Menu The Parmigiano Reggiano Burger|combo:burger:cp|The Parmigiano Reggiano Burger con patatine e bibita|
Cheese King - Menu|combo:burger:obcp|Cheese King con patatine e bibita|
Menu Bronx Steakhouse|combo:burger:obcp|Bronx Steakhouse con patatine e bibita|
Menu Crazy Cheese BBQ|combo:burger:ccp|Crazy Cheese BBQ con patatine e bibita|
Menu Crazy Cheese BBQ Chicken|combo:burger:cck|Crazy Cheese BBQ Chicken con patatine e bibita|
Menu Double Cheese King|combo:burger:cpcp:x|Double Cheese King con patatine e bibita|
Menu Chicken Royale|combo:burger:lk|Chicken Royale con patatine e bibita|
Menu Chicken Royale Bacon Cheese|combo:burger:bck|Chicken Royale Bacon Cheese con patatine e bibita|
Menu Double Chicken Royale Bacon Cheese|combo:burger:bckbck|Double Chicken Royale Bacon Cheese con patatine e bibita|
Menu Chicken Bacon King|combo:burger:bckk|Chicken Bacon King con patatine e bibita|
Menu Crispy Chicken|combo:burger:ltk|Crispy Chicken con patatine e bibita|
Menu Chicken Krispper|combo:burger:ltk|Chicken Krispper con patatine e bibita|
Menu Double Chicken Krispper|combo:burger:ltkk|Double Chicken Krispper con patatine e bibita|
Menu Double Chicken Crazy Cheese BBQ|combo:burger:sckck|Double Chicken Crazy Cheese BBQ con patatine e bibita|
Menu Wrap di Pollo Croccante|combo:wrap:#d9a441,#6db33f|Wrap di Pollo Croccante con patatine e bibita|
Menu Spicy Wrap|combo:wrap:#d9a441,#f4c430,#e04a32|Spicy Wrap con patatine e bibita|
Menu Krispper Tenders x4|combo:strips:#d62300|4 Krispper Tenders con patatine e bibita|
Menu Whopper Plant Based|combo:burger:otlv|Whopper Plant Based con patatine e bibita|
Menu Bacon King Plant Based|combo:burger:bcvbcv|Bacon King Plant Based con patatine e bibita|
Menu Bacon King 3.0 Plant Based|combo:burger:bcvbcv|Bacon King 3.0 Plant Based con patatine e bibita|
Menu Bronx Steakhouse Plant Based|combo:burger:obcv|Bronx Steakhouse Plant Based con patatine e bibita|
Menu Crazy Cheese BBQ Plant Based|combo:burger:ccv|Crazy Cheese BBQ Plant Based con patatine e bibita|
Menu Spicy King Plant Based|combo:burger:scv|Spicy King Plant Based con patatine e bibita|
Menu Asian Fusion King Plant Based|combo:burger:sov|Asian Fusion King Plant Based con patatine e bibita|
Menu Nugget Burger|combo:burger:sk:x|Nugget Burger con patatine e bibita|
Burger Together (2 menu medi)|combo:burger:otlp|Due menu medi da condividere (composizione secondo il locale)|
King Junior|combo:burger:cp:x|Menu per bambini (composizione secondo il locale)|
Snackbox|combo:nuggets:#d62300|Box di snack misti (composizione secondo il locale)|
#Burger di manzo
Whopper|burger:otlp|Hamburger di manzo alla griglia, pomodoro, lattuga, cipolla, cetriolini, maionese, ketchup, pane al sesamo|
Double Whopper|burger:otlpp|Due hamburger di manzo alla griglia, pomodoro, lattuga, cipolla, cetriolini, maionese, ketchup|
Triple Whopper|burger:otlppp||
Whopper Jr|burger:tlp||
Bacon King|burger:bcpbcp|Due hamburger di manzo alla griglia, bacon croccante, cheddar, ketchup e maionese|
Bacon King 3.0|burger:bcpbcp||
Bacon King 3.0 Smokey|burger:bcpbcp||
Bacon King 3.0 Spicy|burger:bcpcpcp|Tre hamburger di manzo alla griglia, tre fette di cheddar, bacon|
Bacon King Compact|burger:bcp||
Christmas King|burger:obcp|Manzo alla griglia, formaggio fuso, bacon, cipolle croccanti, senape al miele (edizione limitata di Natale)|
Asian Fusion King|burger:sop|Manzo alla griglia, coleslaw di cavolo rosso, cipolle croccanti, salsa teriyaki|
Spicy King Beef|burger:scp|Manzo alla griglia, cheddar fuso, salsa algerina piccante|
The Parmigiano Reggiano Burger|burger:cp|Manzo alla griglia con petali di Parmigiano Reggiano|
Cheese King|burger:obcp|Hamburger di manzo, cheddar fuso, bacon croccante, cipolla|
Double Cheese King|burger:obcpcp|Due hamburger di manzo, cheddar fuso, bacon croccante, cipolla|
Big King|burger:lcpmp||
Big King XXL|burger:lcpmcp||
Bronx Steakhouse|burger:obcp||
Crazy Cheese BBQ|burger:ccp||
Er Cacio e Pepe Burger|burger:ccp||
Double Cheese Bacon|burger:bcpcp:x||
Double Cheeseburger|burger:cpcp:x||
Cheeseburger|burger:cp:x||
Hamburger|burger:op:x||
King Toast|toast:#f4c430||
Bacon King Toast|toast:#b5442f||
#Pollo
Crispy Chicken|burger:ltk||
Chicken Royale|burger:lk||
Chicken Royale Bacon Cheese|burger:bck||
Double Chicken Royale Bacon Cheese|burger:bckbck||
Chicken Bacon King|burger:bckk||
Chicken Krispper|burger:ltk||
Double Chicken Krispper|burger:ltkk||
Crunchicken|burger:lk||
Crazy Cheese BBQ Chicken|burger:cck||
Double Chicken Crazy Cheese BBQ|burger:sckck|Due cotolette di pollo croccanti, salsa al cheddar, salsa barbecue|
Chicken Christmas King|burger:obck|Pollo croccante, formaggio fuso, bacon, cipolle croccanti, senape al miele (edizione limitata di Natale)|
Asian Fusion King Chicken|burger:sok|Pollo croccante, coleslaw di cavolo rosso, cipolle croccanti, salsa teriyaki|
Spicy King Chicken|burger:sck|Pollo croccante, formaggio fuso, salsa piccante|
Nugget Burger|burger:sk:x||
Wrap di Pollo Croccante|wrap:#d9a441,#6db33f|Pollo croccante, salsa caesar, lattuga|
Spicy Wrap|wrap:#d9a441,#f4c430,#e04a32|Pollo croccante, cheddar fuso, pomodoro, lattuga, jalapeño|
Krispper Tenders x4|strips:#d62300|Filetti di pollo impanati croccanti|
King Nuggets|nuggets:#d62300||
Chicken Strips|strips:#d62300||
Chicken Wings|wings||
Plant Based Nuggets|nuggets:#2e7d32||
#Plant Based
Whopper Plant Based|burger:otlv|Versione vegetale del Whopper|
Bacon King Plant Based|burger:bcvbcv|Versione vegetale del Bacon King|
Bacon King 3.0 Plant Based|burger:bcvbcv|Versione vegetale del Bacon King 3.0|
Bronx Steakhouse Plant Based|burger:obcv|Versione vegetale del Bronx Steakhouse|
Crazy Cheese BBQ Plant Based|burger:ccv|Versione vegetale del Crazy Cheese BBQ|
Spicy King Plant Based|burger:jscv|Burger vegetale, formaggio, salsa algerina piccante, jalapeño|
Asian Fusion King Plant Based|burger:sov|Burger vegetale, coleslaw di cavolo rosso, cipolle croccanti, salsa teriyaki|
#Patatine e snack
Patatine|fries:#d62300||
Bacon King Fries|fries:#d62300:#f4c430,#b5442f||
Onion Cheese Fries|fries:#d62300:#f4c430,#efe6f5||
Bacon Mayo Fries|fries:#d62300:#fff6d8,#b5442f||
Chili Cheese Fries|fries:#d62300:#f4c430,#a3261b||
Onion Rings|rings||
Chili Cheese Bites|bites:#f0a830||
Fries Box|fries:#d62300|Secchiello di patatine formato XXL|
#Dolci
King Fusion Oreo|sundae:#2b2b2b||
King Fusion Nutella|sundae:#5d3a1a||
King Fusion Raspberry Cheesecake|sundae:#e53950||
Crown Caramel Soufflé|cake:#c98a3e||
Pancake alla nocciola|pancake||
Mini Churros|sticks|6 mini churros|
Mini Churros con cioccolato|sticks|6 mini churros con topping al cioccolato|
Mini Churros con pistacchio|sticks|6 mini churros con topping al pistacchio|
Mini Churros con Nutella e gelato|sticks|Mini churros con Nutella e gelato|
Burger con Nutella|burger:s:x|Panino dolce con Nutella|
Ben & Jerry's Cookie Dough|sundae:#c98a3e||
Ben & Jerry's Choco Fudge Brownie|sundae:#5d3a1a||
#Bibite
Coca-Cola|drink:#c8102e||
Coca-Cola Zero|drink:#1b1b1b||
Fanta|drink:#f57c00||
Sprite|drink:#2e9e4f||
Fuze Tea limone|drink:#e0c33a||
Fuze Tea pesca|drink:#f0a35a||
Acqua naturale|bottle||
Acqua frizzante|bottle:#a9d6ef||
Red Bull|can:#1a4fa0:#c0c0c0||
Birra|can:#e2b33c:#ffffff||`,
'KFC':`#Menu
Box Meal|combo:bucket:#a3080c|Menu con pollo, contorno e bibita (composizione secondo il locale)|
Box Meal Doom Burger|combo:burger:lsck|Doom Burger, 1 tender croccante, patatine grandi, maionese verde affumicata e bibita (edizione limitata fino al 5 gennaio 2027)|
Box Meal Double Doom Burger|combo:burger:lsckk|Double Doom Burger con contorni e bibita (edizione limitata fino al 5 gennaio 2027)|
Box Meal Colonel's Burger|combo:burger:lk|Colonel's Burger, 2 tender croccanti, salsa, patatine grandi e bibita|
Box Meal Kentucky Cheese and Bacon|combo:burger:bck|Kentucky Cheese and Bacon con contorni e bibita|
Box Meal Kentucky BBQ & Bacon|combo:burger:sbk|Kentucky BBQ & Bacon con contorni e bibita|
Box Meal Classic Original|combo:burger:lk:x|Classic Original con contorni e bibita|
Box Meal Classic Original Spicy|combo:burger:ltsk|Classic Original Spicy con contorni e bibita|
Box Meal Twister Cheese and Bacon|combo:wrap:#d9a441,#f4c430,#b5442f|Twister Cheese and Bacon con contorni e bibita|
Menu per Uno|combo:strips:#a3080c|Menu individuale (composizione secondo il locale)|
Menu per Due|combo:bucket:#a3080c|Menu da condividere in due (composizione secondo il locale)|
Bucket x2 Menu Large|combo:bucket:#a3080c|Bucket con due menu large (composizione secondo il locale)|
Junior Box Meal|combo:nuggets:#a3080c|Menu per bambini|
Menu Doom Burger|combo:burger:lsck|Doom Burger con contorno e bibita (edizione limitata fino al 5 gennaio 2027)|
Menu Double Doom Burger|combo:burger:lsckk|Double Doom Burger con contorno e bibita (edizione limitata fino al 5 gennaio 2027)|
Menu Doom Bucket 4 Tender Croccanti|combo:strips:#2b2b2b|Doom Bucket con contorno e bibita (edizione limitata fino al 5 gennaio 2027)|
Menu Doom Bucket 5 Alette Piccanti|combo:wings:#b5442f|Doom Bucket con contorno e bibita (edizione limitata fino al 5 gennaio 2027)|
Menu Colonel's Burger|combo:burger:lk|Colonel's Burger con contorno e bibita|
Menu Double Colonel's Burger|combo:burger:lkk|Double Colonel's Burger con contorno e bibita|
Menu Double Down|combo:burger:sbck|Double Down con contorno e bibita|
Menu Classic Original|combo:burger:lk:x|Classic Original con contorno e bibita|
Menu Classic Original Spicy|combo:burger:ltsk|Classic Original Spicy con contorno e bibita|
Menu Classic Veggie|combo:burger:lv:x|Classic Veggie con contorno e bibita|
Menu Double Crispy Fillet|combo:burger:lkk|Double Crispy Fillet con contorno e bibita|
Menu Double Crispy Fillet BBQ|combo:burger:lsckk|Double Crispy Fillet BBQ con contorno e bibita|
Menu 4 Tender Croccanti|combo:strips:#a3080c|4 Tender Croccanti con contorno e bibita|
Menu 4 Nuggets + 3 Tender Croccanti|combo:strips:#a3080c|4 nuggets e 3 tender con contorno e bibita|
Menu 2 Tender Croccanti + 3 Alette Piccanti|combo:strips:#a3080c|2 tender e 3 alette piccanti con contorno e bibita|
Menu 9 Nuggets + 1 Salsa|combo:nuggets:#a3080c|9 nuggets e una salsa con contorno e bibita|
Menu 10 Tender Croccanti|combo:bucket:#a3080c|10 tender da condividere in due (composizione secondo il locale)|
Menu 14 Alette Piccanti|combo:bucket:#a3080c|14 alette piccanti da condividere in due (composizione secondo il locale)|
Menu 20 Nuggets|combo:bucket:#a3080c|20 nuggets, 2 salse, 2 contorni e 2 bibite|
Menu 6 Pezzi di Pollo con l'osso|combo:bucket:#a3080c|6 pezzi di pollo da condividere in due (composizione secondo il locale)|
Menu 8 Nuggets + 6 Tender Croccanti|combo:bucket:#a3080c|8 nuggets e 6 tender da condividere in due (composizione secondo il locale)|
Menu 6 Alette Piccanti + 4 Tender Croccanti|combo:bucket:#a3080c|6 alette piccanti e 4 tender da condividere in due (composizione secondo il locale)|
Menu 4 Alette Piccanti + 2 Tender Croccanti + 2 Pezzi di Pollo con l'osso|combo:bucket:#a3080c|Bucket misto da condividere in due (composizione secondo il locale)|
Party Bucket Combo|combo:bucket:#a3080c|Un bucket croccante e uno piccante da condividere (composizione secondo il locale)|
All-in Combo|combo:bucket:#a3080c|Bucket misto da condividere (composizione secondo il locale)|
Crispy Combo|combo:bucket:#a3080c|Pollo croccante da condividere (composizione secondo il locale)|
Spicy Combo|combo:bucket:#a3080c|Pollo piccante da condividere (composizione secondo il locale)|
Party Box Chicken Version|combo:bucket:#a3080c|9 tender, 12 alette piccanti e 5 salse|
Party Box Burger Version|combo:bucket:#a3080c|3 burger Crispy Fillet, 3 patatine medie e 5 salse|
Party Box Tender Version|combo:bucket:#a3080c|9 tender, 3 patatine medie e 5 salse|
Party Box Complete Version|combo:bucket:#a3080c|3 burger Crispy Fillet, patatine medie, 6 cheese bites, 6 nuggets e 5 salse|
Beer Combo per 1 persona|combo:nuggets:#a3080c|6 nuggets, 4 alette piccanti, un contorno e una birra|
Beer Combo per 2 persone|combo:bucket:#a3080c|6 alette piccanti, 4 tender, 2 Crispy Fillet, 2 patatine e 2 birre|
Menu Kentucky Cheese and Bacon|combo:burger:bck|Kentucky Cheese and Bacon con contorno e bibita|
Menu Double Kentucky Cheese and Bacon|combo:burger:bckbck|Double Kentucky Cheese and Bacon con contorno e bibita|
Menu Kentucky BBQ & Bacon|combo:burger:sbk|Kentucky BBQ & Bacon con contorno e bibita|
Menu Double Kentucky BBQ & Bacon|combo:burger:sbkk|Double Kentucky BBQ & Bacon con contorno e bibita|
Menu Twister|combo:wrap:#d9a441,#6db33f,#e04a32|Twister con contorno e bibita|
Menu Twister Veggie|combo:wrap:#6f8f3a,#6db33f,#e04a32|Twister Veggie con contorno e bibita|
Krunchy Mug + Twister Cheese&Bacon|combo:wrap:#d9a441,#f4c430,#b5442f|Twister Cheese&Bacon, patatine piccole, salsa, bibita e tazza da collezione|
Krunchy Mug + Twister Crispy|combo:wrap:#d9a441,#6db33f|Twister Crispy con tazza da collezione (composizione secondo il locale)|
Krunchy Mug + 5 Alette Piccanti|combo:wings:#b5442f|5 alette piccanti con tazza da collezione (composizione secondo il locale)|
Sando Teriyaki Menu|combo:burger:lsk|Sando Teriyaki Burger con contorno e bibita|
Menu 5 Alette Piccanti|combo:wings:#b5442f|5 alette piccanti con contorno e bibita|
#Burger e panini
Doom Burger|burger:lsck|Pane brioche nero, filetto di pollo impanato, formaggio, lattuga, cetriolini, maionese verde affumicata, salsa alla cola (edizione limitata)|
Double Doom Burger|burger:lsckk|Come il Doom Burger, con due filetti di pollo (edizione limitata)|
Colonel's Burger|burger:lk||
Double Colonel's Burger|burger:lkk||
Kentucky Cheese and Bacon|burger:bck||
Double Kentucky Cheese and Bacon|burger:bckbck||
Kentucky BBQ & Bacon|burger:sbk||
Double Kentucky BBQ & Bacon|burger:sbkk||
Classic Original|burger:lk:x||
Classic Zinger|burger:jk:x|Versione piccante|
Classic Original Spicy|burger:ltsk|Filetto di pollo, pomodoro, lattuga, salsa piccante|
Double Down|burger:sbck|Due filetti di pollo impanati al posto del pane, con bacon, formaggio e salsa barbecue|
Double Crispy Fillet|burger:lskk|Pane brioche, due filetti di pollo croccanti, lattuga, maionese|
Double Crispy Fillet BBQ|burger:lsckk|Pane brioche, due filetti di pollo croccanti, lattuga, maionese, formaggio, salsa barbecue|
Classic Veggie|burger:lv:x|Vegetariano|
Sando Teriyaki Burger|burger:lsk||
#Twister
Twister Colonel|wrap:#d9a441,#6db33f,#e04a32||
Twister Kentucky Cheese and Bacon|wrap:#d9a441,#f4c430,#b5442f||
Twister Crispy|wrap:#d9a441,#6db33f||
Twister Veggie|wrap:#6f8f3a,#6db33f,#e04a32||
#Pollo e bucket
Tender croccanti|strips:#a3080c||
Bucket tender (10 pezzi)|bucket:#a3080c||
Nuggets|nuggets:#a3080c||
Bucket nuggets (20 pezzi)|bucket:#a3080c||
Pollo con l'osso|wings:#c8742c||
Bucket pollo con l'osso (6 pezzi)|bucket:#a3080c||
Alette piccanti|wings:#b5442f||
Bucket alette piccanti (14 pezzi)|bucket:#a3080c||
Tender veggie|strips:#2e7d32||
Doom Bucket 4 Tender Croccanti|bucket:#2b2b2b|4 tender con salse e spezie al lime affumicato e peperoncino (edizione limitata)|
Doom Bucket 5 Alette Piccanti|bucket:#2b2b2b|5 alette piccanti con salse e spezie al lime affumicato e peperoncino (edizione limitata)|
#Insalatone
Insalatona Tender Crispy|salad:#6db33f:#d9a441,#e04a32,#fdd835||
Insalatona Nuggets|salad:#6db33f:#d9a441,#e04a32||
Insalatona Vegetariana|salad:#6db33f:#9ccc65,#e04a32,#fdd835||
#Snack e contorni
Patatine|fries:#a3080c||
Kentucky Fries Cheese|fries:#a3080c:#f4c430||
Kentucky Fries Cheese & Bacon|fries:#a3080c:#f4c430,#b5442f||
Cheese Bites|bites:#f0b54a||
Sfere di formaggio (7 pezzi)|bites:#e8a63c||
Purè|soup:#f6e7c1||
Pannocchia|edamame||
Patatine con Pesto|fries:#a3080c:#6db33f|Patatine con pesto|
Doom Fries|fries:#2b2b2b:#6db33f,#5d3a1a|Patatine con maionese verde affumicata, salsa alla cola e spezie (edizione limitata)|
#Dolci
Sundae caramello|sundae:#c98a3e||
Sundae Nutella|sundae:#5d3a1a||
Sundae pistacchio|sundae:#93c47d||
Milkshake|shake||
Focaccia dolce KitKat|toast:#b5651d|Focaccia dolce con topping KitKat e crumble|
Focaccia dolce Galak pistacchio|toast:#93c47d|Focaccia dolce con cioccolato bianco, pistacchio e wafer|
#Bibite
Pepsi|drink:#1a4fa0||
Pepsi Max|drink:#1b1b1b||
Pepsi Zero|drink:#1b1b1b||
Red Bull|can:#1a4fa0:#c0c0c0||
Aranciata|drink:#f57c00||
7UP|drink:#2e9e4f||
Tè freddo limone|drink:#e0c33a||
Tè freddo pesca|drink:#f0a35a||
Acqua|bottle||
Birra|can:#e2b33c:#ffffff||`,
'Altro':`#Menu
Menu hamburger|combo:burger:otlp|Hamburger con patatine e bibita|
Menu cheeseburger|combo:burger:tlcp|Cheeseburger con patatine e bibita|
Menu bacon cheeseburger|combo:burger:lbcp|Bacon cheeseburger con patatine e bibita|
Menu doppio burger|combo:burger:cpcp|Doppio burger con patatine e bibita|
Menu chicken burger|combo:burger:tlk|Chicken burger con patatine e bibita|
Menu veggie burger|combo:burger:tlv|Veggie burger con patatine e bibita|
Menu nuggets|combo:nuggets:#d7261e|Chicken nuggets con patatine e bibita|
Menu bambini|combo:burger:cp:x|Panino piccolo o nuggets, patatine piccole e bibita|
#Hamburger
Hamburger classico|burger:otlp|Hamburger di manzo, pomodoro, lattuga, cipolla, salsa|
Cheeseburger|burger:tlcp|Hamburger di manzo, formaggio, lattuga, pomodoro|
Bacon cheeseburger|burger:lbcp|Hamburger di manzo, bacon, formaggio, lattuga|
Doppio cheeseburger|burger:cpcp|Due hamburger di manzo, doppio formaggio|
Smash burger|burger:ocp:x|Hamburger schiacciato sulla piastra, formaggio, cipolla, salsa|
Doppio smash burger|burger:ocpcp:x|Due hamburger schiacciati, formaggio, cipolla, salsa|
BBQ burger|burger:obcp|Hamburger di manzo, salsa barbecue, bacon, formaggio, anelli di cipolla|
Burger con cipolla caramellata|burger:ocp|Hamburger di manzo, cipolla caramellata, formaggio|
Burger con uovo|burger:ecp|Hamburger di manzo, uovo all'occhio di bue, formaggio, bacon|
Burger piccante|burger:jcp|Hamburger di manzo, jalapeños, formaggio, salsa piccante|
Burger al gorgonzola|burger:lcp|Hamburger di manzo, gorgonzola, noci, rucola|
Burger di Angus|burger:otlcp|Hamburger di manzo Angus, formaggio, lattuga, pomodoro, cipolla|
Pulled pork burger|burger:op|Maiale sfilacciato cotto lentamente, salsa barbecue, insalata di cavolo|
#Pollo, pesce e vegetariani
Chicken burger|burger:tlk|Pollo alla griglia o impanato, lattuga, pomodoro, maionese|
Crispy chicken burger|burger:lk|Pollo impanato croccante, lattuga, maionese|
Chicken burger piccante|burger:jk|Pollo croccante piccante, jalapeños, salsa piccante|
Fish burger|burger:lcf|Filetto di pesce impanato, formaggio, lattuga, salsa tartara|
Veggie burger|burger:tlv|Burger di verdure o legumi, lattuga, pomodoro|
Burger vegano|burger:otlv|Burger vegetale, verdure, salsa vegana|
#Patatine e fritti
Patatine fritte piccole|fries:#d7261e|Patatine fritte|
Patatine fritte medie|fries:#d7261e|Patatine fritte|
Patatine fritte grandi|fries:#d7261e|Patatine fritte|
Patatine rustiche con buccia|fries:#8d6e63|Patate tagliate a mano, fritte con la buccia|
Patatine dippers|fries:#5d4037|Patate a spicchio speziate|
Patate a spicchi|fries:#6d4c41|Spicchi di patata al forno o fritti|
Patatine dolci|fries:#e65100|Patata americana fritta|
Curly fries|fries:#bf360c|Patatine a spirale speziate|
Patatine con cheddar|fries:#d7261e:#f4c430|Patatine fritte con salsa al cheddar|
Patatine cheddar e bacon|fries:#d7261e:#f4c430,#b5442f|Patatine fritte con salsa al cheddar e bacon|
Chili cheese fries|fries:#d7261e:#f4c430,#a3261b|Patatine con chili di carne e formaggio fuso|
Patatine al tartufo|fries:#3e2723:#5d4037|Patatine con salsa o olio al tartufo e grana|
Crocchette di patate|sticks|Crocchette di patate impanate e fritte|
Onion rings|rings|Anelli di cipolla in pastella fritti|
Mozzarella sticks|sticks|Bastoncini di mozzarella impanati e fritti|
Jalapeño poppers|bites:#5f9e3e|Peperoncini jalapeño ripieni di formaggio, impanati|
Chicken nuggets|nuggets:#d7261e|Bocconcini di pollo impanati|
Chicken tenders|strips:#d7261e|Filetti di pollo impanati|
Alette di pollo|wings|Alette di pollo fritte o al forno|
Alette piccanti|wings:#b5442f|Alette di pollo in salsa piccante (buffalo)|
Cheese bites|bites:#f0b54a|Bocconcini di formaggio fuso impanati|
Olive all'ascolana|bites:#a7792f|Olive ripiene di carne, impanate e fritte|
Nachos con formaggio|nachos|Tortilla chips con salsa al formaggio|
Coleslaw|salad:#f2efe9:#ffffff,#9ccc65,#ff8a3d|Insalata di cavolo e carote con maionese|
Insalata mista|salad:#6db33f:#e04a32,#ff8a3d,#9ccc65|Insalata, pomodoro, carote|
#Salse
Ketchup|sauce:#d32f2f|
Maionese|sauce:#fff3c4|
Salsa barbecue|sauce:#6d2c1a|
Senape|sauce:#f2b705|
Senape e miele|sauce:#e0a51b|
Salsa cheddar|sauce:#f4a300|
Salsa agrodolce|sauce:#e65100|
Salsa curry|sauce:#e6a817|
Aioli|sauce:#fffbe6|Maionese all'aglio|
Salsa tartara|sauce:#f2f0d0|
Salsa piccante|sauce:#c62828|
Maionese sriracha|sauce:#f57c00|
Salsa ranch|sauce:#f6f6ee|
Salsa burger|sauce:#f3b27a|
Salsa allo yogurt|sauce:#fafafa|
Guacamole|sauce:#7cb342|
Salsa chipotle|sauce:#bf5a2a|
Salsa teriyaki|sauce:#4e2a14|
Salsa al tartufo|sauce:#d7ccb5|
Salsa bernese|sauce:#f5d66b|
#Dolci
Brownie|cake:#3e2723|
Cheesecake|cake:#e53950|
Gelato|sundae:#f8bbd0|
Milkshake|shake|
Donut|donut|
#Bibite
Coca-Cola|drink:#c8102e|
Coca-Cola Zero|drink:#1b1b1b|
Aranciata|drink:#f57c00|
Gassosa o lemon soda|drink:#2e9e4f|
Tè freddo pesca|drink:#f0a35a|
Tè freddo limone|drink:#e0c33a|
Acqua naturale|bottle|
Acqua frizzante|bottle:#a9d6ef|
Birra|can:#e2b33c:#ffffff|
Birra analcolica|can:#5d8aa8:#ffffff|`
}},
poke:{t:'Stasera Poke?',e:'🥗',short:'poke',unit:'prodotti',place:'Pokeria',at:'in pokeria',q:'poke',gt:'',def:'Poke di stasera',note:'Note (base, salse, senza sesamo…)',sub:'Bowl di salmone, tonno, pollo, veggie…',fall:'poke',
brands:{
'I Love Poke':`#Menu
Combo Menù Poke|combo:poke:#f4774f,#9ccc65,#ffb300,#7cb342|Un top poke a scelta, un contorno e acqua|
Capitan Polletto Menu|combo:poke:#d9a441,#e53935,#fdd835,#ff8a3d,#7cb342|Menu kids con la bowl Capitan Polletto (composizione secondo il locale)|
Piovono polpettine Menu|combo:poke:#8d6e63,#e53935,#fdd835,#ff8a3d,#7cb342|Menu kids con la bowl Piovono polpettine (composizione secondo il locale)|
#Top poke
Tropical Salmon|poke:#f4774f,#9ccc65,#ffb300,#ffffff,#7cb342|Riso bianco, salmone, avocado, mango, formaggio spalmabile, edamame, pomodorini, salsa teriyaki, sesamo|
Chicken Teriyaki|poke:#d9a441,#9ccc65,#ff8a3d,#e53935,#fdd835|Riso bianco, petto di pollo, avocado, carote, pomodorini, mais, salsa teriyaki, cipolla croccante|
Exotic Salmon|poke:#f4774f,#e53935,#7cb342,#9ccc65|Riso bianco, salmone alla hawaiana, pomodorini, edamame, avocado, salsa teriyaki, sesamo|
Poke Love|poke:#f4774f,#c3283f,#e53935,#7cb342,#9ccc65,#ffb300,#3d7a2a:#2b2b35|Riso nero, salmone crudo, tonno crudo, pomodorini, edamame, avocado, mango, alghe wakame, sesamo, salsa ponzu|
Tartar salmone|poke:#f4774f,#9ccc65,#e53935,#ffffff|Riso bianco, tartare di salmone con formaggio spalmabile ed erba cipollina, avocado, pomodorini, salsa teriyaki, maionese al wasabi, mandorle|
Salmone Teriyaki|poke:#f4774f,#9ccc65,#8e44ad,#ffb300,#aed581|Riso bianco, salmone, avocado, cavolo rosso, mango, cetriolo, salsa teriyaki, sesamo|
Piovono Polpette|poke:#8d6e63,#e53935,#aed581,#ffffff:#e5c98f|Cous cous, hummus di ceci, polpette di soia, pomodorini, cetriolo, feta, salsa allo yogurt, sesamo|
Pollo & Avocado|poke:#d9a441,#8e44ad,#ff8a3d,#fdd835,#9ccc65|Riso bianco, bocconcini di pollo, cavolo rosso, carote, mais, avocado, salsa teriyaki, patate croccanti|
Super Protein|poke:#d9a441,#e5c98f,#ffffff,#7cb342,#ff8a3d:#2b2b35|Riso venere, petto di pollo, ceci, feta, zucchine, carote, salsa allo yogurt, sesamo|
Gamberi Guacamole|poke:#f49b6c,#7cb342,#fdd835,#e53935,#ff8a3d:#2b2b35|Riso nero, gamberi al vapore, guacamole, mais, pomodorini, carote, salsa agropiccante, sesamo|
Winter Love|poke:#f49b6c,#ffb300,#9ccc65,#aed581,#ff8a3d:#2b2b35|Riso venere, gamberi, mango, avocado, cetriolo, carote, salsa ponzu, sesamo (edizione limitata)|
Poke Just Green|poke:#9ccc65,#7cb342,#aed581,#fdd835,#e53935|Basi e 6 ingredienti a scelta, senza proteina|
Poke Bowl Light|poke:#f4774f,#9ccc65,#7cb342|Basi, 1 proteina e ingredienti a scelta|
Poke Bowl Regular|poke:#f4774f,#c3283f,#9ccc65,#7cb342|Basi, 2 proteine e ingredienti a scelta|
Poke Bowl Large|poke:#f4774f,#c3283f,#d9a441,#9ccc65,#7cb342|Basi, 3 proteine e ingredienti a scelta|
#Tacos
Taco Fresh Tuna|taco:#c3283f,#aed581|Tonno, cetriolo, salsa ponzu, sesamo|
Taco Pollo Guacamole|taco:#d9a441,#7cb342|Bocconcini di pollo, guacamole|
Taco Tartare crispy|taco:#f4774f,#e53935,#f2c14e|Tartare di salmone, pomodorini, patate croccanti, salsa teriyaki|
Taco Salmone Teriyaki|taco:#f4774f,#8e44ad|Salmone alla hawaiana, cavolo rosso, salsa teriyaki, sesamo|
Taco Gamberi Tropicali|taco:#f49b6c,#8e44ad|Gamberi al vapore, cavolo rosso, salsa agrodolce tropicale, sesamo|
Taco Caprese|taco:#ffffff,#e53935|Feta, pomodorini, salsa teriyaki, sesamo|
Crea i tuoi Tacos (1 pezzo)|taco:#f4774f,#9ccc65|Taco con ingredienti a scelta|
Crea i tuoi Tacos (2 pezzi)|taco:#d9a441,#8e44ad|Due tacos con ingredienti a scelta|
#Kids
Capitan Polletto|poke:#d9a441,#e53935,#fdd835,#ff8a3d,#7cb342|Riso, bocconcini di pollo, pomodorini, mais, carote, edamame, salsa teriyaki|
Piovono polpettine|poke:#8d6e63,#e53935,#fdd835,#ff8a3d,#7cb342|Riso, polpette di soia, pomodorini, mais, carote, edamame, salsa teriyaki|
#Contorni
Guacamole chips|nachos:#7cb342|Guacamole con chips di mais|
Hummus chips|nachos:#e5c98f|Hummus di ceci con chips di mais|
Greek Mix|salad:#ffffff:#ffffff,#e53935,#aed581|Feta, pomodorini, cetriolo|
Edamame al naturale|edamame|Edamame al vapore con sale|
Edamame piccante|edamame|Edamame al vapore con sriracha|
Alghe Wakame|salad:#3d7a2a:#4c8c2b,#2f6b22,#e8d49c|Alghe wakame|
#Dolci
Mix Mango e Ananas|poke:#ffb300,#fdd835|Mango e ananas|
Porzione Ananas|poke:#fdd835|Ananas fresco|
#Bibite
Coca-Cola|drink:#c8102e||
Coca-Cola Zero|drink:#1b1b1b||
Fuze Tea Limone Zero|drink:#e0c33a||
Fuze Tea Pesca Zero|drink:#f0a35a||
Gazzosa Lurisia|bottle:#d6eef8||
Chinotto Lurisia|bottle:#3e2723||
Red Bull|can:#1a4fa0:#c0c0c0||
Acqua naturale|bottle||
Acqua frizzante|bottle:#a9d6ef||
Birra Poretti|bottle:#e2b33c||`,
'Poke House':`#Poke bowl
Crea la tua Poke (small)|poke:#f4774f,#9ccc65,#7cb342|Bowl da comporre con base, proteina e ingredienti a scelta|
Crea la tua Poke (medium)|poke:#f4774f,#c3283f,#9ccc65,#7cb342|Bowl da comporre con base, proteine e ingredienti a scelta|
Crea la tua Poke (large)|poke:#f4774f,#c3283f,#d9a441,#9ccc65,#7cb342|Bowl da comporre con base, proteine e ingredienti a scelta|
Chicken Teriyaki|poke:#d9a441,#7cb342,#e53935,#8e44ad|Riso bianco, pollo teriyaki, zucchine, pomodorini, cavolo rosso, salsa teriyaki, maionese piccante, mandorle, sesamo|
Hummus & Avo|poke:#9ccc65,#e53935,#aed581,#2b2b2b,#e5c98f|Riso basmati, avocado, pomodorini, cetriolo, olive Riviera, hummus, salsa menta e basilico, mandorle|
Sunny Salmon|poke:#f4774f,#9ccc65,#7cb342,#8e44ad|Riso bianco, salmone, avocado, edamame, cavolo rosso, olio extravergine, ponzu, crema di avocado, sesamo|
Spicy Tuna|poke:#c3283f,#3d7a2a,#8e44ad,#ff8a3d,#aed581|Riso bianco, tonno, alghe wakame, cavolo rosso, carota, cetriolo, ponzu, salsa piccante alle arachidi, cipolla croccante, sesamo|
Flamed Tataki Salmon|poke:#f4774f,#9ccc65,#ffb300,#7cb342|Riso, avocado, mango, edamame, salmone tataki scottato, salsa di soia e sesamo piccante, chips di platano, lime|
Roasted Pumpkin & Feta|poke:#e65100,#f6e7c1,#9ccc65,#2b2b2b,#ffffff:#c98a3e|Farro, zucca arrosto, cavolfiore speziato, avocado, olive, feta, olio al limone, noci al miele|
#Salad bowl
Crea la tua Salad|poke:#9ccc65,#e53935,#d9a441:#7cb342|Insalata da comporre con ingredienti a scelta|
Exotic Salmon|poke:#f4774f,#9ccc65,#7cb342,#e65100:#4c8c2b|Spinaci al limone, riso basmati, avocado, edamame, patate dolci al rosmarino, filetto di salmone alla griglia, maionese piccante|
Super Protein|poke:#d9a441,#7cb342,#9ccc65,#e53935,#f7d774:#4c8c2b|Spinaci al limone, quinoa bicolore, pollo teriyaki, edamame, avocado, pomodorini, grana padano, mandorle, sesamo|
The Caesar|poke:#d9a441,#9ccc65,#f7d774,#e53935:#7cb342|Lattuga, avocado, grana padano, pomodorini, pollo, cipolla croccante, salsa Caesar, lime|
#Contorni e toast
Sweet Potatoes & Mayo|fries:#0b6fa4|Patate dolci al rosmarino con maionese|
Eggs & Spinach|salad:#4c8c2b:#fff6d8,#f7d774|Uova sode, spinaci, olio extravergine|
Goma Wakame|salad:#3d7a2a:#4c8c2b,#2f6b22,#e8d49c|Alghe wakame con sesamo|
Avo & Salmon Toast|toast:#f4774f|Pane tostato, formaggio spalmabile, avocado, salmone norvegese, sesamo|
Avo & Eggs Toast|toast:#9ccc65|Pane tostato, avocado, uovo sodo, salsa menta e basilico|
Avocado House Toast|toast:#9ccc65|Pane tostato, avocado, feta sbriciolata, peperoncino, olio al limone, sesamo|
Avocado Toast Simple|toast:#9ccc65|Pane tostato, avocado, sesamo|
Zucca & Mandorle|salad:#e65100:#e65100,#e5c98f|Zucca arrosto e mandorle|
Hummus & Platatine|nachos:#e5c98f|Hummus con chips di platano|
Guacamole & Platatine|nachos:#7cb342|Guacamole con chips di platano|
Cinnamon Toast con Nutella®|toast:#5d3a1a|Pane tostato, Nutella vegetale, noci al miele, cannella, scorza d'arancia (edizione limitata di Natale)|
#Dolci e snack
Hawaiian Mochi|mochi:#f8bbd0,#fff59d,#c5e1a5|Mini gelati avvolti in pasta di riso (da 1 a 3 pezzi)|
Mini Fruit Bowl|poke:#ffb300,#7cb342|Mango fresco con lime|
Barretta Proteica Arachidi & Caramello Salato|sticks||
Barretta Proteica Cacao & Frutti Rossi|sticks||
Barretta Proteica Arachidi & Cioccolato Fondente|sticks||
Chips di Cocco al Cacao|nachos:#6d4c41||
Edamame Tostati e Salati|edamame||
#Smoothie e bibite
Silky Tropical Boost|shake|Latte di cocco, banana, ananas, mango, lime, yogurt greco, crema di lamponi, collagene|
Fresh Green Glow|shake|Banana, ananas, spinaci, sedano, cetriolo, zenzero, datteri, lime, collagene|
Juicy Pink Crush|shake|Latte d'avena, banana, fragola, lamponi, datteri, yogurt greco, proteine alla vaniglia|
Creamy Nutty Fit|shake|Latte d'avena, banana, fiocchi d'avena, burro d'arachidi, cannella, yogurt greco, proteine alla vaniglia|
Acqua di Cocco|bottle:#f6e7c1||
Vanilla Oat Matcha Latte|drink:#9ccc65||
Coól Mate|bottle:#7cb342|Bevanda alla yerba mate|
Guaraná Antarctica|can:#2e7d32:#ffffff|Bibita gassata al guaranà|
Coca-Cola|drink:#c8102e||
Coca-Cola Zero|drink:#1b1b1b||
Estathè al Limone|drink:#e0c33a||
Estathè alla Pesca|drink:#f0a35a||
Acqua naturale|bottle||
Acqua frizzante|bottle:#a9d6ef||`,
'Altro':`#Menu
Menu poke e bibita|combo:poke:#f4774f,#9ccc65,#7cb342,#ffb300|Poke bowl a scelta con bibita|
Menu poke, contorno e bibita|combo:poke:#f4774f,#c3283f,#9ccc65,#7cb342|Poke bowl a scelta con contorno e bibita|
#Poke bowl
Poke salmone|poke:#f4774f,#9ccc65,#7cb342,#aed581|Riso, salmone, avocado, edamame, cetriolo, salsa di soia, sesamo|
Poke tonno|poke:#c3283f,#9ccc65,#3d7a2a,#ff8a3d|Riso, tonno, avocado, alghe wakame, carote, salsa ponzu, sesamo|
Poke salmone e tonno|poke:#f4774f,#c3283f,#9ccc65,#ffb300|Riso, salmone, tonno, avocado, mango, sesamo|
Poke salmone piccante|poke:#f4774f,#e65100,#aed581,#8e44ad|Riso, salmone, maionese piccante, cetriolo, cavolo rosso, cipolla croccante|
Poke gamberi|poke:#f49b6c,#ffb300,#9ccc65,#8e44ad|Riso, gamberi, mango, avocado, cavolo rosso, salsa agrodolce|
Poke polpo|poke:#e7b7c4,#e53935,#aed581,#2b2b2b|Riso, polpo, pomodorini, cetriolo, olive|
Poke pollo teriyaki|poke:#d9a441,#fdd835,#ff8a3d,#9ccc65|Riso, pollo teriyaki, mais, carote, avocado|
Poke tofu|poke:#f5f0e1,#7cb342,#8e44ad,#ff8a3d|Riso, tofu, edamame, cavolo rosso, carote, salsa teriyaki|
Poke vegano|poke:#9ccc65,#7cb342,#ffb300,#e53935,#8e44ad|Riso, avocado, edamame, mango, pomodorini, cavolo rosso, senza prodotti animali|
Crea la tua poke piccola|poke:#f4774f,#9ccc65|Base, 1 proteina e ingredienti a scelta|
Crea la tua poke media|poke:#f4774f,#c3283f,#9ccc65|Base, 2 proteine e ingredienti a scelta|
Crea la tua poke grande|poke:#f4774f,#c3283f,#d9a441,#9ccc65|Base, 3 proteine e ingredienti a scelta|
#Contorni e dolci
Edamame|edamame|Edamame al vapore con sale|
Alghe wakame|salad:#3d7a2a:#4c8c2b,#2f6b22,#e8d49c|Alghe wakame marinate con sesamo|
Gyoza|gyoza|Ravioli giapponesi piastrati|
Nachos e guacamole|nachos:#7cb342|Chips di mais e guacamole|
Mochi|mochi|Dolcetti di riso ripieni di gelato|
#Bibite
Acqua naturale|bottle|
Acqua frizzante|bottle:#a9d6ef|
Tè freddo|drink:#e0a33a|
Kombucha|bottle:#d9a441|
Bibita in lattina|can:#0b6fa4|`
}}
};

/* ---------------- analisi del catalogo ---------------- */
function parse(txt,brand){const out=[];let sec='';
  for(const raw of String(txt).split('\n')){const l=raw.trim();if(!l)continue;if(l[0]==='#'){sec=l.slice(1).trim();continue}
    const [n,a,i,p]=l.split('|');const name=n.trim();
    out.push({k:(brand?KEY(brand)+'__':'')+KEY(name),name,art:a||'',ing:(i||'').trim(),price:p&&p.trim()!==''?+p:null,brand:brand||'',sec});}
  return out}
const ITEMS={},BY={};
for(const [c,d] of Object.entries(CATS)){
  ITEMS[c]=[];
  if(d.brands)for(const [b,t] of Object.entries(d.brands))ITEMS[c].push(...parse(t,b));
  else ITEMS[c]=parse(d.menu);
  BY[c]={};ITEMS[c].forEach(x=>BY[c][x.k]=x);
  d.brandList=d.brands?Object.keys(d.brands):null;
}
window.FOOD={CATS,ITEMS,BY,art,KEY,ORDER:['pizza','sushi','piadina','hamburger','poke']};
})();
