(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathRobotRoute=m})(globalThis,function(){
"use strict";
const version="RR1",levels=[1,2,3],perLevel=8,commands=["F","L","R"],limit=24,headings=["north","east","south","west"],vectors=[[0,-1],[1,0],[0,1],[-1,0]],arrows=["↑","→","↓","←"],names=["上","右","下","左"],labels={F:"前へ 1マス",L:"左に 90°",R:"右に 90°"},icons={F:"↑",L:"↶",R:"↷"};
// A fixed and deliberately small set of maps, authored in three bands.
// S is start, G is goal, # is blocked. Coordinates are in screen order.
const maps={
1:[
["east",["....","S..G","....","...."]],
["north",["...G","....","....",".S.."]],
["west",["....","G...","....","..S."]],
["south",[".S..","....","...G","...."]],
["east",["G...","....",".S..","...."]],
["north",["....","....","..G.","...S"]],
["west",["....","...S","....",".G.."]],
["south",["....","..G.","S...","...."]]],
2:[
["east",[".....","S.#.G","..#..",".....","....."]],
["north",["....G",".###.",".....",".#...","S...."]],
["south",["..S..",".###.",".....","..#..","G...."]],
["west",[".....","G.#.S","..#..",".....","....."]],
["east",["S.#..","..#..","..#G.",".....","....."]],
["north",[".....",".G...",".###.","....S","....."]],
["west",["....S",".###.",".....",".#.#.","..G.."]],
["south",["S....",".#.#.",".#...","...#G","....."]]],
3:[
["east",[".....","S.#.G","..#..",".....","....."],"north"],
["north",["....G",".###.",".....",".#...","S...."],"west"],
["south",["..S..",".###.",".....","..#..","G...."],"east"],
["west",[".....","G.#.S","..#..",".....","....."],"south"],
["east",["S.#..","..#..","..#G.",".....","....."],"west"],
["north",[".....",".G...",".###.","....S","....."],"north"],
["west",["....S",".###.",".....",".#.#.","..G.."],"south"],
["south",["S....",".#.#.",".#...","...#G","....."],"east"]]};
const key=(x,y)=>x+","+y;
const inside=(q,x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<q.n&&y<q.n;
const stateKey=s=>key(s.x,s.y)+","+s.heading;
function startState(q){return {x:q.start[0],y:q.start[1],heading:q.heading}}
function atGoal(q,s){return s.x===q.goal[0]&&s.y===q.goal[1]&&(q.goalHeading===null||s.heading===q.goalHeading)}
function advance(q,state,command){if(!commands.includes(command))throw RangeError("robot command");if(!inside(q,state.x,state.y)||q.walls.includes(key(state.x,state.y))||!Number.isInteger(state.heading)||state.heading<0||state.heading>3)throw RangeError("robot state");
 if(command==="L"||command==="R")return {state:{...state,heading:(state.heading+(command==="L"?3:1))%4},error:null};
 const [dx,dy]=vectors[state.heading],x=state.x+dx,y=state.y+dy;
 if(!inside(q,x,y))return {state:{...state},error:"edge",attempt:[x,y]};
 if(q.walls.includes(key(x,y)))return {state:{...state},error:"wall",attempt:[x,y]};
 return {state:{x,y,heading:state.heading},error:null}
}
function simulate(q,program){if(!Array.isArray(program)||program.length>limit||program.some(c=>!commands.includes(c)))throw RangeError("robot program");let state=startState(q),frames=[{state,command:null,error:null}],error=null;for(const command of program){const r=advance(q,state,command);state=r.state;frames.push({...r,command});if(r.error){error=r.error;break}}return {frames,error,success:!error&&program.length>0&&atGoal(q,state),atGoal:atGoal(q,state),state}}
function shortest(q){const first=startState(q),queue=[{state:first,program:[]}],seen=new Set([stateKey(first)]);for(let i=0;i<queue.length;i++){const {state,program}=queue[i];if(atGoal(q,state))return program;if(program.length>=limit)continue;for(const c of commands){const r=advance(q,state,c),k=stateKey(r.state);if(r.error||seen.has(k))continue;seen.add(k);queue.push({state:r.state,program:[...program,c]})}}return null}
function question(level,index){if(!levels.includes(level)||!Number.isInteger(index)||index<0||index>=perLevel)throw RangeError("robot question");const [face,rows,goalFace]=maps[level][index],n=rows.length,walls=[];let start,goal;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=rows[y][x];if(c==="S")start=[x,y];if(c==="G")goal=[x,y];if(c==="#")walls.push(key(x,y))}const q={id:version+"-"+level+"-"+(index+1),level,index,n,start,goal,heading:headings.indexOf(face),goalHeading:goalFace?headings.indexOf(goalFace):null,walls};if(!start||!goal||rows.some(r=>r.length!==n)||q.heading<0)throw Error("map "+q.id);const solution=shortest(q);if(!solution||!solution.length||solution.length>limit||!simulate(q,solution).success)throw Error("unsolved "+q.id);return {...q,solution}}
function parseLevel(raw){const n=Number(raw);return levels.includes(n)?n:1}
return {version,levels,perLevel,commands,limit,headings,arrows,names,labels,icons,startState,atGoal,advance,simulate,shortest,question,parseLevel};
});
