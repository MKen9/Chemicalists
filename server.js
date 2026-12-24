const express=require("express"),http=require("http"),path=require("path"),{Server}=require("socket.io");
const E=require("./engine.js");
const app=express(),server=http.createServer(app),io=new Server(server,{maxHttpBufferSize:1e4});
app.use(express.static(path.join(__dirname,"public")));
app.get("/engine.js",(q,r)=>r.sendFile(path.join(__dirname,"engine.js")));
const rooms=new Map(),GRACE=30000,MAXROOMS=200;
function send(room,force){
 const st=room.st;if(!st)return;const evs=st.events.splice(0);
 for(const id of ["a","b"]){
  const p=room.players[id];if(!p?.socket)continue;
  const view=E.view(st,id),events=evs.filter(e=>e.to===id),key=JSON.stringify(view);
  if(force||events.length||key!==p.key){p.key=key;p.socket.emit("state",{view,events,now:Date.now()})}
 }
}
function newGame(room){
 room.st=E.createGame(true);room.rematch=new Set();
 for(const id of ["a","b"]){room.players[id].key="";room.players[id].socket?.emit("start")}
 send(room,true);
}
io.on("connection",socket=>{
 let room,id,count=0;
 const reset=setInterval(()=>count=0,1000);
 socket.on("join",m=>{
  const code=String(m?.code||"").trim().slice(0,20),token=String(m?.token||"").slice(0,40);
  if(room||!code||!token)return;
  let r=rooms.get(code);
  if(!r){if(rooms.size>=MAXROOMS)return socket.emit("notice","部屋が満員です。");r={code,players:{},st:null,rematch:new Set()};rooms.set(code,r)}
  const back=["a","b"].find(k=>r.players[k]?.token===token),free=["a","b"].find(k=>!r.players[k]);
  if(!back&&!free)return socket.emit("notice","この合言葉の部屋は対戦中です。");
  room=r;id=back||free;
  const p=room.players[id]||(room.players[id]={token});
  clearTimeout(p.timer);p.socket?.disconnect(true);p.socket=socket;p.key="";
  if(back&&room.st){socket.emit("resume");send(room,true)}
  else if(room.players.a&&room.players.b)newGame(room);
  else socket.emit("notice","相手を待っています…");
 });
 socket.on("act",a=>{
  if(!room?.st||++count>20)return;
  try{E.act(room.st,id,a,Date.now())}catch(e){console.warn("invalid action",e.message)}
  send(room);
 });
 socket.on("rematch",()=>{
  if(!room?.st?.over)return;room.rematch.add(id);
  if(room.rematch.size===2)newGame(room);else socket.emit("notice","相手の返事を待っています…");
 });
 socket.on("disconnect",()=>{
  clearInterval(reset);
  const p=room?.players[id];if(!p||p.socket!==socket)return;
  p.socket=null;
  p.timer=setTimeout(()=>{
   const st=room.st;
   if(st&&!st.over){st.over=true;st.winner=id==="a"?"b":"a";st.events.push({to:st.winner,type:"log",text:"相手の接続が切れました。"});send(room,true)}
   delete room.players[id];room.st=null;
   const other=Object.values(room.players)[0];
   if(!other)rooms.delete(room.code);else other.socket?.emit("notice","相手が退出しました。同じ合言葉で新しい相手を待っています。");
  },GRACE);
 });
});
setInterval(()=>{for(const r of rooms.values())if(r.st&&!r.st.over){E.tick(r.st,Date.now());send(r)}},100);
server.listen(process.env.PORT||3000,()=>console.log("http://localhost:"+(process.env.PORT||3000)));
