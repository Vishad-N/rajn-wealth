// Ported from waterline-fx.html.

export function initDecor(scope) {
  const { $, $$, calm, clamp, rng, bind, requestAnimationFrame, IntersectionObserver } = scope;
  const COL = {L:'#f2f4fb', D:'#081037', W:'#2b41f0'};
  const poly = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const rect = (x,y,w,h,f,extra='') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" fill="${f}" ${extra}/>`;
  const path = (d,s,w=2,extra='') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${extra}/>`;
  const area = (pts,w,h,f) => `<path d="${poly(pts)}L${w} ${h+2}L0 ${h+2}Z" fill="${f}"/>`;
  const SEAMS = {
    candles(w,h,f,r){ let s = rect(0,h-14,w,16,f); const n = Math.ceil(w/26); for (let i=0;i<n;i++){ const x=i*w/n, base=h*(.66-.34*Math.sin(i/n*7)*.7-r()*.2), top=clamp(base,16,h-22), c=i%9===4?'#ff5a1f':f; s+=rect(x+w/n/2-1,top-6-r()*10,2,h,c)+rect(x+3,top,w/n-6,h-top,c,'rx="2"'); } return s; },
    ladder(w,h,f,r){ let pts=[[0,h*.78]], y=h*.78, s=''; const n=Math.max(7,Math.round(w/110)); for(let i=1;i<=n;i++){ const x=i*w/n; pts.push([x,y]); if(i<n){ y=clamp(y+(r()-.55)*44,18,h-10); pts.push([x,y]); } } for(let k=1;k<4;k++) s+=path(`M0 ${k*h/4}H${w}`,'#8496ff',1,'stroke-dasharray="3 7" opacity=".45"'); return s+area(pts,w,h,f)+path(poly(pts),'#ff5a1f',2.5); },
    ruler(w,h,f){ let s=rect(0,h-30,w,32,f); for(let i=0,x=0;x<=w;i++,x+=9){ const t=i%10===0?42:i%5===0?28:15; s+=rect(x,h-30-t,i%10===0?3:2,t+1,f); if(i%20===0&&i) s+=`<text x="${x+7}" y="${h-62}" font-size="11" font-weight="700" fill="${f}">${i} pips</text>`; } return s+rect(0,h-31,w,3,'#ff5a1f'); },
    channel(w,h,f){ const a=[0,h*.86], b=[w,h*.34]; let s=area([a,b],w,h,f)+path(poly([[0,h*.55],[w,h*.04]]),'#2b41f0',2,'stroke-dasharray="10 8"')+path(poly([a,b]),'#ff5a1f',2.5); [.12,.31,.54,.73,.9].forEach((t,i)=>{ const y=(i%2?h*.55:h*.86)-t*h*.52; s+=`<circle cx="${t*w}" cy="${y}" r="5" fill="#fff" stroke="#2b41f0" stroke-width="2.5"/>`; }); return s; },
    swing(w,h,f){ const n=Math.max(6,Math.round(w/130)); const pts=[]; for(let i=0;i<=n;i++){ const up=i%2; pts.push([i*w/n, h-16-(i/n)*h*.42-(up?h*.34:0)]); } let s=area(pts,w,h,f)+path(poly(pts),'#2b41f0',3,'stroke-linejoin="round"'); pts.slice(1,-1).forEach((p,i)=>s+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${i%2?'#b92d26':'#06734f'}"/>`); return s; },
    wave(w,h,f){ const line=(o,a,k)=>{const p=[];for(let x=0;x<=w+12;x+=12)p.push([x,h*o+Math.sin(x/k+o*9)*a]);return p;}; return `<g opacity=".28">${area(line(.34,14,90),w,h,f)}</g><g opacity=".55">${area(line(.52,12,70),w,h,f)}</g>`+area(line(.72,11,110),w,h,f); },
    depth(w,h,f,r){ const side=dir=>{ const p=[]; let x=w/2+dir*14, y=h-12; p.push([x,y]); while(dir<0?x>0:x<w){ y=Math.max(10,y-r()*13); p.push([x,y]); x+=dir*(18+r()*26); p.push([clamp(x,0,w),y]); } return p; }; const pts=[...side(-1).reverse(),...side(1)]; return area(pts,w,h,f)+path(poly(side(-1)),'#06734f',3)+path(poly(side(1)),'#b92d26',3); },
    horizon(w,h,f){ let s=''; for(let i=0;i<=18;i++){ const x=i*w/18; s+=path(`M${w/2} ${h*2.600}L${x} 0`,'#8496ff',1,'opacity=".4"'); } s+=path(`M0 ${h*.82}Q${w/2} ${-h*.35} ${w} ${h*.82}`,'#8496ff',1.500,'opacity=".6"'); return s+`<path d="M0 ${h}Q${w/2} ${h*-.12} ${w} ${h}V${h+2}H0Z" fill="${f}"/>`+path(`M0 ${h}Q${w/2} ${h*-.12} ${w} ${h}`,'#ff5a1f',3); },
    bars(w,h,f,r){ let s=rect(0,h-22,w,24,f); let p=h*.6; for(let x=6;x<w;x+=18){ p=clamp(p+(r()-.5)*24,22,h-34); const lo=p+12+r()*18; s+=rect(x,p-12,3,h-p+12,f)+rect(x-6,Math.min(lo,h-24),8,3,f)+rect(x+1,p-3,9,3,f); } return s; },
    ma(w,h,f){ const c=(a,ph,o)=>{const p=[];for(let x=0;x<=w+10;x+=10)p.push([x,h*o+Math.sin(x/w*9.4+ph)*a]);return p;}; const slow=c(h*.2,0,.62), fast=c(h*.34,.9,.55); let s=area(slow,w,h,f)+path(poly(slow),'#2b41f0',3)+path(poly(fast),'#ff5a1f',2.500,'stroke-dasharray="2 6" stroke-linecap="round"'); return s; },
    tide(w,h,f){ const p=[]; for(let x=0;x<=w+12;x+=12) p.push([x,h*.55+Math.sin(x/w*7)*h*.22+Math.sin(x/37)*3]); return area(p,w,h,f)+path(poly(p.map(q=>[q[0],q[1]-9])),'#ff5a1f',3,'stroke-dasharray="14 10"'); }
  };
  function drawSeams(){
    $$('.sep').forEach((el,i) => {
      const w = el.clientWidth, h = el.clientHeight; el.style.background = COL[el.dataset.from];
      el.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${SEAMS[el.dataset.k](w,h,COL[el.dataset.to],rng(31+i*7))}</svg>`;
    });
  }

  /* ---------- section backgrounds ---------- */
  const line = (d,o=.16,w=1.500,extra='') => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" opacity="${o}" ${extra}/>`;
  const ring = (x,y,rx,ry,o=.16) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="currentColor" opacity="${o}" stroke-width="1.500"/>`;
  const glyph = (t,x,y,size,o=.13,rot=0) => `<text x="${x}" y="${y}" font-size="${size}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" style="font-family:var(--display);font-weight:800" fill="none" stroke="currentColor" stroke-width="1.500" opacity="${o*1.9}">${t}</text>`;
  const dots = (x0,y0,cols,rows,gap,o=.3) => { let s=''; for(let i=0;i<cols;i++) for(let j=0;j<rows;j++) s+=`<circle cx="${x0+i*gap}" cy="${y0+j*gap}" r="1.700" fill="currentColor" opacity="${o}"/>`; return s; };
  const paper = (w,h,step,o) => { let d=''; for(let x=step;x<w;x+=step) d+=`M${x} 0V${h}`; for(let y=step;y<h;y+=step) d+=`M0 ${y}H${w}`; return line(d,o,1); };
  const BACK = {
    candles(w,h,r){ let s=paper(w,h,64,.07), p=h*.9; for(let x=10;x<w;x+=30){ const o=p; p=clamp(p+(r()-.52)*60,h*.76,h-24); s+=line(`M${x+7} ${Math.min(o,p)-14}V${Math.max(o,p)+14}`,.14)+rect(x,Math.min(o,p),14,Math.abs(o-p)+5,'currentColor','opacity=".1"'); } return s+glyph('€',w*.5,150,190,.08,-10)+glyph('¥',w-70,120,150,.08,12)+glyph('£',40,h*.62,210,.07,-14)+glyph('$',w-24,h*.7,260,.07,8); },
    globe(w,h){ const cx=w*.88, cy=h*.28, R=Math.min(320,w*.34); let s=ring(cx,cy,R,R,.28); for(let i=1;i<6;i++){ s+=ring(cx,cy,R*Math.cos(i*Math.PI/12),R,.16); s+=ring(cx,cy+R*Math.sin((i-3)*Math.PI/7)*.9,R*Math.cos((i-3)*Math.PI/7),R*.07,.16); } return s+dots(24,h-150,14,6,20)+ring(0,h,220,220,.18)+ring(0,h,290,290,.1); },
    dots(w,h){ return dots(w-300,30,13,7,22)+dots(16,h-190,9,8,22)+glyph('$',w*.04,230,300,.09,-12)+glyph('¥',w*.97,h-60,320,.08,10); },
    grid(w,h){ return paper(w,h,46,.1)+line(`M0 ${h*.92}L${w*.22} ${h*.8}L${w*.34} ${h*.86}L${w*.62} ${h*.58}L${w*.74} ${h*.66}L${w} ${h*.34}`,.3,2)+line(`M0 ${h}L${w} ${h*.46}`,.2,1.500,'stroke-dasharray="8 8"')+glyph('%',w*.96,190,230,.09,8); },
    contour(w,h,r){ let s=''; [[w*.96,h*.12],[w*.02,h*.82]].forEach(([cx,cy])=>{ for(let k=1;k<9;k++){ const p=[]; for(let a=0;a<=48;a++){ const t=a/48*Math.PI*2, R=k*34*(1+.16*Math.sin(t*3+k*.5)+.07*Math.cos(t*5)); p.push([cx+Math.cos(t)*R,cy+Math.sin(t)*R*.72]); } s+=line(poly(p),.17); } }); return s; },
    rings(w,h){ let s=''; for(let k=1;k<8;k++) s+=ring(w*.93,110,k*52,k*52,.2-k*.015); s+=line(`M${w*.93} 0V520M${w*.93-420} 110H${w}`,.2); return s+paper(w,h,92,.06)+dots(20,h-120,16,5,20); },
    fib(w,h){ let s=''; ['0','23.6','38.2','50','61.8','100'].forEach(v=>{ const y=40+(h-80)*(+v/100); s+=line(`M0 ${y}H${w}`,.14,1,'stroke-dasharray="2 6"')+`<text x="10" y="${y-5}" font-size="11" fill="currentColor" opacity=".55">${v}%</text>`; }); return s+line(`M0 ${h-40}C${w*.3} ${h-60} ${w*.5} ${h*.2} ${w} 40`,.22,2); },
    volume(w,h,r){ let s=''; for(let y=30,i=0;y<h-20;y+=18,i++){ const len=30+Math.exp(-(((i-14)/7)**2))*220+r()*50; s+=rect(w-len,y,len,12,'currentColor','opacity=".1"'); } for(let x=0;x<w*.5;x+=16){ const v=14+r()*70; s+=rect(x,h-v,9,v,'currentColor','opacity=".13"'); } return s; },
    glyphs(w,h){ return glyph('€',w*.95,170,260,.09,14)+glyph('£',w*.03,h*.5,240,.08,-10)+glyph('$',w*.96,h*.74,220,.08,-8)+glyph('¥',w*.08,h-40,200,.08,12)+paper(w,h,120,.05)+dots(w*.55,24,12,4,22,.22); },
    network(w,h,r){ const n=[]; for(let i=0;i<30;i++){ const edge=i%2; n.push([edge?w-r()*w*.24:r()*w*.24, r()*h]); } let s=''; n.forEach((a,i)=>n.slice(i+1).forEach(b=>{ if(Math.hypot(a[0]-b[0],a[1]-b[1])<180) s+=line(`M${a}L${b}`,.2,1); })); n.forEach(a=>s+=`<circle cx="${a[0]}" cy="${a[1]}" r="3.500" fill="currentColor" opacity=".45"/>`); return s; },
    wavelines(w,h){ let s=''; for(let k=0;k<9;k++){ const p=[]; for(let x=0;x<=w+20;x+=20) p.push([x,h-14-k*17+Math.sin(x/130+k*.5)*(10+k)]); s+=line(poly(p),.2-k*.017); } return s+glyph('?',w*.08,h*.68,230,.09,-10); },
    arcs(w,h){ let s=''; for(let k=1;k<9;k++) s+=ring(w*.02,h,k*70,k*70,.22-k*.018); return s+dots(w-260,16,12,4,20,.35); }
  };
  function drawBackgrounds(){
    $$('[data-bg]').forEach((sec,i) => {
      const el = sec.querySelector('.bg'), w = el.clientWidth, h = el.clientHeight;
      el.innerHTML = `<svg viewBox="0 0 ${w} ${h}"><g>${BACK[sec.dataset.bg](w,h,rng(91+i*13))}</g></svg>`;
    });
    drift();
  }
  /* one scroll effect: decorations drift a little slower than the page */
  function drift(){
    const max = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
    if (calm.matches) return;
    $$('[data-bg]').forEach(sec => { const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const g = sec.querySelector('.bg g'); if (g) g.setAttribute('transform', `translate(0 ${((r.top + r.height/2 - innerHeight/2) * -.045).toFixed(1)})`); });
  }
  bind(window, 'scroll', () => requestAnimationFrame(drift), {passive:true});
  const spy = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; $$('.nav nav a').forEach(a => a.setAttribute('aria-current', a.hash === '#' + e.target.id)); }), {rootMargin:'-45% 0px -50% 0px'});
  $$('main section[id], #planner').forEach(s => spy.observe(s));
  return { drawSeams, drawBackgrounds };
}
