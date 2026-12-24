
/* id: [表示名, 攻撃力, 性質] */
const S={ZnSO4:["ZnSO₄",0,"無色の水溶液"],Pb:["Pb",0,"灰色の金属"],PbO2:["PbO₂",0,"褐色の固体"],CO:["CO",5,"有毒・還元性の気体"],Fe2O3:["Fe₂O₃",0,"赤褐色の固体（鉄鉱石）"],ZnO:["ZnO",0,"白色の固体"],Al2O3:["Al₂O₃",0,"白色の固体"],H2O2:["H₂O₂",0,"主に酸化剤"],I2:["I₂",0,"紫黒色の固体・酸化剤"],HI:["HI",8,"強酸・還元性"],NO:["NO",3,"無色・有毒の気体"],NO2:["NO₂",6,"赤褐色・有毒の気体"],CuO:["CuO",0,"黒色の固体"],CuCl2:["CuCl₂",0,"青緑色の塩"],ZnCl2:["ZnCl₂",0,"白色の塩"],CuNO32:["Cu(NO₃)₂",0,"青色の塩"],CuSO4:["CuSO₄",0,"青色の塩"],NaCl:["NaCl",0,"食塩"],CaCl2:["CaCl₂",0,"白色の塩"],NH4Cl:["NH₄Cl",0,"白色の塩"],Na2SO4:["Na₂SO₄",0,"白色の塩"],NaNO3:["NaNO₃",0,"白色の塩"],ARW:["HNO₃+3HCl（王水）",18,"金や白金も溶かす"],Fe:["Fe",0,"灰色の金属"],Cu:["Cu",0,"赤色の金属"],Zn:["Zn",0,"両性金属"],Al:["Al",0,"両性金属"],Pt:["Pt",0,"反応しにくい金属"],V2O5:["V₂O₅",0,"橙黄色の固体"],H2:["H₂",0,"可燃性。火がなければ無害"],O2:["O₂",0,"助燃性"],N2:["N₂",0,"安定"],Cl2:["Cl₂",7,"有毒・酸化力"],S:["S",0,"黄色の固体"],C:["C",0,"黒色の固体"],Na:["Na",4,"水分と激しく反応"],Ca:["Ca",2,"水と反応"],
H2O:["H₂O",0,"消火"],HCl:["HCl",9,"強酸"],CO2:["CO₂",0,"酸性酸化物・消火"],SO2:["SO₂",4,"有毒・還元性"],SO3:["SO₃",6,"酸性酸化物"],H2SO4:["H₂SO₄",14,"強酸・脱水作用"],NH3:["NH₃",5,"弱塩基・刺激臭"],HNO3:["HNO₃",12,"強酸・酸化力"],NaOH:["NaOH",8,"強塩基"],CaOH:["Ca(OH)₂",4,"強塩基"],CaO:["CaO",4,"水と発熱"],CaCO3:["CaCO₃",0,"酸と反応"]};
const COND=["そのまま混ぜる","点火・加熱","光を当てる","高温・高圧","放電","電気分解"];
/* [反応物, 条件, 生成物, 反応式] */
const RX=[
[{H2:2,O2:1},[1],{H2O:2},"2H₂ + O₂ → 2H₂O"],
[{H2:1,Cl2:1},[1,2],{HCl:2},"H₂ + Cl₂ → 2HCl（水溶液）"],
[{C:1,O2:1},[1],{CO2:1},"C + O₂ → CO₂"],
[{S:1,O2:1},[1],{SO2:1},"S + O₂ → SO₂"],
[{SO2:2,O2:1,V2O5:0},[1],{SO3:2},"2SO₂ + O₂ → 2SO₃"],
[{SO3:1,H2O:1},[0],{H2SO4:1},"SO₃ + H₂O → H₂SO₄"],
[{N2:1,H2:3,Fe:0},[3],{NH3:2},"N₂ + 3H₂ ⇄ 2NH₃"],
[{N2:1,O2:1},[4],{NO:2},"N₂ + O₂ → 2NO"],
[{NH3:4,O2:5,Pt:0},[1],{NO:4,H2O:6},"4NH₃ + 5O₂ → 4NO + 6H₂O"],
[{NO:2,O2:1},[0],{NO2:2},"2NO + O₂ → 2NO₂"],
[{NO2:3,H2O:1},[0],{HNO3:2,NO:1},"3NO₂ + H₂O → 2HNO₃ + NO"],
[{Na:2,H2O:2},[0],{NaOH:2,H2:1},"2Na + 2H₂O → 2NaOH + H₂"],
[{Ca:1,H2O:2},[0],{CaOH:1,H2:1},"Ca + 2H₂O → Ca(OH)₂ + H₂"],
[{Ca:2,O2:1},[1],{CaO:2},"2Ca + O₂ → 2CaO"],
[{CaO:1,H2O:1},[0],{CaOH:1},"CaO + H₂O → Ca(OH)₂"],
[{CaO:1,CO2:1},[0],{CaCO3:1},"CaO + CO₂ → CaCO₃"],
[{CaOH:1,CO2:1},[0],{CaCO3:1,H2O:1},"Ca(OH)₂ + CO₂ → CaCO₃ + H₂O"],
[{CaCO3:1},[1],{CaO:1,CO2:1},"CaCO₃ → CaO + CO₂"],
[{Cu:2,O2:1},[1],{CuO:2},"2Cu + O₂ → 2CuO"],
[{CuO:1,H2:1},[1],{Cu:1,H2O:1},"CuO + H₂ → Cu + H₂O"],
[{CuO:1,HCl:2},[0],{CuCl2:1,H2O:1},"CuO + 2HCl → CuCl₂ + H₂O"],
[{Zn:1,HCl:2},[0],{ZnCl2:1,H2:1},"Zn + 2HCl → ZnCl₂ + H₂"],
[{Cu:1,HNO3:4},[0],{CuNO32:1,NO2:2,H2O:2},"Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O"],
[{Cu:1,H2SO4:2},[1],{CuSO4:1,SO2:1,H2O:2},"Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O（加熱）"],
[{HCl:1,NaOH:1},[0],{NaCl:1,H2O:1},"HCl + NaOH → NaCl + H₂O"],
[{HCl:2,CaOH:1},[0],{CaCl2:1,H2O:2},"2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O"],
[{HCl:2,CaCO3:1},[0],{CaCl2:1,H2O:1,CO2:1},"2HCl + CaCO₃ → CaCl₂ + H₂O + CO₂"],
[{HCl:1,NH3:1},[0],{NH4Cl:1},"HCl + NH₃ → NH₄Cl"],
[{H2SO4:1,NaOH:2},[0],{Na2SO4:1,H2O:2},"H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O"],
[{HNO3:1,NaOH:1},[0],{NaNO3:1,H2O:1},"HNO₃ + NaOH → NaNO₃ + H₂O"],
[{Na:2,Cl2:1},[1],{NaCl:2},"2Na + Cl₂ → 2NaCl"],
[{Ca:1,Cl2:1},[1],{CaCl2:1},"Ca + Cl₂ → CaCl₂"],
[{NH4Cl:2,CaOH:1},[1],{CaCl2:1,NH3:2,H2O:2},"2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O"],
[{HNO3:1,HCl:3},[0],{ARW:1},"HNO₃ + 3HCl → NOCl + Cl₂ + 2H₂O（王水：濃硝酸と濃塩酸を体積比1:3）"],
[{Fe2O3:1,H2:3},[1],{Fe:2,H2O:3},"Fe₂O₃ + 3H₂ → 2Fe + 3H₂O"],
[{Fe2O3:1,CO:3},[1],{Fe:2,CO2:3},"Fe₂O₃ + 3CO → 2Fe + 3CO₂（高炉）"],
[{Fe2O3:1,Al:2},[1],{Fe:2,Al2O3:1},"Fe₂O₃ + 2Al → 2Fe + Al₂O₃（テルミット反応）"],
[{C:1,CO2:1},[1],{CO:2},"C + CO₂ → 2CO"],
[{CuO:2,C:1},[1],{Cu:2,CO2:1},"2CuO + C → 2Cu + CO₂"],
[{ZnO:1,C:1},[1],{Zn:1,CO:1},"ZnO + C → Zn + CO"],
[{Al2O3:2},[5],{Al:4,O2:3},"2Al₂O₃ → 4Al + 3O₂（氷晶石を加えた溶融塩電解）",4],
[{NaCl:2},[5],{Na:2,Cl2:1},"2NaCl → 2Na + Cl₂（溶融塩電解）",3.2],
[{CaCl2:1},[5],{Ca:1,Cl2:1},"CaCl₂ → Ca + Cl₂（溶融塩電解）",3.5],
[{H2O2:2},[1],{H2O:2,O2:1},"2H₂O₂ → 2H₂O + O₂"],
[{H2O2:1,SO2:1},[0],{H2SO4:1},"H₂O₂ + SO₂ → H₂SO₄"],
[{H2O2:1,Cu:1,HCl:2},[0],{CuCl2:1,H2O:2},"Cu + H₂O₂ + 2HCl → CuCl₂ + 2H₂O"],
[{H2:1,I2:1},[1],{HI:2},"H₂ + I₂ ⇄ 2HI"],
[{H2O:2,I2:1,SO2:1},[0],{HI:2,H2SO4:1},"I₂ + SO₂ + 2H₂O → 2HI + H₂SO₄"],
[{H2O2:1,HI:2},[0],{I2:1,H2O:2},"H₂O₂ + 2HI → I₂ + 2H₂O"],
[{ZnO:1,H2SO4:1},[0],{ZnSO4:1,H2O:1},"ZnO + H₂SO₄ → ZnSO₄ + H₂O"],
[{CuO:1,H2SO4:1},[0],{CuSO4:1,H2O:1},"CuO + H₂SO₄ → CuSO₄ + H₂O"],
[{PbO2:1,C:2},[1],{Pb:1,CO:2},"PbO₂ + 2C → Pb + 2CO"],
[{PbO2:1,H2:2},[1],{Pb:1,H2O:2},"PbO₂ + 2H₂ → Pb + 2H₂O"],
[{H2O:2},[5],{H2:2,O2:1},"2H₂O → 2H₂ + O₂（電気分解）",1.23],
[{CuCl2:1},[5],{Cu:1,Cl2:1},"CuCl₂ → Cu + Cl₂（電気分解）",1],
[{ZnCl2:1},[5],{Zn:1,Cl2:1},"ZnCl₂ → Zn + Cl₂（溶融塩電解）",2.1]];
/* 防御の効果: DEF[攻撃][防御] = 防げる割合 */
const acid={NaOH:1,CaOH:1,CaCO3:1,NH3:1,CaO:1},gas={NaOH:1,CaOH:1},base={HCl:1,HNO3:1,H2SO4:1,CO2:.5,SO2:.5};
const DEF={HCl:acid,HNO3:acid,H2SO4:{NaOH:1,CaOH:1,CaO:.5,CaCO3:.5,NH3:.5},Cl2:gas,SO2:gas,SO3:gas,NaOH:base,CaOH:base,CaO:base,NH3:{HCl:1,H2SO4:1,HNO3:1,H2O:1},Na:{},Ca:{},fire:{H2O:1,CO2:1}};
const METAL=["Fe","Cu","Zn","Al","Pt"],CPU_SH=["Fe","Cu","Zn","Al"],SOL=["HCl","H2SO4","HNO3","NaOH","CaOH","NH3","H2O"],COL={Pt:"#aebbd6",Fe:"#9aa0a8",Cu:"#d98a55",Zn:"#b4c6d4",Al:"#e3e8ee"};
/* その液体で溶ける金属（常温） */
const DIS={HCl:["Zn","Fe","Al"],H2SO4:["Zn"],HNO3:["Cu","Zn"],NaOH:["Al","Zn"],CaOH:["Al","Zn"]};
const FOE=["HNO3","HCl","Cl2","NaOH","H2SO4","fire"],CPU=["NaOH","CaCO3","HCl","H2O"];
/* ===== 判定エンジン（画面に依存しない。サーバーでもそのまま使う） ===== */
const IGN={H2:11,C:9,S:7,Na:8,Ca:8},HEAT=["そのまま","加熱","点火"],STAY=["H2SO4","NaOH","CaOH","CaCO3","CaO"],CAT=["Pt","V2O5"],DRY=6000,MOVE=1500,COL_T=3000,FLY=900;
const ZN={me:"自分の陣地",field:"フィールド",foe:"相手の陣地"},ZS=["me","field","foe"],MIR={me:"foe",field:"field",foe:"me"},LABMAX=100,REV=10;
const LABM={Fe:[8,1],Cu:[5,1],Zn:[3,1],Al:[4,1],Pt:[6,1],Pb:[2,1],Fe2O3:[1.5,0],CuO:[5,0],ZnO:[1.5,0],Al2O3:[4,0]};
const LNOTE={Fe2O3:"鉄さびで脆く、性能が大きく落ちる",CuO:"青銅のように強度は落ちず、電気だけ通さない",ZnO:"粉状で脆く、強度が半減する",Al2O3:"酸化皮膜が強く、強度は落ちにくい"};
const MAIN={Fe2O3:"Fe",CuO:"Cu",ZnO:"Zn",Al2O3:"Al"},metalOf=k=>MAIN[k]||k;
DEF.H2SO4h=DEF.H2SO4;DIS.H2SO4h=["Fe","Cu","Zn","Al"];DEF.ARW=acid;DIS.ARW=METAL;DEF.NO2=gas;DEF.NO={};DEF.HI=acid;DIS.HI=["Zn","Fe","Al"];DEF.CO={};
const COVERS=["NaOH","CaOH","CaCO3","NH3","HCl","H2O","CO2"];
const canAtk=k=>S[k][1]>0||IGN[k]>0,r2=x=>Math.round(x*100)/100,name=k=>S[k][0];
const POOL=["H2","O2","N2","Cl2","S","C","Fe2O3","CuO","ZnO","Al2O3","NaCl","CaCl2","I2","H2O2","PbO2","Pt","V2O5"];
const LIM={dan:3,pb:10},BV={dan:1.1,pb:2};
const MAKES=[["dan","ダニエル電池（1.1 V）：正極にCu＋Cuの塩の溶液、負極にZn＋Znの塩の溶液。電気分解に3回使うと消耗する。"],["pb","鉛蓄電池（2.0 V）：正極PbO₂、負極Pb、溶液H₂SO₄。電気分解に10回使うと寿命でなくなる。"],["regen","ダニエル電池の再生：消耗した電池の正極側にCuの塩、負極にZnを加える。"]];
const pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>[...a].sort(()=>Math.random()-.5);
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const wet=(c,t=Date.now())=>c&&(STAY.includes(c.k)||t-c.t<DRY)?c:null;
const labMain=L=>Object.entries(L.parts).sort((a,b)=>b[1]-a[1])[0]?.[0]||"";
const NEXT=z=>z==="field"?["me","foe"]:["field"];
function attackOf(k,h){
 if(h&&IGN[k])return{k:"fire",p:IGN[k],n:`炎（${name(k)}）`};
 if(h===1&&k==="H2SO4")return{k:"H2SO4h",p:16,n:"熱H₂SO₄"};
 return{k,p:S[k][1],n:name(k)};
}
const boom=A=>A.n==="炎（H₂）";
function targetFor(att,def){
 if(def.z===att.z&&att.z!==def.home)return"char";
 if(att.z===def.home)return"lab";
 return"";
}
/* ---- 状態 ---- */
const side=(id,hp,home,d,parts,cond)=>({id,hp,max:hp,home,z:home,inv:{},batt:[],bid:0,job:null,lab:{parts,d,cond,coat:null}});
function createGame(pvp){return{over:false,winner:null,events:[],queue:[],players:{a:side("a",70,"me",0,{},false),b:pvp?side("b",70,"foe",0,{},false):side("b",60,"foe",20,{Fe:20},true)}}}
const opp=(st,p)=>st.players[p.id==="a"?"b":"a"];
const tell=(st,p,text)=>st.events.push({to:p.id,type:"log",text});
const see=(st,p,text)=>{const o=opp(st,p);if(o.z===p.z)tell(st,o,text)};
const found=(st,p,page,key,val=1)=>st.events.push({to:p.id,type:"found",page,key,val});
const zname=(p,z)=>ZN[p.id==="a"?z:MIR[z]];
const take=(inv,k,n)=>{inv[k]=r2(inv[k]-Math.min(n,inv[k]));if(inv[k]<.01)delete inv[k]};
const give=(inv,k,n)=>{inv[k]=r2((inv[k]||0)+n)};
const owns=(p,k)=>typeof k==="string"&&has(p.inv,k);
function atShop(st,p){
 if(p.z!==p.home){tell(st,p,"合成・作成・研究所の作業は、自分の陣地でしかできない。");return false}
 if(p.lab.d<=0){tell(st,p,"先に「研究所」タブで金属を使い、研究所を建てよう。");return false}
 return true;
}
/* ---- プレイヤーの行動（どちらの側も同じ） ---- */
const ACT={
 move(st,p,a,t){const to=p.id==="a"?a.to:MIR[a.to];if(!NEXT(p.z).includes(to))return;p.job={t:"mv",to,end:t+MOVE};tell(st,p,`${zname(p,to)}へ移動中…`)},
 collect(st,p,a,t){if(p.z!=="field")return tell(st,p,"収集はフィールドでしかできない。");p.job={t:"col",end:t+COL_T};tell(st,p,"収集を始めた。（3秒間は動けない）");see(st,p,"相手は収集を始めた。")},
 mix(st,p,a){
  if(!atShop(st,p)||!Array.isArray(a.sel)||!Number.isInteger(a.cond))return;
  const sel=[...new Set(a.sel)],ids=sel.filter(x=>String(x)[0]==="#"),subs=sel.filter(x=>String(x)[0]!=="#");
  if(subs.length>3||ids.length>6||!subs.every(k=>owns(p,k)))return;
  const key=[...subs].sort().join(),r=RX.find(r=>Object.keys(r[0]).sort().join()===key&&r[1].includes(a.cond));
  if(!r)return tell(st,p,"反応は起こらなかった。物質の組み合わせと条件を見直そう。");
  const[need,,made,eq,vmin]=r;let bts=[],V=0;
  if(a.cond===5){
   if(!p.lab.cond)return tell(st,p,"研究所が電気を通さない（酸化物だけで建てた）。金属を加えて配線しよう。");
   const bs=p.batt.filter(b=>ids.includes("#"+b.id));bts=bs.filter(b=>b.use<LIM[b.type]);
   if(!bts.length)return tell(st,p,bs.length?"電池が消耗している。「作成」タブで再生しよう。":"電気分解には電池が必要。「作成」タブで電池を作ろう。");
   V=r2(bts.reduce((v,b)=>v+BV[b.type],0));
   if(V<vmin)return tell(st,p,`電圧が足りない。直列につないだ電池は${V} V、この電気分解には約${vmin} V必要。`);
  }
  const miss=Object.keys(need).filter(k=>!owns(p,k));
  if(miss.length)return tell(st,p,`${miss.map(k=>name(k)).join("、")}が足りない。`);
  const ext=Math.min(2,...Object.entries(need).filter(([,v])=>v).map(([k,v])=>p.inv[k]/v));
  if(ext<.25)return tell(st,p,"量が少なすぎて反応がほとんど進まなかった。");
  for(const k in need)if(need[k])take(p.inv,k,need[k]*ext);
  for(const k in made)give(p.inv,k,made[k]*ext);
  let m=`合成成功！ ${eq}<br>${Object.entries(made).map(([k,v])=>`${name(k)} ${r2(v*ext)} mol`).join("、")}を入手。`;
  if(bts.length){
   bts.forEach(b=>b.use++);
   if(bts.some(b=>b.type==="pb"&&b.use>=LIM.pb))m+="<br>鉛蓄電池が寿命でゴミになって消えた。";
   if(bts.some(b=>b.type==="dan"&&b.use>=LIM.dan))m+="<br>ダニエル電池が消耗した。再生できる。";
   p.batt=p.batt.filter(b=>!(b.type==="pb"&&b.use>=LIM.pb));
   m+=`<br>電池${bts.length}個を直列（${V} V）で使用。`;
  }
  tell(st,p,m);found(st,p,"mix",eq);see(st,p,"相手は物質を合成した。");
 },
 make(st,p,a){
  if(!atShop(st,p)||!a.mk)return;
  const{ep,en,sp,sn,bt}=a.mk,CU=["CuSO4","CuCl2","CuNO32"],ZN2=["ZnSO4","ZnCl2"],all=x=>x.every(k=>owns(p,k));
  if(bt&&!ep&&!sn&&CU.includes(sp)&&en==="Zn"&&all([sp,en])){
   const b=p.batt.find(x=>x.id==bt&&x.type==="dan");
   if(b){take(p.inv,sp,1);take(p.inv,en,1);b.use=0;tell(st,p,"ダニエル電池を再生した。正極側のCu²⁺と負極のZnを補った。");return found(st,p,"make","regen")}
  }
  const type=ep==="Cu"&&en==="Zn"&&CU.includes(sp)&&ZN2.includes(sn)&&all([ep,en,sp,sn])?"dan":ep==="PbO2"&&en==="Pb"&&sp==="H2SO4"&&!sn&&all([ep,en,sp])?"pb":"";
  if(!type)return tell(st,p,ep==="Zn"&&en==="Cu"?"イオン化傾向の大きいZnが負極になる。正極と負極を入れ替えよう。":"電池にならなかった。材料は何も使っていない。");
  [ep,en,sp,sn].filter(Boolean).forEach(k=>take(p.inv,k,1));p.batt.push({id:++p.bid,type,use:0});
  tell(st,p,`${type==="dan"?"ダニエル電池":"鉛蓄電池"}を作った！`);found(st,p,"make",type);see(st,p,"相手は電池を作った。");
 },
 lab(st,p,a){
  const k=a.k,L=p.lab;if(!owns(p,k)||!has(LABM,k))return;
  if(p.z!==p.home)return tell(st,p,"研究所は自分の陣地でしか作業できない。");
  if(L.d>=LABMAX)return tell(st,p,"研究所の耐久は上限。");
  take(p.inv,k,1);const[v,c]=LABM[k];L.parts[k]=(L.parts[k]||0)+v;L.d=Math.min(LABMAX,r2(L.d+v));if(c)L.cond=true;
  tell(st,p,`${name(k)}を1 mol使い、研究所の耐久が+${v}。${LNOTE[k]?`<br>${LNOTE[k]}。`:""}`);found(st,p,"lab",k);see(st,p,`相手は${name(k)}で研究所を強化した。`);
 },
 cover(st,p,a,t){
  const c=a.k,L=p.lab;if(!owns(p,c)||METAL.includes(c)||CAT.includes(c))return;
  if(p.z!==p.home||L.d<=0)return tell(st,p,"壁のカバーは、建てた自分の研究所でしかできない。");
  take(p.inv,c,1);if(Object.values(DEF).some(o=>has(o,c)))found(st,p,"cov",c);
  const main=metalOf(labMain(L));
  if(DIS[c]?.includes(main)){L.d=Math.max(0,r2(L.d-3));L.coat=null;tell(st,p,`${name(c)}で${main}の壁が溶けた！ 耐久 −3`)}
  else{L.coat={k:c,t};tell(st,p,`研究所の壁を${name(c)}でカバーした。`);see(st,p,`相手は研究所の壁を${name(c)}でカバーした。`)}
 },
 attack(st,p,a,t){
  const k=a.k,o=opp(st,p);if(!owns(p,k)||CAT.includes(k)||![0,1,2].includes(a.heat))return;
  const A=attackOf(k,a.heat);
  if(!A.p)return tell(st,p,`${A.n}はそのままでは攻撃にならない。点火などが必要。`);
  const kind=targetFor(p,o);if(!kind)return tell(st,p,"ここには攻撃できる対象がいない。");
  take(p.inv,k,1);found(st,p,"atk",A.n,A.p);
  st.events.push({to:p.id,type:"shot",dir:"a",label:A.n});
  if(o.z===p.z)st.events.push({to:o.id,type:"shot",dir:"b",label:A.n});
  if(boom(A)){
   p.hp=Math.max(0,p.hp-A.p);tell(st,p,`H₂が爆発！ 自分も<b>${A.p}ダメージ</b>`);see(st,p,"相手はH₂の爆発に自分も巻き込まれた。");
   impact(st,p,A,kind,t);if(!p.hp&&!st.over)ko(st,p);
  }else{tell(st,p,`${A.n}を発射！`);see(st,p,`相手の${A.n}が飛んできた！`);st.queue.push({at:t+FLY,id:p.id,A,kind})}
 }
};
function act(st,id,a,t){
 const p=st.players[id];if(st.over||!p||!a||!has(ACT,a.type))return;
 if(p.job)return tell(st,p,"移動中や収集中は動けない。");
 ACT[a.type](st,p,a,t);
}
function impact(st,p,A,kind,t){
 const o=opp(st,p);
 if(targetFor(p,o)!==kind){tell(st,p,`${A.n}は外れた。`);tell(st,o,`相手の${A.n}は外れた。`);return}
 if(kind==="char"){
  o.hp=Math.max(0,o.hp-A.p);tell(st,p,`${A.n}が相手に命中！ <b>${A.p}ダメージ</b>`);tell(st,o,`相手の${A.n}が命中！ <b>${A.p}ダメージ</b>`);
  if(!o.hp)ko(st,o);return;
 }
 const L=o.lab,c=wet(L.coat,t),main=metalOf(labMain(L)),cv=c?DEF[A.k]?.[c.k]||0:0,corr=!!main&&DIS[A.k]?.includes(main),dmg=Math.round(A.p*(1-cv)*(corr?1.5:1));
 L.d=Math.max(0,r2(L.d-dmg));
 const m=`${cv===1?"完全に防がれた":cv?"一部防がれた":"防げなかった"}${corr?`（${main}の壁が溶けて被害拡大）`:""}。<b>耐久 −${dmg}</b>`;
 tell(st,p,`${A.n}が相手の研究所に：${m}`);tell(st,o,`相手の${A.n}が研究所に：${m}`);
 if(cv)found(st,o,"blk",c.k,A.n);
}
function ko(st,p){
 const o=opp(st,p);
 if(p.lab.d>0){p.hp=p.max;p.lab.d=Math.max(0,r2(p.lab.d-REV));p.z=p.home;p.job=null;tell(st,p,`倒れたが、研究所で復活した！（耐久 −${REV}）`);tell(st,o,"相手は倒れたが、研究所で復活した！")}
 else{st.over=true;st.winner=o.id;tell(st,p,"研究所が壊れていて復活できない…");tell(st,o,"相手は復活できない！")}
}
function tick(st,t){
 if(st.over)return;
 for(const p of Object.values(st.players)){
  const j=p.job;if(!j||t<j.end)continue;p.job=null;const o=opp(st,p);
  if(j.t==="mv"){
   const was=o.z===p.z;p.z=j.to;tell(st,p,`${zname(p,j.to)}に到着した。`);
   if(o.z===p.z&&!was){tell(st,p,"相手と同じ場所になった！");tell(st,o,"相手が現れた！")}else if(was&&o.z!==p.z)tell(st,o,"相手が去っていった。");
  }else{
   const got=shuffle(POOL.slice(2)).slice(0,3);give(p.inv,"H2",3);give(p.inv,"O2",3);got.forEach(k=>give(p.inv,k,2));
   tell(st,p,`収集完了：H₂ 3 mol、O₂ 3 mol、${got.map(k=>name(k)+" 2 mol").join("、")}`);see(st,p,"相手は収集を終えた。");
  }
 }
 for(const q of st.queue.filter(q=>t>=q.at))if(!st.over)impact(st,st.players[q.id],q.A,q.kind,t);
 st.queue=st.queue.filter(q=>t<q.at);
}
/* そのプレイヤーに見せてよい情報だけを返す。どちらにも自分の陣地が "me" になる */
function view(st,id){
 const p=st.players[id],o=opp(st,p),mz=z=>id==="a"?z:MIR[z],copy=x=>JSON.parse(JSON.stringify(x));
 const you=copy(p);you.z=mz(p.z);you.home="me";if(you.job?.to)you.job.to=mz(you.job.to);
 const atLab=p.z===o.home;
 return{over:st.over,won:st.winner===id,you,opp:{hp:o.hp,max:o.max,home:"foe",z:o.z===p.z?mz(o.z):null,lab:atLab?copy(o.lab):{d:o.lab.d,parts:{},cond:false,coat:null}}};
}
/* ---- 練習相手（CPU）：人間と同じ view と行動だけを使う ---- */
let VAL;
function values(){
 const v={};for(const k in S)v[k]=Math.max(S[k][1],IGN[k]?IGN[k]*.3:0,has(LABM,k)?LABM[k][0]*1.5:0,k==="H2SO4"?16:0,1);
 for(let n=0;n<4;n++)for(const[need,,made]of RX){const out=Object.entries(made).reduce((t,[k,c])=>t+v[k]*c,0),ins=Object.entries(need).filter(([,c])=>c),tot=ins.reduce((t,[,c])=>t+c,0);ins.forEach(([k])=>v[k]=Math.max(v[k],.6*out/tot))}
 return v;
}
function botReaction(me){
 const I=me.inv;let best=null;VAL=VAL||values();
 if(me.lab.d<=0)return null;
 for(const[need,conds,made,,vmin]of RX){
  if(!Object.keys(need).every(k=>I[k]))continue;
  const ids=[];
  if(conds.includes(5)){let V=0;for(const b of me.batt){if(V>=vmin)break;if(b.use<LIM[b.type]){ids.push("#"+b.id);V+=BV[b.type]}}if(!me.lab.cond||V<vmin)continue}
  const ext=Math.min(2,...Object.entries(need).filter(([,c])=>c).map(([k,c])=>I[k]/c));if(ext<.25)continue;
  const sum=o=>Object.entries(o).reduce((t,[k,c])=>t+VAL[k]*c,0),gain=(sum(made)-sum(need))*ext*(.8+Math.random()*.4);
  if(gain>.5&&(!best||gain>best.gain))best={gain,a:{type:"mix",sel:[...Object.keys(need),...ids],cond:conds[0]}};
 }
 return best?.a;
}
function bot(v){
 const me=v.you,o=v.opp,I=me.inv,L=me.lab;if(v.over||me.job)return null;
 const t=targetFor(me,o),atk=Object.keys(I).filter(k=>!CAT.includes(k)).flatMap(k=>[0,1,2].map(heat=>({k,heat,A:attackOf(k,heat)}))).filter(x=>x.A.p>0&&(!boom(x.A)||(t==="char"&&o.hp<=x.A.p&&me.hp>x.A.p))).sort((a,b)=>b.A.p-a.A.p);
 const mats=Object.keys(I).filter(k=>has(LABM,k)).sort((a,b)=>LABM[b][0]-LABM[a][0]);
 if(t&&atk.length&&Math.random()<.65){const main=metalOf(labMain(o.lab)),x=(t==="lab"&&atk.find(x=>DIS[x.A.k]?.includes(main)))||(Math.random()<.7?atk[0]:pick(atk));return{type:"attack",k:x.k,heat:x.heat}}
 const react=botReaction(me),build=mats.length&&L.d<60;
 if(me.z==="me"){
  if(build)return{type:"lab",k:mats[0]};
  const main=metalOf(labMain(L)),cov=COVERS.filter(k=>I[k]&&!DIS[k]?.includes(main));
  if(cov.length&&L.d>0&&!wet(L.coat)&&Math.random()<.3)return{type:"cover",k:pick(cov)};
  if(!me.batt.length&&L.d>0){
   if(I.PbO2&&I.Pb&&I.H2SO4)return{type:"make",mk:{ep:"PbO2",en:"Pb",sp:"H2SO4",sn:"",bt:""}};
   const sp=["CuSO4","CuCl2","CuNO32"].find(k=>I[k]),sn=["ZnSO4","ZnCl2"].find(k=>I[k]);
   if(I.Cu&&I.Zn&&sp&&sn)return{type:"make",mk:{ep:"Cu",en:"Zn",sp,sn,bt:""}};
  }
  if(react)return react;
 }
 let want;
 if(!atk.length&&!react&&!mats.length)want="field";
 else if(build||react)want="me";
 else if(atk.length)want=o.z&&o.z!=="foe"?o.z:o.lab.d>0?"foe":"field";
 else want="field";
 if(want===me.z){
  if(me.z==="field")return{type:"collect"};
  if(me.z==="me")want="field";else return null;
 }
 return{type:"move",to:ZS[ZS.indexOf(me.z)+(ZS.indexOf(want)>ZS.indexOf(me.z)?1:-1)]};
}
if(typeof module!=="undefined")module.exports={createGame,act,tick,view,bot};
