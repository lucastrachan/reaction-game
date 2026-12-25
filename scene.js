// The street, drawn from blocks. Neighbouring blocks of one colour become one shape, so the light changes fast.
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,L=-700,R=1100,W=R-L;
const draw=a=>{let o='',f='',d='';const end=()=>{if(d)o+=`<path fill="${f}" d="${d}"/>`;d=''};for(const[x,y,w,h,c]of a){if(c!==f){end();f=c}d+=`M${x} ${y}h${w}v${h}h${-w}z`}end();return o};
const g=(k,s)=>`<g class="${k}">${s}</g>`;
const SKY={wait:['#1b0f3b','#3a1550','#6d1d59','#a62a52','#d9483f'],go:['#04332f','#06564a','#0a7f5c','#17ab66','#4fd672']};
const sky=c=>{const a=[[L,-700,W,701,c[0]]];c.forEach((k,i)=>{a.push([L,i*96,W,97,k]);if(c[i+1])for(let n=0;n<4;n++)for(let x=L;x<R;x+=[48,24,12,12][n])a.push([x+n%2*6,i*96+72+n*6,6,6,c[i+1]])});return draw(a)};
const CC={k:'#17131f',r:'#e8263a',d:'#a3142c',w:'#fff4dc',b:'#6fd3ff',c:'#c9f1ff',g:'#8b8799',y:'#ffd23f',l:'#ff6a5e'};
const CAR=['kkk.....................................','kwk..........kkkkkkkk...................','krk.........kllllllllkk.................','krkk.......klbbbkbccbbkk................','kkrrkkkkkkkklbbbkbbccbbkkkkkkkkkk.......','.krlllllllllllllklllllllllllllllkkkk....','.krrrrrrrwwwwrrrkrrrrrrrrrrrrrrrrrryk...','gkrrkkkkrwkkwrrrkrrrrrrrrrrkkkkkrrryyk..','ggrkkkkkkwwkwrrrkrrrrrrrrrkkkkkkkrrrrk..','gkkkkggkkkddwdddkddddddddkkkggkkkdddkk..','..kkgwwgkkkkkkkkkkkkkkkkkkkgwwgkkkkkk...','..kkgwwgkk...............kkgwwgkk.......','...kkggkk.................kkggkk........','....kkkk...................kkkk.........'];
const CARART=(X,Y)=>draw(Object.keys(CC).flatMap(k=>CAR.flatMap((l,y)=>[...l].flatMap((c,x)=>c===k?[[X+x*6,Y+y*6,6,6,CC[k]]]:[]))));
const puff=(x,y,s,c)=>[[x+s,y,s*2,s*4,c],[x,y+s,s*4,s*2,c]];
const lamp=(x,y,c)=>[[x,y,36,36,c],[x-6,y+6,48,24,c],[x+6,y+6,12,6,'#ffffffcc']];
const light=(x,y)=>draw([[x+30,y+12,12,284,CC.k],[x,y,72,180,CC.k],[x+6,y+6,60,168,'#3b3350'],...lamp(x+18,y+14,'#4a1520'),...lamp(x+18,y+72,'#4a3a14'),...lamp(x+18,y+130,'#123d28')])+g('on-wait',draw(lamp(x+18,y+14,'#ff3140')))+g('on-go',draw(lamp(x+18,y+130,'#3dff86')));
const street=()=>{seed=7;const a=[];
 for(let i=0;i<120;i++)a.push([L+Math.floor(rnd()*W/6)*6,Math.floor(rnd()*80-40)*6,rnd()>.8?6:3,3,'#ffffffcc']);
 for(let x=L;x<R;){const w=6*(6+Math.floor(rnd()*6)),h=6*(12+Math.floor(rnd()*22));a.push([x,480-h,w,h,'#150c26']);for(let i=x+6;i<x+w-6;i+=12)for(let j=486-h;j<468;j+=12)if(rnd()>.55)a.push([i,j,6,6,rnd()>.3?'#ffc84a':'#7fd6ff']);x+=w}
 a.push([L,480,W,12,'#e8e2d0']);for(let x=L;x<R;x+=48)a.push([x,480,24,12,'#d3222a']);
 a.push([L,492,W,24,'#2b2140'],[L,516,W,400,'#37304a'],[L,516,W,6,'#52486b']);for(let x=L;x<R;x+=72)a.push([x,690,42,8,'#f2ead2']);
 for(let c=0;c<2;c++)for(let y=0;y<12;y++)for(let x=0;x<3;x++)if((x+y)%2===c)a.push([300+x*12,522+y*12,12,12,c?'#fff':CC.k]);return draw(a)};
const scene=()=>g('on-wait',sky(SKY.wait))+g('on-go',sky(SKY.go))+street()+light(288,238)
 +g('on-result',draw([...puff(20,618,10,'#d9d3e6'),...puff(66,604,13,'#f4f0fa'),...puff(-24,624,8,'#a9a2bd'),[18,658,180,6,CC.k],[150,590,60,4,'#fff'],[110,574,40,4,'#fff']]))
 +g('car',draw([[18,646,230,10,'#241e33']])+CARART(14,566))+g('on-early',draw([...puff(196,552,9,'#d9d3e6'),...puff(222,520,11,'#f4f0fa'),...puff(206,490,7,'#a9a2bd')]));
// Shows the whole street on any screen: taller screens see more sky, wider ones more city.
const fit=(el,a)=>{const w=Math.max(390,760*a),h=w/a;el.setAttribute('viewBox',`${195-w/2} ${760-h} ${w} ${h}`)};
const SAY={ready:()=>['Ready?','Tap to start'],wait:()=>['Wait...','Tap when it turns green'],go:()=>['TAP!',''],early:()=>['Too early','Tap to try again'],result:(ms,rec)=>[ms+' ms',rec?'New best! Tap to race again':'Tap to race again']};
