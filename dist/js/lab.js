
'use strict';
const Lab=(()=>{
 const ice='#a2dafe',rose='#ffb597',mint='#9de5d6',faint='#494b63';
 const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const rect=(x,y,w,h,f=rose,r=5)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${f}"/>`;
 const circle=(x,y,r,f=rose,rest='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${rest}/>`;
 const ring=(x,y,r,f=rose,w=2)=>circle(x,y,r,'none',`stroke="${f}" stroke-width="${w}"`);
 const path=(d,f=ice,w=2)=>`<path d="${d}" stroke="${f}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 const textAt=(x,y,t,f='#ebeaf0',size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${f}">${t}</text>`;
 const line=(x,y,a,b,f,w=2)=>path('M'+x+' '+y+' L'+a+' '+b,f,w);
 const spin=(x,y,w,f,d)=>line(x,y,x+w*Math.sin(d),y-w*Math.cos(d),f,4);
 const head=(x,y,c)=>circle(x,y-22,8,c)+rect(x-10,y-10,20,30,c,8);
 const group=(x,y,n,c)=>range(n,i=>head(x+(i%6)*29,y+Math.floor(i/6)*54,c));
 function bars(names,values,max=100,colors=[rose,ice,mint]){
    return values.map((n,i)=>{let y=108+(i-(values.length-1)/2)*54;
    return textAt(78,y+4,names[i])+rect(152,y-10,223,20,'#282c42')+rect(152,y-10,n*223/max,20,colors[i])+textAt(405,y+4,Math.round(n*10)/10,colors[i])}).join('')
 }
 function clock(x,y,h,m,c){
   return ring(x,y,57,c)+range(12,i=>circle(x+49*Math.sin(i*Math.PI/6),y+49*Math.cos(i*Math.PI/6),1.8,c))+spin(x,y,30,c,(h+m/60)*Math.PI/6)+spin(x,y,41,'#fff',m*Math.PI/30)+circle(x,y,4,c)
 }
 function dial(a,b,v,w=100){
    const p=65+v*310/w;return textAt(100,42,a,rose)+textAt(340,42,b,ice)+line(65,113,375,113,faint,5)+circle(p,113,11,mint)+ring(p,113,22,mint,1)+range(11,i=>line(65+i*31,134,65+i*31,142,faint,1))
 }
 const labs=[
 ['Transfer delay',0,10,3,' s',v=>[ring(100,95,55,rose,1)+ring(340,95,55,ice,1)+line(155,95,285,95,faint)+circle(155,95,6,mint,'id="transfer"')+range(10,i=>circle(162+i*13,95,3,i<v?ice:rose))+head(100,99,v?rose:faint)+head(340,99,ice)+textAt(100,181,'Tumakuru')+textAt(340,181,'Bengaluru'),v?`For ${v} second${v===1?'':'s'} both people are awake. If they speak, could both be you?`:'The original disappears as the copy wakes. Does zero overlap settle identity?']],
 ['Planks replaced',0,20,11,' / 20',v=>{
    const hull=(x,old)=>line(x,40,x,114,'#b0a58e',4)+path('M'+x+' 44l56 57h-56Z',old?faint:ice,1.5)+range(20,i=>rect(x-75+i*7.5,113,6,48-Math.abs(10-i)*2.5,old?(i<v?rose:'#252637'):i<v?ice:rose,1));
    return [hull(112,false)+hull(330,true)+textAt(112,190,'Working ship')+textAt(330,190,'Old boards'),`${20-v} original boards still sail. ${v} have moved to the yard. ${v===20?'Which complete ship should inherit the logbook?':'When does the name move?'}`]
 }],
 ['Minutes into the visit',0,60,30,' min',v=>[clock(112,95,v===0?11:0,(v+59)%60,ice)+clock(328,95,v===60?1:0,v%60,rose)+textAt(112,182,'Personal time')+textAt(328,182,'1950'),v<45?`${45-v} minutes until the photo. The print is already in your pocket.`:v===45?'The shutter opens. When was this moment decided?':'The image is on film. For you it is a memory twice over.']],
 ['Years since the split',0,40,8,' years',v=>[line(36,103,151,103,mint,4)+circle(151,103,6,mint)+[1,-1].map((d,i)=>path('M151 103 Q235 103 394 '+(103+d*v*1.9),i?ice:rose,3)+circle(394,103+d*v*1.9,7,i?ice:rose)).join('')+textAt(98,79,'Shared past'),v?`Two lives have drifted apart for ${v} years. Does childhood grant a claim on each other’s work?`:'Both records end at the same event. Is either life the original?']],
 ['Lamp distance',1,8,4,' m',v=>{
   const x=186-v*19,h=10*(1+9/v);
   return [line(357,4,357,204,faint,4)+line(x,104,357,104-h,rose,1)+line(x,104,357,104+h,rose,1)+rect(350,104-h,15,2*h,ice)+circle(x,104,9,rose)+ring(x,104,15,rose,1)+rect(180,94,12,20,mint),`The projected height is ${(1+9/v).toFixed(2)} times the object’s height. The object has stayed still.`]
 }],
 ['Simulated senses',0,5,4,' / 5',v=>[range(5,i=>{const c=i<v?rose:ice;return textAt(60+i*80,47,['Sight','Sound','Touch','Taste','Smell'][i],c,14)+line(60+i*80,62,220,152,c,1.7)+circle(60+i*80,62,4,c)})+ring(220,152,33,mint)+circle(220,152,13,mint),v===5?'All five reports come from the same source. Which could independently expose it?':`${5-v} channels still come from outside. Could one contradict a simulation?`]],
 ['Minutes after 6:15',0,60,0,' min',v=>[clock(112,93,6,15,rose)+clock(328,93,6,15+v,ice)+textAt(112,184,'Station')+textAt(328,184,'Actual time'),v===0?'The frozen clock is right. Try moving ahead one minute.':`The clock is ${v} minute${v===1?'':'s'} slow. Did the reliability of the method change?`]],
 ['Valleys sampled',1,6,1,'',v=>[range(6,i=>{let x=70+(i%3)*150,y=59+Math.floor(i/3)*97;return ring(x,y,41,i<v?ice:faint)+range(8,k=>circle(x+22*Math.sin(k*Math.PI/4),y+22*Math.cos(k*Math.PI/4),6,i>=v?faint:i===4&&k===2?rose:'#eceefa'))}),v<5?`${v*8} white birds in the sample. How far would you extend the rule?`:`One exception among ${v*8} birds. One counterexample can settle a universal claim.`]],
 ['Main track workers',1,6,5,'',v=>[path('M21 110H417 M120 110Q166 110 204 182H417',faint,6)+path('M21 102H417M120 102Q169 102 204 174H417',ice,1.5)+'<g id="tram">'+rect(53,63,52,35,rose)+circle(63,100,5,ice)+circle(94,100,5,ice)+'</g>'+group(233,74,v,ice)+head(270,150,rose),`${v} on the main track, one on the siding. ${v===1?'The numbers are even. What would justify acting?':'Where does your decision change?'}`]],
 ['Strangers on the rock',1,12,3,'',v=>[path('M15 161Q50 141 85 161T155 161T225 161T295 161T365 161T435 161',ice,2)+head(89,117,rose)+path('M38 147h97',faint,10)+path('M206 147h205',faint,10)+group(237,61,v,mint)+textAt(88,197,'Family')+textAt(311,197,'Strangers'),`Would your answer change if the boat were public property? ${v+1} people are waiting.`]],
 ['Retellings',0,6,2,'',v=>[range(7,i=>circle(40+i*60,95,14,i<=v?rose:faint)+(i?line(40+(i-1)*60+15,95,40+i*60-15,95,i<=v?rose:faint):'')+textAt(40+i*60,143,i?i:'You')),v<2?'Only the intended listeners know the story.':'The story has reached someone trying to help. Does responsibility fade with distance?']],
 ['Distance to the second rescue',0,10000,1000,' km',v=>[dial('Next door','Overseas',v,10000)+textAt(220,183,'Equal cost · Equal certainty',mint),`The second rescue is ${v.toLocaleString('en-IN')} km away. Which fact about your obligation has changed?`]],
 ['Colour saturation',0,100,0,'%',v=>[range(9,i=>circle(58+i*41,100,18,'hsl('+i*38+' '+v+'% 60%)'))+textAt(220,162,'Same lightness setting'),v===0?'All samples have the same grey appearance. Reveal colours gradually.':'When exactly did Mary find out what red looks like?']],
 ['Rulebook pages',1,8,4,'',v=>[range(8,i=>rect(22+i*50,42,41,64,i<v?'#254455':'#232636')+textAt(42+i*50,82,['◇','○','□','△','☆','◎','◊','×'][i],ice,23)+textAt(42+i*50,155,i<v?['C','E','D','F','A','B','H','G'][i]:'?',rose,21)),`${v} of eight symbols now have replies. Does mastery of all the mappings add meaning?`]],
 ['Private hue rotation',0,360,180,'°',v=>[range(7,i=>rect(27+i*56,37,50,51,'hsl('+i*45+' 75% 58%)')+rect(27+i*56,116,50,51,'hsl('+((i*45+v)%360)+' 75% 58%)'))+textAt(220,196,'The spoken labels stay fixed.'),v%360?'The bottom row imagines another person’s experience.':'Both rows match. How could you establish that two experiences match?']],
 ['Shared memories',0,10,5,' / 10',v=>[ring(133+v*7,109,75,ice)+ring(307-v*7,109,75,rose)+range(10,i=>circle(220+(i<v?0:(i%2?83:-83)),45+i*14,4,i<v?mint:i%2?ice:rose)),v===10?'All memories can be accessed by both streams. Do they share a point of view?':`${10-v} memories remain private. Does one missing memory create another person?`]],
 ['Climb',0,100,70,'%',v=>[path('M35 180L370 39L417 180',faint,4)+circle(v===100?35:35+3.35*v,v===100?159:159-1.41*v,19,rose)+line(370,39,370,10,mint),v===100?'The rock rolls back to the start. What survived the climb?':`The summit is ${100-v}% of a climb away. Move all the way to the top.`]],
 ['Lifetimes lived',1,15,4,'',v=>[range(15,i=>ring(220,104,8+5.8*i,i<v?i<v-3?rose:mint:faint,2)),`With memory limited to three lifetimes, ${Math.max(0,v-3)} are beyond recall. Would you call them yours?`]],
 ['People listening',0,60,0,'',v=>[range(60,i=>circle(57+(i%12)*29,35+Math.floor(i/12)*29,9,i<v?ice:faint))+textAt(220,200,'Audience'),v===0?'No audience survives. There is still someone playing.':`${v} people are listening. Would the last note mean less to each if fewer were present?`]],
 ['Cards revealed',0,2,0,'',v=>[range(2,i=>rect(90+i*146,35,115,134,v>i?(i?ice:rose):faint,10)+textAt(147+i*146,110,v>i?(i?'Blue':'Red'):'?',v>i?'#151725':'#fff',22))+textAt(147,190,'Prediction')+textAt(293,190,'Response'),['Both cards are hidden.','You read the prediction. It becomes a possible reason for acting.','You chose the opposite. Which condition of the old test changed?'][v]]],
 ['Chance of a sign each year',0,100,10,'%',v=>[bars(['One year','Ten years','Twenty years'],[1,10,20].map(k=>100*Math.pow(1-v/100,k))),`Probability of silence for independent years at your chosen rate. After twenty years it is ${(100*Math.pow(1-v/100,20)).toPrecision(3)}%. This model tests an assumption about signs.`]],
 ['Weight of authority',0,100,50,'%',v=>{let y=(v-50)*.82;return [line(220,67,220,181,ice,5)+line(151,183,289,183,ice,5)+line(86,70+y,354,70-y,rose,4)+[0,1].map(i=>{const x=86+i*268,Y=70+(i?-y:y);return path('M'+x+' '+Y+'l-55 55h110Z',mint)+textAt(x,Y+78,i?'Reasons':'Command')}).join(''),v>50?'A command carries more weight. What could outweigh it?':v<50?'Independent reasons carry more weight. Why seek a command?':'What could break an even balance?']}],
 ['Preventable losses',0,12,6,'',v=>[range(12,i=>{let x=50+i%6*68,y=46+Math.floor(i/6)*84;let f=i<v?rose:ice;return rect(x-18,y+14,36,29,f)+path('M'+(x-23)+' '+(y+14)+'l23 -21 23 21',f,3)+rect(x-5,y+23,10,20,'#151827',0)}),`${v} homes could have been spared at no cost. Does the number affect logical consistency, evidential weight or both?`]],
 ['Report labels',0,2,0,'',v=>[rect(37,35,171,131,'#322838')+rect(232,35,171,131,'#21364d')+textAt(122,74,['Anonymous','Familiar','Unfamiliar'][v],rose)+textAt(317,74,['Anonymous','Unfamiliar','Familiar'][v],ice)+textAt(122,122,'A first moment')+textAt(317,122,'No beginning'),v===0?'Read each claim before revealing labels.':'Only the source labels changed. Did your confidence move?']],
 ['Rupees remaining',0,1000000000,1000000000,'',v=>[range(10,i=>{let h=Math.max(0,Math.min(1,v/1e8-i))*107;return rect(25+i*39,148-h,35,h,'#fac684',3)})+textAt(220,185,'₹'+v.toLocaleString('en-IN'),mint,23),v?`Is a person with ₹${(v-1).toLocaleString('en-IN')} still rich? Minus removes exactly ₹1.`:'The vault is empty. When did the description change?']],
 ['Truth rule applications',0,12,1,'',v=>[range(2,i=>ring(121+i*198,104,48,v%2===i?rose:faint)+textAt(121+i*198,111,i?'False':'True',v%2===i?rose:'#b0b3c2',21))+path('M120 52 Q220 -4 320 52 M120 156 Q220 212 320 156',ice,2),v%2?'False makes the sentence’s own claim correct. Apply the rule again.':'True makes the sentence assert its own falsity. Apply the rule again.']],
 ['Room assignment',0,2,0,'',v=>[range(6,i=>{let x=36+73*i,j=v===0?i+1:v===1?i+2:2*(i+1),y=36+(j-1)*33;return line(x,57,y,147,i%2?ice:rose)+textAt(x,43,i+1)})+range(12,i=>rect(22+33*i,148,28,33,(v===1&&!i||v===2&&i%2===0)?mint:faint)+textAt(36+33*i,170,i+1,'#090c19',14)),['All rooms occupied. The first six guests are shown.','Add one to each room number. Room 1 is available.','Double each room number. Every odd room is available.'][v]]],
 null,
 ['Shift toward the top',0,25,10,'',v=>{let a=[40-v,50,60+2.4*v];return [bars(['Low','Middle','High'],a,120),`Mean income is ${(a.reduce((a,b)=>a+b)/3).toFixed(1)}. Minimum income is ${a[0]}. Which measure should decide?`]}],
 ['Builders’ reserve',0,100,20,' L',v=>[bars(['Builders','Nine others'],[v,100-v]),`Each other household gets ${((100-v)/9).toFixed(1)} L. All ten need 10 L each. ${v===10?'Basic needs are met exactly.':'Somebody goes short.'}`]],
 ['Catch per boat',5,20,10,' fish',v=>{let a=Array.from({length:10},(_,i)=>Math.max(0,500+(100-v*10)*(i+1)));return [a.map((h,i)=>rect(28+i*39,172-h*.15,31,h*.15,i<1?ice:v>10?rose:mint)+textAt(44+i*39,193,i+1)).join(''),`Starting stock 500, yearly growth 100. After ten seasons the stock is ${a[9]}. The model stops at depletion.`]}],
 ['Agenda order',0,2,0,'',v=>{const a=['Park','Library','Pool'];return [range(3,i=>{const t=i*2*Math.PI/3;return textAt(220+139*Math.sin(t),115-77*Math.cos(t),a[i],i===(v+2)%3?rose:ice,20)})+path('M252 43Q361 45 345 127M296 160H144M90 127Q74 45 187 43',faint,3),`${a[v]} beats ${a[(v+1)%3]} first. Then ${a[(v+2)%3]} beats ${a[v]} and wins. Only the order changed.`]}],
 ['Time inside',0,80,40,' years',v=>[range(80,i=>rect(34+(i%16)*23.5,30+Math.floor(i/16)*32,18,25,i<v?rose:ice,3)),`An 80-year life, with ${v} simulated years and ${80-v} outside. Is a simulated afternoon acceptable?`]],
 ['Feeling from the potion',0,100,50,'%',v=>[bars(['Designed','Unassisted'],[v,100-v]),'The affection feels equally strong throughout. Does the source change its value?']],
 ['Memories kept',0,12,9,' / 12',v=>[range(12,i=>{const x=53+i%6*67,y=63+Math.floor(i/6)*84;return rect(x-21,y-31,42,62,i<v?ice:faint)+rect(x-17,y-26,34,42,i<v?'#76586b':'#171925')+(i<v?circle(x+7,y-14,6,rose):'')}),`${12-v} moments are absent. The written account remains complete. Who owns the memories now?`]],
 ['When to offer criticism',0,48,1,' h',v=>[dial('Before','After',v,48)+line(78,82,78,125,rose,2),v<2?'The show opens within two hours. The painting cannot be changed in time.':`The exhibition opened ${v-2} hours ago. How does timing change honesty?`]],
 ['Behavioural tests passed',0,100,74,' / 100',v=>[bars(['Passed','Failed'],[v,100-v]),`${v} tests passed. Can a score ever tell you what the machine feels?`]],
 ['Grid resolution',2,30,8,' columns',v=>{let d=330/v;return [range(v,i=>rect(55+i*d,170-120*(.55+.4*Math.sin(i*19/v)),d-2,120*(.55+.4*Math.sin(i*19/v)),i%3?ice:rose,1))+line(46,172,394,172,mint),`The same skyline is sampled in ${v} columns. Could a repeating pattern belong to the instrument?`]}],
 ['Risk to each pedestrian',0,100,50,'%',v=>[bars(['Passenger','Pedestrians'],[1,3*v/100],3),`One certain loss compared with ${(3*v/100).toFixed(2)} expected losses among three people. Expected counts describe many trials.`]],
 ['Voyage progress',0,400,180,' years',v=>[circle(43,126,23,ice)+ring(391,65,29,mint)+line(66,122,363,70,faint,3)+circle(66+297*v/400,122-52*v/400,9,rose)+textAt(220,179,'Generation '+(1+Math.floor(v/25))),`${400-v} years remain. In this model a generation lasts 25 years. When should the founding charter expire?`]]
 ];
 function doorState(prize,choice,coin){
    const available=[0,1,2].filter(n=>n!==prize&&n!==choice),opened=available[coin%available.length];
    return {prize,choice,opened,other:3-choice-opened}
 }
 return {labs,doorState}
})();
if(typeof module!=='undefined')module.exports=Lab;
function showLab(s){
 const lab=Lab.labs[s.id-1];
 if(!lab){doorLab();return}
 const [label,min,max,start,unit,draw]=lab;
 openSheet('Scene lab',`<div class="noteHead">${s.title}</div>
 <div class="viz"><svg viewBox="0 0 440 212" id="model" role="img" aria-label="${label}"></svg></div>
 <div class="row"><label for="ctrl">${label}</label><output id="value" for="ctrl"></output></div>
 <div class="slider"><button id="less" aria-label="Decrease">${icon('minus')}</button><input id="ctrl" type="range" min="${min}" max="${max}" value="${start}" step="${s.id===12?100:1}"><button id="more" aria-label="Increase">${icon('plus')}</button></div>
 ${s.id===25?'<label class="row">Enter an amount in ₹ <input id="rupees" type="number" min="0" max="1000000000" step="1" value="1000000000"></label>':''}
 <p id="observation" aria-live="polite"></p>
 <div class="row"><button id="animLab" class="minor">Play model</button><button id="labReset"  class="quiet">${icon('rewind')}Reset</button>${btn('close','Back to story','','primary')}</div>
 ${[5,6,13,15,26,38].includes(s.id)?btn('illusion:'+([5,26,38].includes(s.id)?1:0),'Try a visual illusion','shine','quiet'):''}`,'lab','labSheet');
 const ctrl=$('#ctrl'),box=$('#rupees'),auto=$('#animLab');
 let timer=0;
 function pause(){cancelAnimationFrame(timer);timer=0;auto.textContent='Play model'}
 function startPlayback(){
   if(timer){pause();return}
   if(+ctrl.value>=max||s.id===17)ctrl.value=min;
   const from=+ctrl.value,at=performance.now(),duration=Math.max(2400,7200*(max-from)/(max-min));
   auto.textContent='Pause';
   let last=-100,previous=-1;
   const frame=t=>{
      if(!ctrl.isConnected||!dialog.open){pause();return}
      const p=Math.max(0,Math.min(1,(t-at)/duration));
      if(t-last>=30||p===1){
        const value=Math.round(from+p*(max-from));
        if(value!==previous){ctrl.value=value;update();previous=value}
        if(s.id===9){
          // Stop before contact. Follow the chosen track if the lever was pulled.
          const pull=draft.path[0]===0;
          const x=(pull?156:112)*p,y=pull?72*Math.min(1,Math.max(0,(x-39)/88))**1.5:0;
          $('#tram')?.setAttribute('transform','translate('+x+' '+y+')')
        }
        if(s.id===1){
          const pulse=$('#transfer');
          if(pulse)pulse.setAttribute('cx',String(155+130*p))
        }
        last=t
      }
      if(p<1)timer=requestAnimationFrame(frame);else pause()
   };
   timer=requestAnimationFrame(frame)
 }
 auto.onclick=startPlayback;
 ctrl.addEventListener('pointerdown',pause);
 ctrl.addEventListener('keydown',pause);
 if(box)box.addEventListener('focus',pause);
 function update(){
    const v=+ctrl.value,[body,desc]=draw(v);
    $('#model').innerHTML=body;$('#value').textContent=(box?'₹':'')+v.toLocaleString('en-IN')+unit;$('#observation').textContent=desc;
    $('#less').disabled=v<=min;$('#more').disabled=v>=max;
    if(box&&document.activeElement!==box)box.value=v
 }
 if(box){box.oninput=()=>{if(box.value!==''){ctrl.value=Math.round(Math.max(min,Math.min(max,+box.value)));update()}};box.onchange=()=>box.value=ctrl.value}
 ctrl.oninput=update;
 $('#less').onclick=()=>{pause();ctrl.stepDown();update()};
 $('#more').onclick=()=>{pause();ctrl.stepUp();update()};
 $('#labReset').onclick=()=>{pause();ctrl.value=start;update()};update()
}
function doorLab(){
 openSheet('Three-door simulator',`<p>You choose first. The host always reveals an empty door. When there are two options the host picks at random.</p><div class="doors"></div><p id="doorMessage" aria-live="polite"></p><p id="odds"></p><div class="row"><button id="testMany">Run 1,000 trials</button><button id="newDoor">New round</button></div>`,'lab','labSheet');
 let g,prize,over,win=0,trials=0;
 const random=n=>Math.floor(Math.random()*n);
 function tally(){ $('#odds').textContent=trials?`Across ${trials.toLocaleString()} layouts, switching won ${win} times and staying won ${trials-win} times.`:g?'An empty door has been ruled out.':'Choose any door to begin.' }
 function pickDoor(n){
   if(!g)g=Lab.doorState(prize,n,random(2));
   else if(n!==g.opened&&!over){over=true;trials++;if(g.other===prize)win++;Stage.cue(n===prize?'discovery':'decision')}
   paint(n)
 }
 function paint(pick){
   $('.doors').innerHTML=[0,1,2].map(n=>`<button ${over||g?.opened===n?'disabled':''} class="${over&&prize===n?'prize':''}"><span>${n+1}</span>${over?n===prize?'Prize':'Empty':!g?'Pick':n===g.opened?'Empty':n===g.choice?'Stay':'Switch'}</button>`).join('');
   Array.from($('.doors').children).forEach((b,i)=>b.onclick=()=>pickDoor(i));
   $('#doorMessage').textContent=over?`${pick===prize?'You found it!':'You missed it.'} The prize was behind door ${prize+1}.`:g?`Door ${g.opened+1} is empty. Stay with door ${g.choice+1} or switch to door ${g.other+1}?`:'The prize is hidden.';tally()
 }
 function next(){g=null;over=false;prize=random(3);paint()}
 $('#newDoor').onclick=next;
 $('#testMany').onclick=()=>{for(let i=0;i<1000;i++){const o=Lab.doorState(random(3),random(3),random(2));win+=+(o.prize===o.other);trials++}tally();Stage.cue()};
 next()
}


// A single continuous strip over two surrounds, and three beams with cyclic occlusion.
function illusionDrawing(v,geometry){
 if(!geometry){
   const level=sign=>Math.round(128+sign*v*1.05);
   const shade=n=>`rgb(${n},${n},${n})`;
   const frame=(x,n)=>`<rect x="${x}" y="13" width="200" height="186" fill="${shade(n)}"/>`;
   return [frame(20,level(-1))+frame(220,level(1))+'<rect x="61" y="83" width="318" height="46" rx="5" fill="#808080"/>',
    v?'Which end of the strip looks lighter? Slide the contrast to zero to remove the surroundings.':'Both ends are the same grey. The strip has had one colour throughout. Which part of that difference did you see?']
 }
 const reach=114,offset=48+v*.67;
 function beam(i,half=false){
   const start=half?0:-reach;
   const paint=[['#fee4ba','#de9374','#915c67'],['#b6f3f0','#6eacc0','#486481'],['#d4c6ff','#9783d5','#635089']][i];
   return `<g transform="rotate(${i*120}) translate(0,${offset})">
    <path fill="${paint[1]}" d="M${start} -16H${reach-10}L${reach} 0V16H${start}Z"/>
    <path fill="${paint[0]}" d="M${start} -16H${reach-10}L${reach} 0H${start}Z"/>
    <path fill="${paint[2]}" d="M${reach-10} -16L${reach} 0V16L${reach-10} 0Z"/></g>`
 }
 const k=.87-.0019*v;
 return [`<g transform="translate(220 128) scale(${k}) rotate(${v*.22})">${beam(0)}${beam(1)}${beam(2)}${beam(0,true)}</g>`,
 v<42?'Trace the three crossings. Gold passes above violet, violet above blue, and blue above gold. Could you stack three flat beams that way?':'The beams slide apart. Each crossing was drawn with a different order. Try rebuilding the loop one corner at a time.']
}
function illusion(geometry){
 const name=geometry?'The impossible stack':'One shade of grey',label=geometry?'Separate the beams':'Surround contrast';
 openSheet(name,`<div class="viz"><svg id="model" viewBox="0 0 440 226" role="img" aria-label="${name}"></svg></div>
 <div class="row"><label for="opt">${label}</label><output id="value" for="opt"></output></div>
 <div class="slider"><input id="opt" type="range" min="0" max="100" value="${geometry?0:96}"></div>
 <p id="observation" aria-live="polite"></p><div class="row">${btn('illusion:'+(geometry?0:1),geometry?'Try the colour illusion':'Try the impossible stack','shine','quiet')}${btn('close','Done','','primary')}</div>`,'illusion','labSheet');
 const el=$('#opt');
 function refresh(){
   const [body,words]=illusionDrawing(+el.value,geometry);
   $('#model').innerHTML=body;$('#observation').textContent=words;$('#value').textContent=el.value+'%'
 }
 el.oninput=refresh;refresh()
}

