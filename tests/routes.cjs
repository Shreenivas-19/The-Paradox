
'use strict';
const assert=require('node:assert/strict');
const {stories,axes,topics}=require('../dist/js/stories.js');
const E=require('../dist/js/engine.js');
const {labs,doorState}=require('../dist/js/lab.js');
const fs=require('node:fs'),path=require('node:path');
assert.equal(stories.length,40);assert.equal(new Set(stories.map(s=>s.title)).size,40);
assert.equal(labs.length,40);
for(let g=0;g<10;g++)assert.equal(stories.filter(s=>s.group===g).length,4);
let routes=0,consequences=new Set(),frames=0;
const complete=E.blank();
for(const s of stories){
 assert(axes[s.axis]&&topics[s.group]&&s.depth>=1&&s.depth<=5&&s.read&&s.title&&!s.title.includes('undefined'));
 assert(stories[s.link-1]&&s.link!==s.id);
 const art=fs.readFileSync(path.join(__dirname,'../dist/art',s.id+'.webp'));
 assert.equal(art.subarray(8,12).toString(),'WEBP');assert(art.length>30000);
 for(const a of [0,1])for(const b of [0,1])for(const v of [0,1,2]){
   const data=E.blank(),d=data.drafts[s.id]=E.session(s.id);
   assert.deepEqual(E.step(s,d),[s.intro,s.q]);assert.deepEqual(E.choices(s,d),s.actions);
   E.choose(data,s,a);assert.equal(E.step(s,d)[0],s.branches[a][0]);assert.deepEqual(E.choices(s,d),s.branches[a].slice(2,4));
   E.choose(data,s,b);assert.equal(E.step(s,d)[0],s.branches[a][4+b]);consequences.add(E.step(s,d)[0]);
   assert.equal(data.runs.length,0);assert.equal(E.choices(s,d).length,3);
   E.choose(data,s,v);assert.equal(E.step(s,d)[0],s.idea);
   assert(E.check(JSON.parse(JSON.stringify(data))));assert.equal(data.runs.length,1);
   assert.equal(E.profile(data,stories,axes).rows[s.axis][v].length,1);
   assert.deepEqual(E.choices(s,d),[]);E.choose(data,s,0);assert.equal(data.runs.length,1);
   d.path=[];for(const n of [1-a,1-b,(v+1)%3])E.choose(data,s,n);
   assert.equal(data.runs[1].first,a);assert.deepEqual(data.runs[0].path,[a,b,v]);
   assert.equal(E.profile(data,stories,axes).byID[s.id].path[2],(v+1)%3);routes++
 }
 const lab=labs[s.id-1],before=JSON.stringify(complete);
 if(lab){
   const [label,min,max,init,u,draw]=lab;assert(min<=init&&max>=init);
   const vals=new Set([min,max,init,Math.round((min+max)/2)]);
   if(max-min<130)for(let v=min;v<=max;v++)vals.add(v);
   if(s.id===25)vals.add(999999999);
   for(const v of vals){
     const [svg,words]=draw(v);assert(svg.length>35&&words.length>12);
     assert(!/NaN|Infinity|undefined|<script/i.test(svg+words),label+' at '+v);frames++
   }
 }else assert.equal(s.id,28);
 assert.equal(before,JSON.stringify(complete));
 complete.active=s.id;[0,1,s.id%2].forEach(n=>E.choose(complete,s,n))
}
assert.equal(consequences.size,160);assert(E.check(complete));
const profile=E.profile(complete,stories,axes);assert(profile.pairs.length>0);assert.equal(Object.keys(profile.byID).length,40);
for(const p of profile.pairs){assert(p.a.path[2]!==p.b.path[2]);assert.equal(stories[p.a.id-1].axis,stories[p.b.id-1].axis)}
let wins=0;
for(let prize=0;prize<3;prize++)for(let choice=0;choice<3;choice++)for(let coin=0;coin<2;coin++){
 const g=doorState(prize,choice,coin);
 assert(g.opened!==choice&&g.opened!==prize&&g.other!==choice&&g.other!==g.opened);
 wins+=+(g.other===prize)
}
assert.equal(wins,12);
for(const bad of [{...complete,active:-1},{...complete,notes:{1:13}},{...complete,settings:null},{...complete,runs:[{path:[5,0,3]}]},null])assert(!E.check(bad));
if(process.argv.includes('--sample'))process.stdout.write(JSON.stringify(complete));
else console.log('Verified '+routes+' answer paths, '+consequences.size+' unique outcomes, '+frames+' lab states, all 18 host cases, replay and journal validation.');

