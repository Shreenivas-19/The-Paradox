
'use strict';
const Stage=(()=>{
 const back=document.querySelector('#back'),c=document.querySelector('#particles'),ctx=c.getContext('2d');
 const palette=['#ffbd9e','#9fe3dc','#ffc292','#f2a8bf','#f5cf92','#ffce9f','#f5ba8f','#a0daef','#ffaeb3','#9fe7f6'];
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 let prefs,active=true,low=false,mode,x=-999,y=-999,stars=[],sparks=[],accent=palette[0],last=0,key,pair=['threshold','shore'];
 const tracks={},sfx={};
 function resize(){
   const d=low?1:Math.min(devicePixelRatio,1.55);
   c.width=innerWidth*d;c.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);
   stars=Array.from({length:low?35:Math.min(185,Math.ceil(innerWidth/8))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,v:3+Math.random()*20,p:Math.random()*6.28,r:Math.random()**2*1.4+.4}))
 }
 function animate(t){
   requestAnimationFrame(animate);if(!active||document.hidden||t-last<(low?44:20))return;
   let dt=Math.min(.07,(t-last)/1000);last=t;
   ctx.clearRect(0,0,innerWidth,innerHeight);ctx.fillStyle=accent;
   const rain=mode==='rain',r=Math.min(innerWidth*.163,innerHeight*.28);
   for(const [i,p] of stars.entries()){
     let a=p.x,b=p.y,k=t*.0006+p.p;
     if(mode==='gate'&&i%3===0&&innerWidth>850){
       const theta=p.p+t*p.v*.000004;
       a=innerWidth*.704+Math.cos(theta)*(r+20*Math.cos(k));b=innerHeight*.49+Math.sin(theta)*(r+20*Math.cos(k))
     }else{
       p.x=(p.x+dt*(rain?-33:Math.sin(k)*9)+innerWidth)%innerWidth;
       p.y=(p.y+(rain?12:-1)*dt*p.v+innerHeight)%innerHeight
     }
     let dx=a-x,dy=b-y,dist=Math.hypot(dx,dy);
     if(dist<150){a+=dx*(1-dist/150)*.63;b+=dy*(1-dist/150)*.63}
     ctx.globalAlpha=(.48+.37*Math.sin(k*1.8))*(a<.45*innerWidth?.29:1);
     if(rain){ctx.strokeStyle='#edefff';ctx.globalAlpha*=.27;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a-3,b+p.v);ctx.stroke()}
     else{ctx.beginPath();ctx.arc(a,b,p.r,0,7);ctx.fill();if(p.r>1.25){ctx.globalAlpha*=.15;ctx.beginPath();ctx.arc(a,b,p.r*2.8,0,7);ctx.fill()}}
   }
   for(let j=sparks.length-1;j>=0;j--){let p=sparks[j];if((p.life-=dt)<=0){sparks.splice(j,1);continue}
    ctx.globalAlpha=Math.min(1,p.life);p.x+=p.dx*dt;p.y+=p.dy*dt;ctx.fillRect(p.x,p.y,2,2)}
   ctx.globalAlpha=1
 }
 function burst(backward=false){
   if(!active)return;
   for(let j=0;j<(low?20:75);j++){const a=Math.random()*7,s=Math.random()*190+30,dx=s*Math.cos(a),dy=s*Math.sin(a);
    sparks.push({x:innerWidth*.7+(backward?dx:0),y:innerHeight*.48+(backward?dy:0),dx:backward?-dx:dx,dy:backward?-dy:dy,life:Math.random()+.35})}
   if(!low)back.animate([{filter:'none',transform:'none'},{filter:'hue-rotate(28deg) blur(2px) saturate(1.35)',transform:'scale(1.05) skew(-1deg)'},{filter:'none',transform:'none'}],{duration:750,easing:'ease-out'})
 }
 function mix(){
  if(!prefs)return;
  pair.forEach((file,i)=>{
    let el=tracks[i];const volume=i?prefs.ambient*.006:prefs.music*.0067;
    if(!prefs.sound||document.hidden||!volume){if(el){clearInterval(el.fade);el.pause()}return}
    if(!el||el.dataset.name!==file){
      if(el){const old=el;clearInterval(old.fade);old.fade=setInterval(()=>{if(old.volume<.035){old.pause();clearInterval(old.fade)}else old.volume-=.03},50)}
      el=tracks[i]=new Audio('sound/'+file+'.mp3');el.dataset.name=file;el.volume=0;el.loop=true
    }
    clearInterval(el.fade);el.play().catch(()=>{});
    el.fade=setInterval(()=>{const d=volume-el.volume;if(Math.abs(d)<.019){el.volume=volume;clearInterval(el.fade)}else el.volume+=.016*Math.sign(d)},50)
  })
 }
 function cue(k='decision'){
   if(!prefs.sound||!prefs.effects)return;
   const el=sfx[k]??=new Audio('sound/'+k+'.mp3');el.volume=prefs.effects/100;el.currentTime=0;el.play().catch(()=>{})
 }
 function setup(settings){
   prefs=settings;active=prefs.motion==='full'||(prefs.motion==='auto'&&!media.matches);
   low=prefs.quality==='low'||(prefs.quality==='auto'&&(innerWidth<750||navigator.hardwareConcurrency<=4));
   document.body.classList.toggle('still',!active);document.body.classList.toggle('low',low);resize();mix()
 }
 function paint(page,s,d){
    const k=d.path.length,gate=page==='play'&&s.id===1&&!k;
    const pic=page==='play'?(gate?'gate':s.id):page==='explore'?'ice':page==='journal'?19:4;
    accent=page==='play'?palette[s.group]:'#ffc2a5';
    document.documentElement.style.setProperty('--accent',accent);
    document.body.dataset.page=page;document.body.dataset.scene=gate?'gate':'standard';
    document.body.dataset.choice=k?d.path[Math.min(k-1,1)]+1:0;
    mode=page!=='play'?'space':gate?'gate':[7,9,10,11,23,35,39].includes(s.id)?'rain':'dust';
    const score=page==='play'?[0,1,0,3,2,0,1,3,2,1,2,1,1,2,3,0,2,1,1,0,0,2,2,1,3,2,0,3,0,2,1,3,3,1,1,1,0,3,2,0][s.id-1]:page==='journal'?1:0;
    pair=[['threshold','water','shadow','sky'][score],page!=='play'?'wind':mode==='rain'?'rain':[1,2,8,12,18,31,33].includes(s.id)?'shore':'wind'];
    if(key!==pic){
      key=pic;const img=new Image();img.alt='';img.className=gate?'portal':'portrait';
      img.onload=()=>{if(key!==pic)return;const old=[...back.children];back.append(img);setTimeout(()=>old.forEach(e=>e.remove()),active?820:0)};
      img.src='art/'+pic+'.webp'
    }
    mix()
 }
 addEventListener('resize',resize);addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY},{passive:true});
 document.addEventListener('visibilitychange',mix);media.addEventListener?.('change',()=>setup(prefs));requestAnimationFrame(animate);
 return {palette,setup,paint,burst,cue,mix,animated:()=>active,low:()=>low}
})();

