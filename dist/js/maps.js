
'use strict';
const explore={map:'ice',depth:1,group:0,selected:1,query:''};
const depths=['The surface','Shallow waters','Twilight zone','Midnight zone','The abyss'];
const depthInfo=['Familiar choices with surprising consequences.','Everyday intuitions start to pull in different directions.','Look beneath behaviour, language and formal rules.','Imagine new worlds and compare rival explanations.','Question the assumptions behind reality and logic itself.'];
const domains=['Reality & identity','Knowledge & skepticism','Moral philosophy','Mind & consciousness','Meaning & free will','Faith & doubt','Logic & mathematics','Society & justice','Love & human nature','Technology & the future'];
const graphic=(v,body)=>`<svg viewBox="${v}" aria-hidden="true" fill="none" stroke="currentColor">${body}</svg>`;
function mapSide(){
  const {map,depth,group,selected}=explore,s=stories[selected-1];
  const list=map==='ice'?stories.filter(v=>v.depth===depth):map==='tree'?stories.filter(v=>v.group===group):[s,stories[s.link-1],...stories.filter(v=>v.link===s.id&&v.id!==s.link)];
  let name=map==='ice'?depths[depth-1]:map==='tree'?domains[group]:s.title;
  let sub=map==='ice'?depthInfo[depth-1]:map==='tree'?`${list.filter(v=>analysis.byID[v.id]).length} of 4 completed · Choose any point on this branch.`:'Choose a star to follow a related question. Select a story below to start.';
  return `<h2>${name}</h2><p>${sub}</p>${list.map((x,i)=>`${map==='sky'&&i===1?'<span class="tag rel">Connected ideas</span>':''}${entry(x,`${analysis.byID[x.id]?'✓ Explored':data.drafts[x.id]?.path.length?'Resume':'Experiment '+num(x.id)} · ${topics[x.group]}`,'start:'+x.id,map==='sky'&&i?ib('node:'+x.id,'Focus on '+x.title,'lab'):'')}`).join('')}${map==='tree'?researchBranch(group,list.filter(v=>analysis.byID[v.id]).length):''}`
}
function imageMap(){
 const {map,depth,group,selected}=explore;
 if(map==='ice'){
   return `<div class="iceCanvas" aria-label="Explore by depth"><img src="art/ice.webp" alt="The glowing tip and submerged layers of an iceberg">
    ${depths.map((d,i)=>`<div class="depth ${i+1===depth?'lit':''}" style="top:${20+i*16}%">${btn('depth:'+(i+1),d,'','',`aria-pressed="${i+1===depth}"`)}</div>`).join('')}</div>`
 }
 if(map==='tree'){
   const coords=topics.map((_,i)=>[i%2?76:24,10+Math.floor(i/2)*18+(i%2?6:0)]);
   const lines=coords.map(([x,y],i)=>`<path d="M250,${y*6+95} C250,${y*6+26} ${x*5},${y*6+77} ${x*5},${y*6}" stroke="${i===group?'#ffc4a0':'#64536a'}" stroke-width="2"/>`).join('');
   const leaves=Array.from({length:110},(_,i)=>{let a=i*2.4,r=Math.sqrt(i)*18;return `<circle cx="${250+r*Math.cos(a)}" cy="${280+r*1.45*Math.sin(a)}" r="${i%3+1}" opacity="${.12+.08*(i%4)}" fill="${Stage.palette[i%10]}" stroke="none"/>`}).join('');
   return `<div class="branchCanvas">${graphic('0 0 500 600',leaves+`<path d="M250 600V100" stroke="#aa8c8c" stroke-width="2"/>`+lines)}
     ${coords.map(([x,y],i)=>`<button class="branch ${group===i?'lit':''}" style="left:${x}%;top:${y}%;--hue:${Stage.palette[i]}" data-act="branch:${i}">${topics[i]}<span>${stories.slice(i*4,i*4+4).map(s=>`<i class="${analysis.byID[s.id]?'found':''}"></i>`).join('')}</span></button>`).join('')}<div class="rootMark">${icon('shine',30)}</div></div>`
 }
 const points=stories.map((s,i)=>{
   let a=2*Math.PI*s.group/10-Math.PI/2+(i%4-1.5)*.079,r=[18,27,36,45][i%4];
   return [50+r*Math.cos(a),50+r*Math.sin(a)]
 });
 const lines=stories.map(s=>{
   let [x,y]=points[s.id-1],[a,b]=points[s.link-1],bright=s.id===selected||s.link===selected;
   return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${bright?'#ffd3b9':'#ada6cb'}" opacity="${bright?.94:.19}" stroke-width="${bright?.29:.18}"/>`
 }).join('');
 return `<div class="galaxy">${graphic('0 0 100 100',[18,27,36,45].map(r=>`<circle cx="50" cy="50" r="${r}" opacity=".11" stroke-width=".16" stroke-dasharray=".6 .8"/>`).join('')+lines)}
   <div class="starCore"></div>${points.map(([x,y],i)=>{
     const s=stories[i];
     return `<button data-act="node:${i+1}" title="${s.title}" aria-label="${s.title}" class="starNode ${selected===i+1?'lit':''} ${analysis.byID[i+1]?'found':''}" style="left:${x}%;top:${y}%;--hue:${Stage.palette[s.group]}"><i></i><span>${s.title}</span></button>`}).join('')}</div>`
}
function renderMap(){
 const {map,query}=explore;
 const title={ice:'Philosophy Iceberg',sky:'Philosophical Universe',tree:'Knowledge Tree'}[map].split(' ');
 let done=Object.keys(analysis.byID).length;
 main.innerHTML=`<div class="pageWrap atlas">
 <div class="row">${tag('Explore · '+done+' of 40 complete')}${btn('random','Surprise me','dice','minor')}</div>
 <h1>${title[0]} <em>${title[1]}</em></h1>
 <div class="row mapnav"><div class="seg">${[['ice','Iceberg','ice'],['sky','Universe','insights'],['tree','Tree','tree']].map(([k,name,ic])=>btn('map:'+k,name,ic,map===k?'active':'')).join('')}</div>
 <label class="searchBox">${icon('search')}<input id="search" type="search" value="${esc(query)}" aria-label="Search all experiments" placeholder="Search all 40 experiments"></label></div>
 <div id="mapArea"><div class="mapInner"><div id="artMap">${imageMap()}</div><div id="side" aria-live="polite">${mapSide()}</div></div></div><div id="results"></div></div>`;
 if(query)searchMap(query);
 if(map==='ice')$('#artMap').addEventListener('wheel',dive,{passive:false})
}
let diveTime=0;
function dive(e){
 if(Math.abs(e.deltaY)<12||!Stage.animated())return;
 const d=explore.depth+Math.sign(e.deltaY);
 if(d>5||d<1||$('#artMap').getBoundingClientRect().top>Math.max(105,innerHeight*.28))return;
 e.preventDefault();if(Date.now()-diveTime<450)return;
 diveTime=Date.now();mapAction('depth',String(d),true)
}
function mapAction(action,k,wheel=false){
 if(page!=='explore')return;
 const n=Number(k);
 if(action==='random'){
   let pool=stories.filter(s=>!analysis.byID[s.id]);
   if(!pool.length)pool=stories;
   play(pool[Math.floor(Math.random()*pool.length)].id);return
 }
 if(action==='map'){if(k==='tree')explore.group=story.group;if(k==='sky')explore.selected=story.id;explore.map=k;explore.query='';Stage.cue();render(false);return}
 if(action==='depth')explore.depth=n;
 else if(action==='node')explore.selected=n;
 else if(action==='branch')explore.group=n;
 else return;
 Stage.cue();
 const art=$('#artMap');art.innerHTML=imageMap();$('#side').innerHTML=mapSide();
 if(Stage.animated())$('#side').animate([{opacity:.25,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:300});
 const current=art.querySelector('[data-act="'+action+':'+k+'"]');if(current&&!wheel)current.focus({preventScroll:true});
 if(!wheel&&innerWidth<861)$('#side').scrollIntoView({behavior:Stage.animated()?'smooth':'instant',block:'start'})
}
function searchMap(q){
 explore.query=q;const val=q.trim().toLowerCase();$('#mapArea').hidden=!!val;
 const list=stories.filter(s=>[s.title,s.topic,s.intro,s.trap,s.idea,domains[s.group],topics[s.group],s.question].join(' ').toLowerCase().includes(val));
 $('#results').innerHTML=!val?'':`<h3>${list.length} ${list.length===1?'match':'matches'}</h3>${list.map(s=>entry(s,topics[s.group]+' · '+s.topic)).join('')||'<p>Try identity, ethics or free will.</p>'}`
}
// Turn a projected (2,3) torus knot with pointer or keyboard.
function sculpture(canvas){
 const ctx=canvas.getContext('2d');if(!ctx)return;
 let yaw=.2,tilt=.3,drag=false,x=0,y=0,last=0;
 const mesh=[],count=Stage.low()?135:230;
 const dot=(t,u)=>{const r=1.6+.71*Math.cos(3*t)+.19*Math.cos(u);return [r*Math.cos(2*t),r*Math.sin(2*t),.86*Math.sin(t*3)+.19*Math.sin(u)]};
 for(let i=0;i<count;i++)for(let j=0;j<14;j++){
   let t=i*Math.PI*2/count,u=j*Math.PI/7,h=Math.PI*2/count,b=Math.PI/7;
   mesh.push([dot(t,u),dot(t+h,u),dot(t+h,u+b),dot(t,u+b)])
 }
 function draw(){
   ctx.clearRect(0,0,680,480);
   const c=Math.cos(yaw),s=Math.sin(yaw),k=Math.cos(tilt),l=Math.sin(tilt);
   const project=([x,y,z])=>{
     let a=x*c+z*s,b=z*c-x*s,v=y*k-l*b,w=y*l+k*b,m=730/(8.8-w);
     return [340+m*a,240+m*v,w]
   };
   const polygons=mesh.map(p=>p.map(project)).sort((a,b)=>a[0][2]-b[0][2]);
   for(const p of polygons){
      let [a,b,,d]=p,z=a[2],shine=Math.abs((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]));
      const color=30+z*8+Math.min(37,shine*.42);
      ctx.beginPath();p.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle='hsl('+(z<-.25?246:22)+' 48% '+color+'%)';ctx.fill();ctx.strokeStyle='#15122884';ctx.lineWidth=.65;ctx.stroke()
   }
 }
 function frame(t){
   if(!canvas.isConnected)return;
   if(!document.hidden&&!drag&&t-last>(Stage.low()?74:46)){yaw+=.009;tilt+=.004;draw();last=t}
   if(Stage.animated())requestAnimationFrame(frame)
 }
 canvas.onpointerdown=e=>{drag=true;x=e.clientX;y=e.clientY;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-x)*.012;tilt+=(e.clientY-y)*.012;x=e.clientX;y=e.clientY;draw()};
 canvas.onpointercancel=canvas.onpointerup=()=>drag=false;
 canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=(e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0);tilt+=(e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0);draw()}};
 draw();if(Stage.animated())requestAnimationFrame(frame)
}


