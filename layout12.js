// Randomized, reachable positions. A shuffled grid leaves space for labels and walls.
function randomizeArena(objects, enemies, walls, player, random = Math.random) {
 const gap = 55;
 for (let attempt = 0; attempt < 8 && walls.length; attempt++) {
  const candidate = [];
  for (const {w, h} of walls) {
   for (let trial = 0; trial < 40; trial++) {
    const wall = {
     x: 65 + Math.floor(random() * (831 - w)),
     y: 105 + Math.floor(random() * (341 - h)),
     w, h
    };
    if (blocked(player.x, player.y, 75, [wall])) continue;
    if (candidate.some(other =>
     wall.x < other.x + other.w + gap && wall.x + w + gap > other.x &&
     wall.y < other.y + other.h + gap && wall.y + h + gap > other.y
    )) continue;
    candidate.push(wall);
    break;
   }
  }
  if (candidate.length !== walls.length) continue;
  const chest = layout12(objects, enemies, candidate, player, random);
  if (chest) {
   walls.splice(0, walls.length, ...candidate);
   return chest;
  }
 }
 const chest = layout12(objects, enemies, walls, player, random);
 if (chest || !walls.length) return chest;
 walls.length = 0;
 return layout12(objects, enemies, walls, player, random);
}

function layout12(objects,enemies,walls,player,random=Math.random){
 const occupied=[{...player,r:95}], points=[];
 for(let y=90;y<=460;y+=10)for(let x=65;x<=895;x+=10)if(!blocked(x,y,30,walls))points.push({x,y});
 const reachable=new Set(), queue=[{x:Math.round(player.x/10)*10+5,y:Math.round(player.y/10)*10}];
 const key=(x,y)=>`${x},${y}`;reachable.add(key(queue[0].x,queue[0].y));
 for(let i=0;i<queue.length;i++){let {x,y}=queue[i];for(const [dx,dy] of [[10,0],[-10,0],[0,10],[0,-10]]){let a=x+dx,b=y+dy,k=key(a,b);if(a<35||a>925||b<65||b>485||reachable.has(k)||blocked(a,b,25,walls))continue;reachable.add(k);queue.push({x:a,y:b});}}
 const pool=points.filter(q=>reachable.has(key(q.x,q.y)));
 function place(r,word=false){let candidates=pool.filter(q=>!blocked(q.x,q.y,r,walls)&&(!word||q.x>=90&&q.x<=870)&&occupied.every(o=>Math.hypot(q.x-o.x,q.y-o.y)>=r+o.r+12));if(!candidates.length)return null;let q=candidates[Math.floor(random()*candidates.length)];occupied.push({...q,r});return q;}
 for(let attempt=0;attempt<80;attempt++){occupied.length=1;let positions=objects.map(o=>place(o.type==='word'?86:40,o.type==='word'));if(positions.some(q=>!q))continue;let ep=enemies.map(e=>place(e.boss?50:36));if(ep.some(q=>!q))continue;let chest=place(32);if(!chest)continue;if(objects.length===3&&objects.every(o=>o.type==='door'&&o.color===objects[0].color))positions.sort((a,b)=>a.x-b.x);objects.forEach((o,i)=>Object.assign(o,positions[i]));enemies.forEach((e,i)=>Object.assign(e,ep[i],{baseX:ep[i].x,baseY:ep[i].y}));return chest;}
 return null;
}
