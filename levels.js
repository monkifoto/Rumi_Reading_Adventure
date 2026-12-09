const COLORS=['red','blue','yellow','green','pink','purple'];
const TYPES=['door','key','star','gem','mic'];
const WORLDS=['Backstage','Neon Seoul','Moon Forest','Demon Castle','Final Concert'];
const RHYMES=[['cat','hat','dog','sun'],['light','night','tree','book'],['moon','spoon','fish','car'],['sing','ring','ball','cup'],['star','car','bed','fox']];
const OPPOSITES=[['hot','cold','soft','fast'],['up','down','big','wet'],['open','closed','happy','slow'],['day','night','short','warm'],['big','small','new','red']];
const MISSING=[['The sky is ___.','blue','shoe','cat'],['A fish can ___.','swim','fly','read'],['I wear a ___ on my head.','hat','cup','sock'],['We sleep in a ___.','bed','tree','bag'],['A bird can ___.','fly','cook','drive']];
function makeLevel(n,difficulty){const i=n-1,w=Math.floor(i/10),k=i%10;const c=COLORS[i%6],t=TYPES[i%5],other=COLORS[(i+2)%6];let prompt,options,steps;const obj=(color,type)=>({color,type});const words=(arr)=>arr.map(word=>({word,type:'word',color:'purple'}));
if(k===9){let r=RHYMES[w];prompt=`Boss challenge: Find the word that rhymes with ${r[0]}.`;options=words(r.slice(1));steps=[0];}
else if(k===6){let r=OPPOSITES[w];prompt=`Find the opposite of ${r[0]}.`;options=words(r.slice(1));steps=[0];}
else if(k===7){let r=MISSING[w];prompt=r[0];options=words(r.slice(1));steps=[0];}
else if(k===8){prompt=`I shine in the sky at night. Find me.`;options=[obj('yellow','star'),obj('blue','key'),obj('pink','mic')];steps=[0];}
else if(k===5){prompt='Go to the door on the left.';options=[obj('purple','door'),obj('purple','door'),obj('purple','door')];steps=[0];}
else if(k===4 || (difficulty==='Advanced'&&k===3)){prompt=`Get the ${c} key, then the ${other} door.`;options=[obj(c,'key'),obj(other,'door'),obj(other,'key'),obj(c,'door')];steps=[0,1];if(difficulty==='Advanced'){options.push(obj('yellow','star'));steps.push(4);prompt=`Get the ${c} key, then the ${other} door, then the yellow star.`;}}
else{prompt=`${['Find','Touch','Go to','Pick up'][k%4]} the ${c} ${t}.`;options=[obj(c,t),obj(other,t),obj(c,TYPES[(i+1)%5])];steps=[0];}
return {n,world:WORLDS[w],w,prompt,options,steps,boss:k===9};}
