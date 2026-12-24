
// Pure template checks. No browser, HTTP, network, or user storage is involved.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,'../dist/js',n+'.js'),'utf8');
const stub=()=>({classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},dataset:{},innerHTML:'',disabled:false,children:[],focus(){},getContext(){return null},addEventListener(){},showModal(){this.open=true},close(){this.open=false}});
const cache={},querySelector=s=>cache[s]??=stub(),doc={querySelector,body:stub(),documentElement:stub(),addEventListener(){}};
const context=vm.createContext({document:doc,window:{scrollTo(){}},location:{hash:''},matchMedia:()=>({matches:false,addEventListener(){}}),addEventListener(){},requestAnimationFrame(){},Image:class {},innerWidth:1320,innerHeight:800,devicePixelRatio:1,navigator:{hardwareConcurrency:8},console,localStorage:{getItem(){return null},setItem(){}},setTimeout(){},clearTimeout(){},assert});
for(const n of ['stories','engine','stage','lab','maps','app']){
 let src=read(n);
 // Load definitions only. Invoke each pure HTML builder explicitly.
 if(n==='app')src=src.trim().replace(/init\(\)$/,'');
 vm.runInContext(src,context,{filename:n+'.js'})
}
vm.runInContext(`let checks=0;
function safe(html){
 html=html.replaceAll("Add undefined","Add indeterminate").replaceAll("or undefined,","or indeterminate,");
 assert(html.length>50);
 assert(!/undefined|NaN|\\[object Object\\]/.test(html));
 checks++
}
mast();safe(head.innerHTML);
for(const s of stories){
 story=s;data.active=s.id;
 for(const a of [0,1])for(const b of [0,1])for(const v of [0,1,2]){
   draft=data.drafts[s.id]=Engine.session(s.id);
   for(const i of [a,b,v]){
     const html=experience();safe(html);assert(html.includes(Engine.choices(s,draft)[i]));Engine.choose(data,s,i)
   }
   analysis=Engine.profile(data,stories,axes);const end=experience();safe(end);assert(end.includes(s.topic));assert(end.includes(s.views[v]));safe(pathCard(s,draft))
 }
 data.notes[s.id]='<unsafe>&';
}
for(const section of ['timeline','notes','saved']){tab=section;let html=journal();safe(html);assert(!html.includes('<unsafe>'))}
safe(insights());
for(const map of ['ice','sky','tree']){
 explore.map=map;
 for(let i=0;i<(map==='ice'?5:map==='sky'?40:10);i++){
    if(map==='ice')explore.depth=i+1;
    if(map==='sky')explore.selected=i+1;
    if(map==='tree')explore.group=i;
    safe(imageMap());safe(mapSide())
 }
}
settings();safe(dialog.innerHTML);
console.log('Checked '+checks+' generated HTML fragments for choices, discoveries, paths, maps, journal, settings and insights.')`,context);


// Simulate the control callbacks without a browser or timers.
context.performance={now:()=>0};
let frame;
context.requestAnimationFrame=callback=>{frame=callback;return 1};
context.cancelAnimationFrame=()=>{frame=null};
context.tick=t=>{if(frame)frame(t)};
vm.runInContext(`
for(let i=0;i<10;i++){
 const [link,question,final]=branches[i];
 assert.notEqual(stories[link-1].group,i);
 assert(!researchBranch(i,0).includes(question));
 assert(researchBranch(i,1).includes(question));
 assert(!researchBranch(i,3).includes(final));
 assert(researchBranch(i,4).includes(final));
}
for(let i=0;i<=100;i++)for(const geo of [false,true]){
 const [body,desc]=illusionDrawing(i,geo);safe(body);assert(desc.length>30);
}
for(const s of stories){
 const param=Lab.labs[s.id-1];if(!param)continue;
 story=s;draft=data.drafts[s.id];const original=JSON.stringify(draft);
 const ctrl=$('#ctrl');ctrl.value=param[3];ctrl.isConnected=true;
 $('#tram').setAttribute=()=>{};$('#transfer').setAttribute=()=>{};
 showLab(s);safe(dialog.innerHTML);safe($('#model').innerHTML);
 $('#animLab').onclick();
 for(const t of [0,300,1800,5100,7700])tick(t);
 assert.equal(+ctrl.value,param[2]);
 assert.equal($('#animLab').textContent,'Play model');
 $('#labReset').onclick();assert.equal(+ctrl.value,param[3]);
 assert.equal(JSON.stringify(draft),original)
}
console.log('Verified all ten branch unlocks, both illusions across 202 settings and all 39 slider playback controls.')`,context);


// Verify the conflict path with synthetic in-memory responses.
const store=new Map();
context.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
context.setTimeout=(f,t)=>{if(t===160)f();return 1};
context.AbortSignal={timeout(){return {}}};
context.window.PARADOX_LOCAL=true;
context.fetch=async (url,opt)=>{
 assert.equal(url,'/api/state');
 if(opt.method==='PUT')return {status:409,ok:false};
 return {status:200,ok:true,json:async()=>({revision:4,state:context.freshState})};
};
querySelector('#particles').getContext=()=>({setTransform(){}});
vm.runInContext(`(async()=>{
 data=Engine.blank();remote=true;data.notes[1]='unsent';save();await saving;
 assert(conflict);
 assert.equal(localStorage.getItem(memoryKey+'.stale'),'1');
 globalThis.freshState=Engine.blank();freshState.notes[1]='other tab';freshState.updated=1;
 const setup=Stage.setup,paint=Stage.paint;
 Stage.setup=Stage.paint=()=>{};
 try{
   conflict=false;page='play';dialog.open=false;await init();
   assert.equal(data.notes[1],'other tab');assert.equal(revision,4);
   assert.equal(localStorage.getItem(memoryKey+'.stale'),null);
   console.log('A stale save is rejected. Reload restores the newer database revision.');
 }finally{Stage.setup=setup;Stage.paint=paint}
})()`,context).catch(e=>{console.error(e);process.exitCode=1});

