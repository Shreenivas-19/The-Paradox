
'use strict';
const Engine=(()=>{
 const session=id=>({id,path:[],first:null});
 const blank=()=>({version:1,updated:0,active:1,drafts:{},runs:[],saved:[],notes:{},contexts:{},settings:{sound:false,music:60,ambient:47,effects:65,motion:'auto',quality:'auto'}});
 function choices(s,d){
  const [a,b,c]=d.path;
  return a===undefined?s.actions:b===undefined?s.branches[a].slice(2,4):c===undefined?s.views:[]
 }
 function choose(data,s,i){
  const d=data.drafts[s.id]??=session(s.id);
  if(!Number.isInteger(i)||!choices(s,d)[i])return;
  if(d.first===null)d.first=i;
  d.path.push(i);
  if(d.path.length===3)data.runs.push({id:s.id,first:d.first,path:[...d.path],at:Date.now()})
 }
 function step(s,d){
  const [a,b,v]=d.path;
  if(a===undefined)return [s.intro,s.q];
  const r=s.branches[a];
  if(b===undefined)return r.slice(0,2);
  if(v===undefined)return [r[b+4],s.question];
  return [s.idea,s.check]
 }
 function profile(data,stories,axes){
  const byID={},rows=axes.map(()=>[[],[],[]]),pairs=[];
  for(const r of data.runs)byID[r.id]=r;
  for(const r of Object.values(byID))rows[stories[r.id-1].axis][r.path[2]].push(r);
  rows.forEach(([l,r],axis)=>{for(const a of l)for(const b of r)pairs.push({a,b,axis,key:a.id+'-'+b.id})});
  return {byID,rows,pairs}
 }
 function check(data){
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
  const id=n=>Number.isInteger(n)&&n>=1&&n<=40;
  const time=t=>Number.isSafeInteger(t)&&t>=0&&t<8640000000000000;
  const entry=r=>obj(r)&&id(r.id)&&Array.isArray(r.path)&&r.path.length<=3&&r.path.every((a,k)=>Number.isInteger(a)&&a>=0&&a<(k===2?3:2))&&(r.first===0||r.first===1||(r.first===null&&r.path.length===0));
  if(!obj(data)||data.version!==1||!id(data.active)||!time(data.updated)||!Array.isArray(data.saved)||!Array.isArray(data.runs)||!['notes','contexts','drafts','settings'].every(k=>obj(data[k])))return false;
  if(!data.saved.every(id)||!data.runs.every(r=>entry(r)&&r.path.length===3&&time(r.at)))return false;
  if(!Object.entries(data.drafts).every(([k,d])=>entry(d)&&String(d.id)===k))return false;
  if(!Object.entries(data.notes).every(([k,v])=>id(+k)&&String(+k)===k&&typeof v==='string'&&v.length<=5000))return false;
  if(!Object.entries(data.contexts).every(([k,v])=>/^\d{1,2}-\d{1,2}$/.test(k)&&typeof v==='string'&&v.length<=1500))return false;
  const p=data.settings;
  return ['auto','full','reduced'].includes(p.motion)&&['auto','high','low'].includes(p.quality)&&typeof p.sound==='boolean'&&['music','ambient','effects'].every(k=>Number.isInteger(p[k])&&p[k]>=0&&p[k]<=100)
 }
 return {blank,session,choices,choose,step,profile,check}
})();
if(typeof module!=='undefined')module.exports=Engine;

