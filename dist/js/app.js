
'use strict';
const $=(s,scope=document)=>scope.querySelector(s),main=$('#main'),head=$('#mast'),dialog=$('#sheet');
const paths={
 play:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 explore:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M16 8l-2.3 5.7L8 16l2.3-5.7z',
 journal:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 insights:'M4 4c4-4 20 12 16 16S0 8 4 4ZM20 4c4 4-12 20-16 16S16 0 20 4ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 muted:'M11 4 5.8 9H2v6h3.8l5.2 5zM16 9l6 6m0-6-6 6',
 audio:'M11 4 5.8 9H2v6h3.8l5.2 5zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-11-5v5h5',
 smaller:'M9 4v5H4m11-5v5h5m-5 11v-5h5m-16 0h5v5',
 settings:'M3 7h9m4 0h5M3 17h4m4 0h10M16.5 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M11.5 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 portal:'M20 12a8 10 0 1 1-16 0 8 10 0 1 1 16 0M16 12a4 7 0 1 1-8 0 4 7 0 1 1 8 0M12 8v8',
 walk:'M15 4a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 1 1 3.2 0M6 13V9.5l5-2 3 4 4 1m-7-5-1.4 6.2L15 17l1 5m-7-7-1.3 3.5L4 21',
 save:'M6 3h12v18l-6-4-6 4z',saved:'M6 3h12v18l-6-4-6 4z',
 rewind:'M4 4v6h6M4 10a8.5 8.5 0 1 1 .5 6',close:'M6 6l12 12M18 6 6 18',
 lab:'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5',
 quill:'M4 17 17 4q3-2 4 2L8 20l-5 1zM14 7l4 4M12 21h9',
 shine:'M11.5 1c.5 7.5 2.5 10 10.5 11-8 .8-10 3-10.5 11C11 15 8.5 12.8 1 12c7.5-1 10-3.5 10.5-11Z',
 check:'M4 12l5 5 11-11', tree:'M12 18V6M5 16v-4h14v4M10 3h4v4h-4zM3 16h4v4H3zm14 0h4v4h-4z',
 ice:'M1 12h22M4 12l5-7 2 2 4-5 6 10M4 15l6 7 3-5 3 2 4-4',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 clock:'M4 3v5h5M4 8a9 9 0 1 1 0 8M12 7v5l4 2',
 dice:'M4 3h16v18H4zM8 8h1m6 8h1m-5-4h1',plus:'M5 12h14m-7-7v14',minus:'M5 12h14'
};
const icon=(n,w=19)=>`<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" width="${w}" height="${w}" fill="${['shine','saved'].includes(n)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(a,t,i='',c='',more='')=>`<button type="button" data-act="${a}" class="${c}" ${more}>${i?icon(i):''}${t}</button>`;
const ib=(a,t,i,c='')=>btn(a,'',i,'icon '+c,`aria-label="${esc(t)}" title="${esc(t)}"`);
const tag=t=>`<span class="tag">${icon('shine',16)}${t}</span>`;
const num=n=>String(n).padStart(2,'0');
const day=t=>new Date(t).toLocaleString('en-IN',{month:'short',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'});
let data=Engine.blank(),page='play',story,draft,analysis,tab='timeline',mode='',pending,noteId,remote=false,revision=0,localOK=true,conflict=false,toastT,saveT,saving=Promise.resolve();
const memoryKey='paradox.v1';
function toast(text){
 const el=$('#toast');clearTimeout(toastT);el.textContent=text;el.classList.add('up');toastT=setTimeout(()=>{el.textContent='';el.classList.remove('up')},3000)
}
function save(){
 data.updated=Date.now();const body=JSON.stringify(data);
 try{localStorage.setItem(memoryKey,body)}catch{localOK=false;toast('Storage unavailable. Export a copy in Settings.')}
 if(!remote||conflict)return;
 clearTimeout(saveT);
 saveT=setTimeout(()=>{saving=saving.then(async()=>{
   if(conflict)return;
   const res=await fetch('/api/state',{method:'PUT',headers:{'Content-Type':'application/json','X-Paradox':'1','If-Match':String(revision)},body,keepalive:body.length<19000});
   if(res.status===409){conflict=true;try{localStorage.setItem(memoryKey+'.stale','1')}catch{}toast('Another tab saved changes. Export your notes before reloading.');return}
   if(!res.ok)throw Error();revision=(await res.json()).revision;
 }).catch(()=>toast('Local server unavailable. Your browser has the latest copy.'))},160)
}
async function init(){
 try{const v=JSON.parse(localStorage.getItem(memoryKey));if(Engine.check(v))data=v}catch{localOK=false}
 if(window.PARADOX_LOCAL){
   try{
    const res=await fetch('/api/state',{cache:'no-store',headers:{'X-Paradox':'1'},signal:AbortSignal.timeout(4000)});
    if(!res.ok)throw Error();
    const db=await res.json();revision=db.revision;remote=true;
    let stale=false;
    try{stale=localStorage.getItem(memoryKey+'.stale')==='1'}catch{}
    if(db.state&&Engine.check(db.state)&&(stale||db.state.updated>=data.updated)){
     data=db.state;try{localStorage.setItem(memoryKey,JSON.stringify(data));localStorage.removeItem(memoryKey+'.stale')}catch{}
    }else if(data.updated)save()
   }catch{toast('Opening the browser copy. The database is unavailable.')}
 }
 Stage.setup(data.settings);
 const id=+(location.hash.match(/^#experiment-(\d+)$/)?.[1]);
 if(stories[id-1])data.active=id;
 render(false)
}
function mast(){
 const p=data.settings;
 head.innerHTML=`<button class="brand" data-act="page:play"><img src="mark.svg" alt="" width="37" height="37">The Paradox</button>
 <nav aria-label="Main">${[['play','Experiment'],['explore','Explore'],['insights','Insights'],['journal','Journal']].map(([key,n])=>btn('page:'+key,n,key,page===key?'selected':'',page===key?'aria-current="page"':'')).join('')}</nav>
 <div class="utilities">${ib('sound',p.sound?'Mute sound':'Enable sound',p.sound?'audio':'muted',p.sound?'on':'')}${document.fullscreenEnabled?ib('fullscreen',document.fullscreenElement?'Exit full screen':'Full screen',document.fullscreenElement?'smaller':'full','expand'):''}${ib('settings','Settings','settings')}</div>`
}
function render(move=true){
 if(dialog.open)closeSheet();
 story=stories[data.active-1];draft=data.drafts[data.active]??=Engine.session(story.id);analysis=Engine.profile(data,stories,axes);
 document.title=(page==='play'?story.title:page[0].toUpperCase()+page.slice(1))+' · The Paradox';
 mast();Stage.paint(page,story,draft);main.className=page;
 if(page==='play')main.innerHTML=experience();
 if(page==='explore')renderMap();
 if(page==='journal')main.innerHTML=journal();
 if(page==='insights'){main.innerHTML=insights();sculpture($('#sculpture'))}
 if(move){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function play(id,fresh=false){
 if(!stories[id-1])return;
 data.active=id;if(fresh)data.drafts[id]=Engine.session(id);
 page='play';save();render()
}
function toolsForStory(){
 const yes=data.saved.includes(story.id);
 return `${btn('lab','Scene lab','lab','quiet')}${btn('note','Add note','quill','quiet')}${ib('bookmark',yes?'Remove bookmark':'Bookmark experiment',yes?'saved':'save',yes?'on':'')}`
}
function progress(k){
 return `<div class="stepper" aria-label="Step ${Math.min(k+1,3)} of 3">${['Choice','Consequence','Reflection'].map((t,i)=>btn('return:'+i,'<i></i>'+t,'',i===k?'now':i<k?'done':'',i>=k?'disabled':'')).join('<span></span>')}</div>`
}
function experience(){
 const s=story,k=draft.path.length,[t,q]=Engine.step(s,draft);
 const title=k===0?[s.head,s.tail]:k===1?(s.id===1?['Two of','a Kind']:['The','Consequence']):['Your','Reflection'];
 let body;
 if(k<3){
  const choices=Engine.choices(s,draft).map((l,i)=>btn('choose:'+i,l,k===0&&s.id===1?(i?'walk':'portal'):'','choice '+(!i&&k===0?'primary':''))).join('');
  body=`<div class="kicker"><i></i> Experiment ${num(s.id)} <small>/ 40</small> <b></b> ${topics[s.group]}</div>
    <h1 class="${k?'follow':''}">${title[0]} <em>${title[1]}</em></h1>
    ${k?`<div class="replayline">${btn('back','Rewind','rewind','quiet')}<span>${k===1?s.actions[draft.path[0]]:s.branches[draft.path[0]][2+draft.path[1]]}</span></div>`:`<div class="place">${icon('pin',17)}${s.place} <i></i> ${icon('time',16)}${s.time}</div>`}
    <p class="intro">${t}</p><h2 class="question">${q}</h2>
    <div class="answers ${k===2?'last':''}">${choices}</div>
    ${k===2?`<p class="privacy">Your answer adds a dated entry to your journal. You can revisit it anytime.</p>`:''}`;
 }else{
   const pair=analysis.pairs.find(p=>p.a.id===s.id||p.b.id===s.id);
   const next=stories.slice(s.id).concat(stories.slice(0,s.id)).find(n=>!analysis.byID[n.id]);
   body=`<div class="kicker"><i></i> Discovery <b></b> ${num(s.id)} / 40</div><h1 class="result">${s.topic}</h1>
   <div class="position">${icon('shine')}<span>${s.views[draft.path[2]]}</span></div><p class="intro">${s.idea}</p>
   <div class="challenge"><small>Reasoning check &nbsp; / &nbsp; ${s.trap}</small><p>${s.check}</p></div>
   <div class="answers">${btn(next?'start:'+next.id:'page:insights',next?'Next experiment':'Review insights','','primary')}${btn('note','Write a reflection','quill')}</div>
   <div class="more">${btn('again','Replay','rewind','quiet')}${btn('path','My choices','clock','quiet')}<a href="https://plato.stanford.edu/entries/${s.read}/" target="_blank" rel="noopener noreferrer">Further reading</a></div>
   ${pair?btn('tension:'+pair.key,'Compare two of your views','insights','insightLink'):''}
   <div class="linked">Connected idea ${btn('start:'+s.link,stories[s.link-1].title,'','textlink')}</div>`;
 }
 return `<section class="scene"><article class="copy stage${k}">${body}</article><footer id="controls">${progress(k)}<div class="sceneTools">${toolsForStory()}</div></footer></section>`
}
function openSheet(title,body,which='panel',extra=''){
 mode=which;dialog.className=extra;dialog.innerHTML=`<div class="sheetTop"><h2 id="sheetTitle">${title}</h2>${ib('close','Close','close')}</div>${body}`;
 if(!dialog.open)dialog.showModal();
 document.body.classList.add('modal');dialog.scrollTop=0
}
function closeSheet(){dialog.close();document.body.classList.remove('modal');mode=''}
function note(id=story.id){
 noteId=id;openSheet('Journal',`<div class="noteHead">${stories[id-1].title}</div><label for="note">What shaped your choice? What might change your mind?</label><textarea id="note" rows="7" maxlength="5000" placeholder="Write a private reflection…">${esc(data.notes[id]||'')}</textarea><div class="row"><small id="savedNote">Saves as you type on this device</small>${btn('close','Done','check','primary')}</div>`,'note');$('#note').focus()
}
function pathCard(s,r){
 const [a,b,v]=r.path;
 return `<div class="recap"><small>First instinct</small><p>${s.actions[r.first]}</p>${a!==r.first?`<small>After rewinding</small><p>${s.actions[a]}</p>`:''}<small>${s.branches[a][1]}</small><p>${s.branches[a][b+2]}</p><small>What happened</small><p>${s.branches[a][b+4]}</p><small>${s.question}</small><p>${s.views[v]}</p></div>`
}
function settings(){
 const p=data.settings;
 const select=(label,name,opts)=>`<label class="row">${label}<select data-pref="${name}">${opts.map(([v,t])=>`<option value="${v}" ${p[name]===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
 openSheet('Settings',`<div class="prefs">
 <div class="row">Sound ${btn('sound',p.sound?'On':'Off',p.sound?'audio':'muted','minor')}</div>
 ${['music','ambient','effects'].map((n,i)=>`<label class="row">${['Music','Environment','Effects'][i]}<input type="range" data-pref="${n}" value="${p[n]}" min="0" max="100"><output>${p[n]}%</output></label>`).join('')}
 ${select('Motion','motion',[['auto','Device setting'],['full','Cinematic'],['reduced','Reduced']])}
 ${select('Graphics','quality',[['auto','Automatic'],['low','Light'],['high','High']])}
 <hr><h3>Your data</h3><p>${remote?'Saved in this browser and the local Python database.':localOK?'Saved in this browser on this device.':'Storage is unavailable. Export before leaving.'} Export a backup to move your journal between devices.</p>
 <div class="row">${btn('export','Export JSON')}${btn('import','Import backup')}<input type="file" accept=".json,application/json" id="file" hidden></div>
 <div class="row">${btn('about','About & controls','','quiet')}${btn('reset','Clear my data','','quiet erase')}</div></div>`,'prefs')
}
function download(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='the-paradox-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
async function restore(file){
 if(!file)return;
 try{
   if(file.size>5*1024*1024)throw Error();
   const imported=JSON.parse(await file.text());if(!Engine.check(imported))throw Error();
   pending=imported;openSheet('Restore this backup?',`<p>Replace your current progress and journal with ${imported.runs.length} completed visits and ${Object.keys(imported.notes).length} notes?</p><div class="row">${btn('settings','Cancel')}${btn('replace','Restore backup','','primary')}</div>`)
 }catch{openSheet('Couldn’t load this file',`<p>Choose a valid Paradox JSON backup under 5 MB. Your current data is unchanged.</p>${btn('settings','Back to settings')}`)}
}


function entry(s,info,cmd='start:'+s.id,aside=''){
 return `<div class="entry"><button data-act="${cmd}"><img src="art/${s.id}.webp" alt="" loading="lazy"><span><small>${info}</small><strong>${s.title}</strong></span></button>${aside}</div>`
}
function journal(){
 let content='';
 if(tab==='timeline'){
   const previous={};
   content=data.runs.map((r,i)=>{
      const s=stories[r.id-1],past=previous[r.id];previous[r.id]=r;
      return entry(s,day(r.at)+(past?(past.path[2]!==r.path[2]?' · View changed':' · Revisited'):''),'history:'+i,`<p class="entrySide">${s.views[r.path[2]]}</p>`)
   }).reverse().join('')
 }
 if(tab==='saved')content=data.saved.map(id=>entry(stories[id-1],topics[stories[id-1].group],'start:'+id,ib('unsave:'+id,'Remove bookmark','saved','on'))).join('');
 if(tab==='notes')content=Object.keys(data.notes).map(id=>entry(stories[id-1],esc(data.notes[id].slice(0,90)),'readnote:'+id,ib('readnote:'+id,'Edit reflection','quill'))).join('');
 if(!content)content=`<div class="empty">${icon(tab==='saved'?'save':tab==='notes'?'quill':'journal',38)}<h3>${{timeline:'Your story starts with a choice',saved:'Keep a question close',notes:'A little room to think'}[tab]}</h3><p>${{timeline:'Complete a reflection to add your first entry.',saved:'Tap the bookmark in any experiment to find it here.',notes:'Use Add note in an experiment to write a private note.'}[tab]}</p>${btn('page:play','Return to experiment','','primary')}</div>`;
 return `<div class="pageWrap narrow">${tag('Personal archive')}<h1>My <em>Journal</em></h1>
 <div class="seg">${[['timeline','Timeline',data.runs.length],['notes','Notes',Object.keys(data.notes).length],['saved','Saved',data.saved.length]].map(([k,n,l])=>btn('tab:'+k,n+' '+l,'',k===tab?'active':'')).join('')}</div>
 <div class="entries">${content}</div></div>`
}
function insights(){
 const done=Object.keys(analysis.byID).length;
 const resolved=Object.values(analysis.byID).filter(r=>r.path[2]<2).length,mixed=analysis.pairs;
 const cards=analysis.rows.map(([left,right,unknown],i)=>{
   const [label,a,b]=axes[i],n=left.length+right.length;
   if(!(n+unknown.length))return '';
   return `<div class="axis"><div class="row"><h3>${label}</h3>${btn('axis:'+i,'See choices','','textlink')}</div>
   <div class="track"><div style="width:${n?100*left.length/n:0}%"></div><div style="width:${n?100*right.length/n:0}%"></div></div>
   <div class="ends"><span>${a} · ${left.length}</span><span>${b} · ${right.length}</span></div>${unknown.length?`<small>Unsure · ${unknown.length}</small>`:''}</div>`
 }).join('');
 return `<div class="pageWrap mind"><div class="mindHead"><div>${tag('Insights')}<h1>Your <em>worldview</em></h1><p>${done?`Your latest reflection in each experiment shapes this portrait. ${resolved} of ${done} reflections express a preference. Uncertain answers stay separate.`:'Complete your first experiment to see which ideas guide your choices. Turn the sculpture to explore its shape.'}</p>
 <div class="illusions">${btn('illusion:0','One shade of grey','shine')}${btn('illusion:1','The impossible stack','play')}</div>
 <div class="summary"><span><b>${done} / 40</b>Explored</span><span><b>${mixed.length}</b>Contrasts</span><span><b>${data.runs.length-done}</b>Revisits</span></div></div><canvas id="sculpture" width="680" height="480" role="img" aria-label="Rotating three-dimensional torus knot. Drag to turn." tabindex="0"></canvas></div>
 ${done?`<h2>Patterns in your answers</h2><p>Each bar counts stated preferences. Use these prompts for self-reflection. They cannot diagnose a cognitive bias.</p><div class="axes">${cards}</div>
 <h2>Possible tensions</h2><p>${mixed.length?'Different situations can justify different choices. Compare the statements and record your reasoning.':'Contrasts appear when your answers lean in different directions on the same theme.'}</p>
 <div class="pairs">${mixed.map(p=>btn('tension:'+p.key,`<span><small>${axes[p.axis][0]}${data.contexts[p.key]?' · Reflection saved':''}</small>${stories[p.a.id-1].title} &amp; ${stories[p.b.id-1].title}</span>`,'insights')).join('')}</div>
 <h2>Reasoning checks</h2><p>Consider whether these traps affected your decisions.</p>
 ${Object.values(analysis.byID).map(r=>{const s=stories[r.id-1];return `<details><summary>${s.trap} <small>${s.title}</small></summary><p>${s.check}</p>${btn('start:'+s.id,'Review experiment','','textlink')}</details>`}).join('')}`:
 `<div class="empty">${btn('page:play','Continue experiment','','primary')}</div>`}</div>`
}
function compare(key){
 const p=analysis.pairs.find(p=>p.key===key);if(!p)return;
 Stage.burst();
 openSheet('A possible tension',`<p>Both answers touch on ${axes[p.axis][0].toLowerCase()}. What changed between these situations?</p>${[p.a,p.b].map(r=>{
    const s=stories[r.id-1];return `<div class="compare"><small>${s.title}</small><p>${s.question}</p><strong>${s.views[r.path[2]]}</strong>${btn('start:'+r.id,'Revisit','','textlink')}</div>`
 }).join('')}<label for="context">How do the two views fit together?</label><textarea maxlength="1500" data-key="${key}" id="context" rows="3">${esc(data.contexts[key]||'')}</textarea><div class="row"><small>Saved in Insights</small>${btn('close','Done','check','primary')}</div>`,'context')
}
function act(a){
 const [cmd,key]=a.split(':'),n=Number(key);
 switch(cmd){
 case 'page':page=key;render();break;
 case 'start':play(n);break;
 case 'fresh':play(n,true);break;
 case 'choose':{
    const before=draft.path.length;if(before>=3)return;
    Engine.choose(data,story,n);save();Stage.cue(before===2?'discovery':'decision');Stage.burst();render();break
 }
 case 'return':case 'back':
    draft.path.length=cmd==='back'?Math.max(0,draft.path.length-1):n;
    Stage.cue('reversal');Stage.burst(true);save();render();break;
 case 'again':Stage.cue('reversal');play(story.id,true);break;
 case 'bookmark':case 'unsave':{
    const id=n||story.id,has=data.saved.includes(id);
    data.saved=has?data.saved.filter(x=>x!==id):[id,...data.saved];save();
    if(page==='play')$('.sceneTools').innerHTML=toolsForStory();else render(false);
    if(!has)Stage.cue();toast(has?'Bookmark removed':'Bookmarked in Journal');break
 }
 case 'note':note();break;
 case 'readnote':note(n);break;
 case 'tab':tab=key;render(false);break;
 case 'tension':compare(key);break;
 case 'axis':openSheet(axes[n][0],analysis.rows[n].flat().map(r=>entry(stories[r.id-1],stories[r.id-1].views[r.path[2]])).join(''));break;
 case 'history':{
    const r=data.runs[n],s=stories[r.id-1],prev=data.runs.slice(0,n).reverse().find(p=>p.id===r.id);
    openSheet(s.title,`<small>${day(r.at)}</small>${pathCard(s,r)}${prev?`<div class="compare"><small>Previous view · ${day(prev.at)}</small><p>${s.views[prev.path[2]]}</p></div>`:''}<div class="row">${btn('readnote:'+r.id,'Journal','quill')}${btn('fresh:'+s.id,'Replay','rewind','primary')}</div>`);break
 }
 case 'path':openSheet('Your path',pathCard(story,draft)+btn('return:1','Rewind to the twist','rewind'));break;
 case 'lab':showLab(story);break;
 case 'illusion':illusion(n===1);break;
 case 'close':closeSheet();break;
 case 'sound':data.settings.sound=!data.settings.sound;save();Stage.setup(data.settings);Stage.cue();mast();if(mode==='prefs')settings();break;
 case 'fullscreen':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('Full screen unavailable in this view.'));break;
 case 'settings':settings();break;
 case 'export':download();break;
 case 'import':$('#file').click();break;
 case 'reset':openSheet('Clear your data?',`<p>Remove all choices, notes, bookmarks and preferences from this device${remote?' and the local database':''}? Export a copy first if you want to keep them.</p><div class="row">${btn('settings','Cancel')}${btn('replace','Clear everything','','primary')}</div>`);pending=Engine.blank();break;
 case 'replace':if(pending){data=pending;pending=null;page='play';save();Stage.setup(data.settings);render()}break;
 case 'about':openSheet('About The Paradox',`<p>Forty interactive scenarios explore ten areas of philosophy. The stories and their technologies are fictional.</p><p>Choose with a click, tap or number key. Use Rewind or the progress line to revisit decisions. Scene lab lets you test a variable freely.</p><p>Each final reflection creates a dated entry. The latest one per experiment shapes Insights. Earlier entries stay in Journal. Replay starts a new visit.</p><p>Further reading opens the Stanford Encyclopedia of Philosophy online. The downloaded copy works offline.</p>${btn('settings','Settings','settings')}`);break;
 default:mapAction(cmd,key)
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(el&&!el.disabled)act(el.dataset.act);
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeSheet()}
});
dialog.addEventListener('close',()=>{
 if(dialog.open)return;
 document.body.classList.remove('modal');mode='';dialog.innerHTML='';
 if(page==='journal'&&tab==='notes')main.innerHTML=journal();
 if(page==='insights')render(false)
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='note'||t.id==='context'){
   const obj=t.id==='note'?data.notes:data.contexts,k=t.dataset.key||noteId;
   if(t.value.trim())obj[k]=t.value;else delete obj[k];save();
   if($('#savedNote'))$('#savedNote').textContent=localOK?'Saved on this device':'In memory';return
 }
 if(t.dataset.pref){
   const n=t.dataset.pref;data.settings[n]=t.type==='range'?+t.value:t.value;
   if(t.type==='range')t.nextElementSibling.textContent=t.value+'%';
   save();Stage.setup(data.settings)
 }
 if(t.id==='search')searchMap(t.value)
});
document.addEventListener('change',e=>{
 if(e.target.id==='file')restore(e.target.files[0]);
 if(e.target.dataset.pref==='effects')Stage.cue()
});
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select')||e.repeat)return;
 if(page==='play'&&/^[1-3]$/.test(e.key))$('.answers .choice:nth-child('+e.key+')')?.click()
});
document.addEventListener('fullscreenchange',mast);
addEventListener('storage',e=>{
 if(e.key===memoryKey&&e.newValue){try{const fresh=JSON.parse(e.newValue);if(fresh.updated>data.updated&&Engine.check(fresh)){if(!dialog.open&&!remote){data=fresh;Stage.setup(data.settings);render(false)}else toast('Another tab saved changes. Reload before editing.')}}catch{}}
});
init()

