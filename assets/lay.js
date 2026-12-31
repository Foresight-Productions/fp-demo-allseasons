// the laying: herringbone pavers carry two real photos onto a bed of sand, driven by the page's own scroll
addEventListener('DOMContentLoaded',()=>{
const R=document.documentElement;if(!R.classList.contains('cine'))return;if(!window.gsap||!window.ScrollTrigger){R.classList.remove('cine');return}
const $=s=>document.querySelector(s),st=$('.stage'),cv=$('#lay'),cx=cv.getContext('2d'),h1=$('h1'),panel=$('.panel'),night=$('.night'),day=$('#day img'),eve=$('#eve img');
let W,H,D,u,cols,rows,P=[],A,A2,B,B2,shH,shV,D0,tall,prog=0,ready=false,intro=0,py,later=()=>{};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c},cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=t=>1-Math.pow(1-t,3);
function plain(g,x,y,w,h,rgb,r){g.fillStyle=`rgb(${rgb.map(v=>v|0)})`;g.fillRect(x,y,w,h);const n=Math.round(w*h/150);for(let i=0;i<n;i++){const v=r();g.fillStyle=v<.55?`rgba(255,250,240,${r()*.13})`:`rgba(0,0,0,${r()*.2})`;const s=.8+r()*1.5;g.fillRect(x+r()*(w-s),y+r()*(h-s),s,s)}}
function edge(g,x,y,w,h){g.fillStyle='rgba(255,250,238,.26)';g.fillRect(x,y,w,1.2);g.fillRect(x,y,1.2,h);g.fillStyle='rgba(12,10,16,.34)';g.fillRect(x,y+h-1.8,w,1.8);g.fillRect(x+w-1.6,y,1.6,h)}
function build(){
 W=st.clientWidth;H=st.clientHeight;tall=W<=H;D=Math.min(devicePixelRatio||1,W>900?1.5:2);cols=W<560?10:Math.max(14,Math.round(W/60));u=W/cols;rows=Math.ceil(H/u);cv.width=W*D;cv.height=H*D;
 // where the two photos sit
 let d,e;if(tall){const ph=Math.round(cl(224+Math.max(0,W-390)*.1,224,300));py=Math.floor((H-ph)/u)*u;const w=Math.max(py/.75,W);d={w,h:w*.75,x:-(w*.5-W/2),y:0,fx:.5};
  const s=Math.min(1,Math.max(py/533,W/800)),ew=800*s;e={w:ew,h:533*s,x:ew>W?cl(W/2-ew*.665,W-ew,0):(W-ew)/2,y:Math.max(0,Math.floor((py-533*s)/2/u)*u)}}
 else{const w=Math.min(2048,Math.max(W*.86,H/.75));py=0;d={w,h:w*.75,x:W-w,y:0,fx:.5};e={w:800,h:533,x:Math.max(W-800,W*.44),y:H>1000?u*2:0}}
 st.style.setProperty('--py',py+'px');
 const fire={x:d.x+d.w*.5,y:d.h*.19},hb=h1.querySelector('span').getBoundingClientRect(),sb=st.getBoundingClientRect(),r=rnd(41),a=tall?.42:.3;
 D0=Math.hypot(a*(fire.x-hb.left),hb.bottom-sb.top-fire.y)+u*.7;
 const inPanel=(x,y)=>tall?y>py:(x<d.x+u*.5||(x<u*9.6&&y>H-u*4.7));
 // herringbone: a flat paver, then a standing one, stepping one unit each row
 P=[];for(let y=-1;y<rows;y++)for(let x=-1;x<cols+1;x++){const k=((x-y)%4+4)%4;if(k!==0&&k!==3)continue;const w=k===0?2*u:u,h=k===0?u:2*u,X=x*u,Y=y*u,mx=X+w/2,my=Y+h/2;if(X+w<=0||Y+h<=0||X>=W||Y>=H)continue;
  P.push({X,Y,w,h,mx,my,flat:k===0,pan:inPanel(mx,my),dd:Math.hypot(a*(mx-fire.x),my-fire.y)+(r()-.5)*u*.9,spin:(r()-.5)*.5,j:r(),nk:tall?1-(my/H)*.93+(mx/W)*.07:(mx/W)*.72+(1-my/H)*.28})}
 const dm=Math.max(...P.map(p=>p.dd)),nm=Math.min(...P.map(p=>p.nk)),nx=Math.max(...P.map(p=>p.nk));
 for(const p of P){p.k=p.dd>=D0?-1:1-p.dd/D0;p.i=(p.dd-D0)/(dm-D0);p.n=(p.nk-nm)/(nx-nm)}
 const last=P.filter(p=>p.k>=0).sort((q,w)=>q.k-w.k);last.forEach((p,i)=>p.k=i/last.length);
 // the two finished floors, with joints and without
 const layer=(img,b,mode)=>{const c=mk(W*D,H*D),g=c.getContext('2d'),c2=mk(W*D,H*D),g2=c2.getContext('2d'),q=rnd(mode?90:12);g.scale(D,D);g2.scale(D,D);g.fillStyle=mode?'#14141f':'#3b3833';g.fillRect(0,0,W,H);
  // the photo is scaled once, then cut into stones
  const f=mk(W*D,H*D),fg=f.getContext('2d');fg.imageSmoothingQuality='high';fg.scale(D,D);fg.drawImage(img,b.x,b.y,b.w,b.h);const cut=(G,x,y,w,h)=>{const X=Math.max(0,x),Y=Math.max(0,y),w2=Math.min(W,x+w)-X,h2=Math.min(H,y+h)-Y;G.drawImage(f,X*D,Y*D,w2*D,h2*D,X,Y,w2,h2)};
  let sm=null;try{const s=mk(22,Math.round(22*b.h/b.w)),t=s.getContext('2d',{willReadFrequently:true});t.drawImage(img,0,0,s.width,s.height);sm={d:t.getImageData(0,0,s.width,s.height).data,w:s.width,h:s.height}}catch(_){}
  for(const p of P){const full=Math.max(0,p.X)>=b.x-1&&Math.max(0,p.Y)>=b.y-1&&Math.min(W,p.X+p.w)<=b.x+b.w+1&&Math.min(H,p.Y+p.h)<=b.y+b.h+1,pic=full&&(mode||!p.pan)&&!(mode&&tall&&p.my>py),gp=1.1,x=p.X+gp,y=p.Y+gp,w=p.w-gp*2,h=p.h-gp*2;
   if(pic){cut(g,x,y,w,h);g.fillStyle=q()<.5?`rgba(255,250,240,${q()*.07})`:`rgba(0,0,0,${q()*.09})`;g.fillRect(x,y,w,h);
    cut(g2,p.X-.5,p.Y-.5,p.w+1,p.h+1)}
   else{let v=(q()-.5)*20,col=[74+v,76+v,83+v];if(mode){col=[40+v*.5,38+v*.5,58+v*.6];if(sm){const far=Math.hypot(Math.max(b.x-p.mx,0,p.mx-b.x-b.w),Math.max(b.y-p.my,0,p.my-b.y-b.h))/u,sx=cl(Math.round((p.mx-b.x)/b.w*sm.w+(q()-.5)*1.6),1,sm.w-2),sy=cl(Math.round((p.my-b.y)/b.h*sm.h+(q()-.5)*1.6),1,sm.h-2),o=(sy*sm.w+sx)*4,mix=cl(.95-far*(tall?.3:.13),.1,1),mx=Math.max(sm.d[o],sm.d[o+1],sm.d[o+2],1),lim=c=>c*Math.min(1,125/mx);col=col.map((c,i)=>c*(1-mix)+lim(sm.d[o+i])*mix+v*.25)}}
    plain(g,x,y,w,h,col,q)}
   edge(g,x,y,w,h)}
  return[c,c2]};
 [A,A2]=layer(day,d,0);B=null;later=()=>{if(!B&&eve.complete&&eve.naturalWidth)[B,B2]=layer(eve,e,1)};
 const sh=(w,h)=>{const b=u*.5,c=mk((w+b*4)*D,(h+b*4)*D),g=c.getContext('2d');g.scale(D,D);g.shadowColor='rgba(24,16,10,.62)';g.shadowBlur=b*D*1.3;g.shadowOffsetX=5000;g.fillRect(b*2-5000/D,b*2,w,h);c.b=b*2;c.w=w+b*4;c.h=h+b*4;return c};shH=sh(2*u,u);shV=sh(u,2*u);ready=true}
const put=(L,p)=>{const x=Math.max(0,p.X),y=Math.max(0,p.Y),w=Math.min(W,p.X+p.w)-x,h=Math.min(H,p.Y+p.h)-y;cx.drawImage(L,x*D,y*D,w*D,h*D,x,y,w,h)};
const fly=(L,p,t)=>{const e=ease(t),q=1-e,S=p.flat?shH:shV,s=1+q*.55,lift=q*u*3.1;cx.save();cx.globalAlpha=cl(t*3.2)*.95;cx.translate(p.mx+q*u*.5,p.my+q*u*.9);cx.rotate(p.spin*q);cx.scale(1+q*.3,1+q*.3);cx.drawImage(S,-p.w/2-S.b,-p.h/2-S.b,S.w,S.h);cx.restore();
 cx.save();cx.globalAlpha=cl(t*4);cx.translate(p.mx,p.my-lift);cx.rotate(p.spin*q);cx.scale(s,s);const th=Math.min(1,q*2.4)*u*.2;if(th>.5){cx.fillStyle='#2b2826';cx.fillRect(-p.w/2+1,-p.h/2+1+th,p.w-2,p.h-2)}
 const x=Math.max(0,p.X),y=Math.max(0,p.Y),w=Math.min(W,p.X+p.w)-x,h=Math.min(H,p.Y+p.h)-y;cx.drawImage(L,x*D,y*D,w*D,h*D,x-p.mx,y-p.my,w,h);cx.restore()};
const DAY=.5,HOLD=.585,EVE=.87,win=.17;
function draw(){if(!ready)return;const p=prog;cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,W,H);const all=p>=DAY,air=[];
 if(all){cx.drawImage(A,0,0,W,H)}
 else{const q=cl((p-.012)/(DAY-.012));for(const o of P){let t;if(o.pan&&o.k<0)t=1;else if(o.k<0)t=cl((intro-(1-o.i)*.62)/.38);else t=cl((q-o.k*(1-win))/win);if(t>=1)put(A,o);else if(t>0)air.push([A,o,t])}}
 const cA=cl((p-DAY+.03)/.05);if(cA>0&&all){cx.globalAlpha=cA;cx.drawImage(A2,0,0,W,H);cx.globalAlpha=1}
 if(p>HOLD&&(later(),B)){const q=cl((p-HOLD)/(EVE-HOLD));if(q>=1)cx.drawImage(B,0,0,W,H);else for(const o of P){const t=cl((q-(o.n*.94+o.j*.06)*(1-win*1.3))/(win*1.3));if(t>=1)put(B,o);else if(t>0)air.push([B,o,t])}
  const cB=cl((p-EVE+.005)/.05);if(cB>0&&q>=1){cx.globalAlpha=cB;cx.drawImage(B2,0,0,W,H);cx.globalAlpha=1}}
 air.sort((x,y)=>y[2]-x[2]);for(const a of air)fly(...a)}
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
const S={p:0};
gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#top',start:'top top',end:'bottom bottom',scrub:.35,invalidateOnRefresh:true}})
 .to(S,{p:1,duration:1,onUpdate(){prog=S.p;draw()}},0)
 .to(h1,{opacity:0,duration:.09},.17)
 .to(panel,{autoAlpha:0,duration:.03},HOLD).fromTo(night,{autoAlpha:0},{autoAlpha:1,duration:.05},innerWidth<=innerHeight?.68:.70);
const start=()=>{build();gsap.to({v:0},{v:1,duration:1.25,ease:'power1.out',onUpdate(){intro=this.targets()[0].v;draw()},onComplete(){(window.requestIdleCallback||setTimeout)(()=>{eve.loading='eager';eve.decode().catch(()=>{}).then(()=>{later();draw()})},{timeout:1500})}})};
Promise.all([day].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}).concat(document.fonts.ready)).then(()=>{start();ScrollTrigger.refresh()});
let ow=innerWidth,oh=innerHeight,to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>{if(innerWidth!==ow||Math.abs(innerHeight-oh)>130){ow=innerWidth;oh=innerHeight;build();later();draw()}},160)});
// anything the keyboard reaches in here is on screen when it is reached
panel.addEventListener('focusin',()=>{if(prog>HOLD)scrollTo({top:0,behavior:'instant'})});
});