// Completing a story grows a branch with a linked problem in another field.
// Finishing all four reveals a synthesis question that draws on the whole branch.
const branches=[
 [35,'If taking away memories changes a person, could replacing them count as a form of travel?','Imagine two people inherit the same life. Which promises, debts and relationships can they both inherit? Decide where the comparison with a repaired ship breaks down.'],
 [38,'If every detector agrees, who gets to decide what the pattern means?','The villagers have lamps, the scientist has swans and you have a clock. Design a test that can tell a reliable source from a lucky one. Would it work inside the glass tank?'],
 [39,'Should the rule change when you have to program it before meeting anyone at risk?','Write a rescue rule a stranger could apply. Now give that stranger your sister, your shoes and a chance to lie. Which exception would you be willing to announce in public?'],
 [37,'Would a machine need to feel a colour before its report could count as understanding?','Imagine Mary splits into two minds just before seeing red. One learns the word and the other feels the colour. What must pass between them before either can explain red?'],
 [33,'Would a meaningful life still count if you discovered that every detail was designed for you?','Would you freely repeat one unrecorded day forever if you could predict every detail of it? Compare the stone, the empty theatre, the orchard and the oracle.'],
 [11,'Could an authority make a lie good by commanding it, or would it need a reason?','Two communities receive opposite commands after the same flood. Each has prayed through years of silence. What evidence could change the mind of a fair observer from either side?'],
 [32,'If each person ranks three options consistently, must the whole city have one ranking?','A hotel lists all and only guests who say the list leaves them out. Can the clerk repair the rule by adding rooms? Which part of the problem actually depends on infinity?'],
 [10,'What happens to equal shares when one person is someone you love?','Allocate a lake among ten families before learning which family built the boats. Let them vote on the rules. Who should set the order of proposals?'],
 [1,'Would you know someone you loved if two people remembered your life together?','A partner forgets a painful day, takes a potion and falls in love again. Would you tell them what happened if the truth might undo their happiness? What would a good friend do?'],
 [20,'Does a perfectly predictable choice still belong to the person making it?','A machine steers the generation ship. It predicts every accident, reports distress and claims the voyage is simulated. Which claim should the crew test before giving it a vote?']
];
function researchBranch(group,done){
 const [other,question,final]=branches[group],s=stories[other-1];
 if(!done)return `<div class="offshoot"><small>Branch challenge</small><p>Complete one reflection here to unlock a question from another field.</p></div>`;
 return `<div class="offshoot"><small>${analysis.byID[other]?'Connection explored':'Connection unlocked'} · ${topics[s.group]}</small><p>${question}</p>${btn('start:'+other,s.title,'shine','textlink')}</div>`+
   (done===4?`<div class="offshoot"><small>Branch complete · One last question</small><p>${final}</p>${btn('readnote:'+(group*4+1),'Reflect in the first story’s journal','quill','quiet')}</div>`:
    `<p class="grow"><small>Complete all four reflections to unlock the final question.</small></p>`)
}

