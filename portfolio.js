'use client';
/* eslint-disable @next/next/no-img-element */
/*
  Moon Markets - Next.js (App Router) single-file page.
  Put this file at app/page.js. Plain JavaScript, Tailwind classes only (no extra npm packages).
*/
import { useState, useEffect, useRef, useReducer } from 'react';

const BAR=9e5,NB=70080,RM=5,AX=72,TAX=22,FEE=.001,DEF_N=90,START=10000;
let INR=95;
const TFM={'15m':15,'1h':60,'4h':240,'1D':1440,'1W':10080,'1M':-1};
const TMS=tf=>TFM[tf]>0?TFM[tf]*6e4:2.63e9;
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const COINS=[
 {s:'MOON',id:'mooncoin',n:'Mooncoin',p:.001,v:.012,pre:1,min:1,ch24:0,sp:new Array(48).fill(.001)},
 {s:'BTC',id:'bitcoin',n:'Bitcoin',p:59923,v:.009},
 {s:'ETH',id:'ethereum',n:'Ethereum',p:1663,v:.013},
 {s:'SOL',id:'solana',n:'Solana',p:71.72,v:.022},
 {s:'BNB',id:'binancecoin',n:'BNB',p:554.2,v:.011},
 {s:'XRP',id:'ripple',n:'XRP',p:.9486,v:.018},
 {s:'DOGE',id:'dogecoin',n:'Dogecoin',p:.09,v:.024},{s:'ADA',id:'cardano',n:'Cardano',p:.28,v:.021},{s:'TRX',id:'tron',n:'TRON',p:.21,v:.014},{s:'AVAX',id:'avalanche-2',n:'Avalanche',p:14,v:.023},{s:'LINK',id:'chainlink',n:'Chainlink',p:9.5,v:.022},
 {s:'DOT',id:'polkadot',n:'Polkadot',p:1.9,v:.022},{s:'TON',id:'the-open-network',n:'Toncoin',p:1.8,v:.02},{s:'SHIB',id:'shiba-inu',n:'Shiba Inu',p:.0000085,v:.026},{s:'LTC',id:'litecoin',n:'Litecoin',p:52,v:.016},{s:'BCH',id:'bitcoin-cash',n:'Bitcoin Cash',p:330,v:.017},
 {s:'NEAR',id:'near',n:'NEAR Protocol',p:1.6,v:.025},{s:'UNI',id:'uniswap',n:'Uniswap',p:5.2,v:.024},{s:'APT',id:'aptos',n:'Aptos',p:3.4,v:.026},{s:'ICP',id:'internet-computer',n:'Internet Computer',p:3.2,v:.026},{s:'ETC',id:'ethereum-classic',n:'Ethereum Classic',p:14,v:.02},
 {s:'XLM',id:'stellar',n:'Stellar',p:.15,v:.02},{s:'ATOM',id:'cosmos',n:'Cosmos',p:2.4,v:.023},{s:'FIL',id:'filecoin',n:'Filecoin',p:1.5,v:.026},{s:'ARB',id:'arbitrum',n:'Arbitrum',p:.22,v:.028},{s:'OP',id:'optimism',n:'Optimism',p:.45,v:.028},
 {s:'SUI',id:'sui',n:'Sui',p:1.4,v:.03},{s:'INJ',id:'injective-protocol',n:'Injective',p:6.5,v:.03},{s:'AAVE',id:'aave',n:'Aave',p:120,v:.024},{s:'HBAR',id:'hedera-hashgraph',n:'Hedera',p:.09,v:.024},
 {s:'PEPE',id:'pepe',n:'Pepe',p:.0000045,v:.035},{s:'XMR',id:'monero',n:'Monero',p:170,v:.015},{s:'ALGO',id:'algorand',n:'Algorand',p:.12,v:.025},
 {s:'USDT',id:'tether',n:'Tether',p:1,v:0.002},
 {s:'USDC',id:'usd-coin',n:'USDC',p:1,v:0.002},
 {s:'HYPE',id:'hyperliquid',n:'Hyperliquid',p:20,v:0.04},
 {s:'LEO',id:'leo-token',n:'UNUS SED LEO',p:8,v:0.015},
 {s:'WBTC',id:'wrapped-bitcoin',n:'Wrapped Bitcoin',p:59900,v:0.009},
 {s:'STETH',id:'staked-ether',n:'Lido Staked ETH',p:1660,v:0.013},
 {s:'USDE',id:'ethena-usde',n:'Ethena USDe',p:1,v:0.002},
 {s:'WBT',id:'whitebit',n:'WhiteBIT Coin',p:30,v:0.02},
 {s:'CRO',id:'crypto-com-chain',n:'Cronos',p:0.08,v:0.025},
 {s:'DAI',id:'dai',n:'Dai',p:1,v:0.002},
 {s:'MNT',id:'mantle',n:'Mantle',p:0.7,v:0.03},
 {s:'TAO',id:'bittensor',n:'Bittensor',p:250,v:0.04},
 {s:'PI',id:'pi-network',n:'Pi Network',p:0.2,v:0.04},
 {s:'OKB',id:'okb',n:'OKB',p:50,v:0.02},
 {s:'ONDO',id:'ondo-finance',n:'Ondo',p:0.7,v:0.04},
 {s:'KAS',id:'kaspa',n:'Kaspa',p:0.05,v:0.04},
 {s:'RENDER',id:'render-token',n:'Render',p:3,v:0.04},
 {s:'FET',id:'fetch-ai',n:'ASI Alliance',p:0.5,v:0.04},
 {s:'VET',id:'vechain',n:'VeChain',p:0.02,v:0.03},
 {s:'SEI',id:'sei-network',n:'Sei',p:0.2,v:0.04},
 {s:'TIA',id:'celestia',n:'Celestia',p:1.5,v:0.04},
 {s:'GRT',id:'the-graph',n:'The Graph',p:0.07,v:0.035},
 {s:'QNT',id:'quant-network',n:'Quant',p:70,v:0.03},
 {s:'JUP',id:'jupiter-exchange-solana',n:'Jupiter',p:0.4,v:0.04},
 {s:'STX',id:'blockstack',n:'Stacks',p:0.6,v:0.04},
 {s:'BONK',id:'bonk',n:'Bonk',p:1.2e-05,v:0.045},
 {s:'FLOKI',id:'floki',n:'Floki',p:6e-05,v:0.04},
 {s:'WIF',id:'dogwifcoin',n:'dogwifhat',p:0.5,v:0.05},
 {s:'MKR',id:'maker',n:'Maker',p:1500,v:0.03},
 {s:'LDO',id:'lido-dao',n:'Lido DAO',p:0.7,v:0.035},
 {s:'CRV',id:'curve-dao-token',n:'Curve DAO',p:0.4,v:0.04},
 {s:'THETA',id:'theta-token',n:'Theta Network',p:0.6,v:0.04},
 {s:'SAND',id:'the-sandbox',n:'The Sandbox',p:0.25,v:0.04},
 {s:'MANA',id:'decentraland',n:'Decentraland',p:0.25,v:0.04},
 {s:'AXS',id:'axie-infinity',n:'Axie Infinity',p:2,v:0.04},
 {s:'GALA',id:'gala',n:'Gala',p:0.01,v:0.045},
 {s:'IMX',id:'immutable-x',n:'Immutable',p:0.4,v:0.04},
 {s:'FLOW',id:'flow',n:'Flow',p:0.3,v:0.035},
 {s:'EOS',id:'eos',n:'EOS',p:0.5,v:0.035},
 {s:'XTZ',id:'tezos',n:'Tezos',p:0.5,v:0.03},
 {s:'NEO',id:'neo',n:'NEO',p:5,v:0.035},
 {s:'IOTA',id:'iota',n:'IOTA',p:0.15,v:0.035},
 {s:'ZEC',id:'zcash',n:'Zcash',p:40,v:0.04},
 {s:'DASH',id:'dash',n:'Dash',p:25,v:0.035},
 {s:'CHZ',id:'chiliz',n:'Chiliz',p:0.04,v:0.04},
 {s:'CAKE',id:'pancakeswap-token',n:'PancakeSwap',p:1.8,v:0.035},
 {s:'RUNE',id:'thorchain',n:'THORChain',p:1,v:0.045},
 {s:'ENS',id:'ethereum-name-service',n:'ENS',p:9,v:0.04},
 {s:'COMP',id:'compound-governance-token',n:'Compound',p:30,v:0.035},
 {s:'SNX',id:'havven',n:'Synthetix',p:0.8,v:0.045},
 {s:'KCS',id:'kucoin-shares',n:'KuCoin Token',p:9,v:0.02},
 {s:'GT',id:'gatechain-token',n:'Gate',p:10,v:0.02},
 {s:'BGB',id:'bitget-token',n:'Bitget Token',p:4,v:0.025},
 {s:'HNT',id:'helium',n:'Helium',p:2,v:0.04},
 {s:'BTT',id:'bittorrent',n:'BitTorrent',p:5e-07,v:0.035},
 {s:'WLD',id:'worldcoin-wld',n:'Worldcoin',p:0.7,v:0.05},
 {s:'ENA',id:'ethena',n:'Ethena',p:0.2,v:0.05},
 {s:'PYTH',id:'pyth-network',n:'Pyth Network',p:0.08,v:0.045},
 {s:'JASMY',id:'jasmycoin',n:'JasmyCoin',p:0.01,v:0.05},
 {s:'AERO',id:'aerodrome-finance',n:'Aerodrome',p:0.5,v:0.05},
 {s:'PENDLE',id:'pendle',n:'Pendle',p:2.5,v:0.045},
 {s:'TRUMP',id:'official-trump',n:'Official Trump',p:4,v:0.05},
 {s:'VIRTUAL',id:'virtuals-protocol',n:'Virtuals Protocol',p:0.7,v:0.06},
 {s:'BERA',id:'berachain-bera',n:'Berachain',p:0.7,v:0.05},
 {s:'SKY',id:'sky',n:'Sky',p:0.05,v:0.035},
 {s:'USDS',id:'usds',n:'USDS',p:1,v:0.002},
 {s:'RLUSD',id:'ripple-usd',n:'Ripple USD',p:1,v:0.002},
 {s:'WLFI',id:'world-liberty-financial',n:'World Liberty',p:0.1,v:0.05},
 {s:'XDC',id:'xdce-crowd-sale',n:'XDC Network',p:0.03,v:0.035},
 {s:'EGLD',id:'elrond-erd-2',n:'MultiversX',p:7,v:0.04},
 {s:'AR',id:'arweave',n:'Arweave',p:4,v:0.04},
 {s:'ZRO',id:'layerzero',n:'LayerZero',p:1.2,v:0.05},
 {s:'PUMP',id:'pump-fun',n:'Pump.fun',p:0.003,v:0.06},
 {s:'ETHFI',id:'ether-fi',n:'Ether.fi',p:0.6,v:0.05},
 {s:'CFX',id:'conflux-token',n:'Conflux',p:0.07,v:0.05},
 {s:'RAY',id:'raydium',n:'Raydium',p:1.2,v:0.05},
 {s:'STRK',id:'starknet',n:'Starknet',p:0.1,v:0.05},
 {s:'DYDX',id:'dydx-chain',n:'dYdX',p:0.3,v:0.05},
 {s:'GNO',id:'gnosis',n:'Gnosis',p:100,v:0.03},
 {s:'KAIA',id:'kaia',n:'Kaia',p:0.08,v:0.04},
 {s:'BSV',id:'bitcoin-cash-sv',n:'Bitcoin SV',p:17,v:0.03},
 {s:'TWT',id:'trust-wallet-token',n:'Trust Wallet',p:0.9,v:0.03},
 {s:'1INCH',id:'1inch',n:'1inch',p:0.15,v:0.045},
 {s:'XEC',id:'ecash',n:'eCash',p:1e-05,v:0.035},
 {s:'NEXO',id:'nexo',n:'Nexo',p:0.9,v:0.03},
 {s:'MORPHO',id:'morpho',n:'Morpho',p:1.5,v:0.045},
 {s:'PENGU',id:'pudgy-penguins',n:'Pudgy Penguins',p:0.007,v:0.05},
 {s:'ENJ',id:'enjincoin',n:'Enjin Coin',p:0.05,v:0.04},
 {s:'BAT',id:'basic-attention-token',n:'Basic Attention',p:0.15,v:0.04},
 {s:'ZIL',id:'zilliqa',n:'Zilliqa',p:0.01,v:0.04},
 {s:'RVN',id:'ravencoin',n:'Ravencoin',p:0.008,v:0.04},
 {s:'ZK',id:'zksync',n:'ZKsync',p:0.04,v:0.05},
 {s:'W',id:'wormhole',n:'Wormhole',p:0.05,v:0.05},
 {s:'PAXG',id:'pax-gold',n:'PAX Gold',p:3900,v:0.012},
 {s:'XAUT',id:'tether-gold',n:'Tether Gold',p:3900,v:0.012},
 {s:'FDUSD',id:'first-digital-usd',n:'First Digital USD',p:1,v:0.002},
 {s:'PYUSD',id:'paypal-usd',n:'PayPal USD',p:1,v:0.002}
];
COINS.forEach(c=>{c.dr=[];c.bc={}});
const S={tf:'1h',type:'candle',vol:false,sma:false,ema:false,bb:false,pane:'none',log:false,n:DEF_N,off:0,pz:1,py:0,tool:'cross',hov:null,draft:null};
const mkData=()=>({t:[],o:[],h:[],l:[],c:[],v:[]});
function push(d,t,o,h,l,c,v){d.t.push(t);d.o.push(o);d.h.push(h);d.l.push(l);d.c.push(c);d.v.push(v)}
/* incremental timeframe aggregation: built once, then O(1) per tick */
function key(tf,t){const m=TFM[tf];if(m===-1){const x=new Date(t);return Date.UTC(x.getUTCFullYear(),x.getUTCMonth(),1)}
  if(m===10080)return Math.floor((t-4*864e5)/6048e5)*6048e5+4*864e5;const ms=m*6e4;return Math.floor(t/ms)*ms}
function fold(B,tf,d,i){const k=key(tf,d.t[i]),j=B.t.length-1;
  if(j<0||B.t[j]!==k)push(B,k,d.o[i],d.h[i],d.l[i],d.c[i],d.v[i]);
  else{if(d.h[i]>B.h[j])B.h[j]=d.h[i];if(d.l[i]<B.l[j])B.l[j]=d.l[i];B.c[j]=d.c[i];B.v[j]+=d.v[i]}}
function bars(c,tf){let B=c.bc[tf];if(B)return B;B=c.bc[tf]=mkData();const d=c.d;for(let i=0;i<d.t.length;i++)fold(B,tf,d,i);return B}
function live(c,dv){const p=c.p;for(const tf in c.bc){const B=c.bc[tf],j=B.t.length-1;if(p>B.h[j])B.h[j]=p;if(p<B.l[j])B.l[j]=p;B.c[j]=p;B.v[j]+=dv}}
/* indicators: full pass only when bar count changes, O(1) tail update otherwise */
const ak=k=>2/(k+1);
function emaA(src,k,n){const r=new Array(n),a=ak(k);let e=src[0];for(let i=0;i<n;i++){e=i?src[i]*a+e*(1-a):src[0];r[i]=e}return r}
function sb(B,I,i){if(i<19)return;let s=0,s2=0;for(let j=i-19;j<=i;j++){const v=B.c[j];s+=v;s2+=v*v}const m=s/20,sd=Math.sqrt(Math.max(0,s2/20-m*m));I.sma[i]=m;I.bu[i]=m+2*sd;I.bl[i]=m-2*sd}
function rs(B,I,i){const df=B.c[i]-B.c[i-1],u=df>0?df:0,d=df<0?-df:0;
  if(i<=14){I.AG[i]=I.AG[i-1]+u/14;I.AL[i]=I.AL[i-1]+d/14;I.rsi[i]=i===14?100-100/(1+I.AG[i]/(I.AL[i]||1e-9)):null}
  else{I.AG[i]=(I.AG[i-1]*13+u)/14;I.AL[i]=(I.AL[i-1]*13+d)/14;I.rsi[i]=100-100/(1+I.AG[i]/(I.AL[i]||1e-9))}}
function ensureInd(B){
  const n=B.t.length;let I=B._i;if(!I||I.n!==n)I=B._i={n};const i=n-1,C=B.c;
  if(S.sma||S.bb){if(!I.sma){I.sma=new Array(n).fill(null);I.bu=new Array(n).fill(null);I.bl=new Array(n).fill(null);for(let k=19;k<n;k++)sb(B,I,k)}else sb(B,I,i)}
  if(S.ema){if(!I.ema)I.ema=emaA(C,50,n);else if(n>1)I.ema[i]=C[i]*ak(50)+I.ema[i-1]*(1-ak(50))}
  if(S.pane==='rsi'){if(!I.rsi){I.AG=new Float64Array(n);I.AL=new Float64Array(n);I.rsi=new Array(n).fill(null);for(let k=1;k<n;k++)rs(B,I,k)}else if(n>1)rs(B,I,i)}
  if(S.pane==='macd'){if(!I.ml){I.e12=emaA(C,12,n);I.e26=emaA(C,26,n);I.ml=I.e12.map((v,k)=>v-I.e26[k]);I.sg=emaA(I.ml,9,n);I.hs=I.ml.map((v,k)=>v-I.sg[k])}
    else if(n>1){I.e12[i]=C[i]*ak(12)+I.e12[i-1]*(1-ak(12));I.e26[i]=C[i]*ak(26)+I.e26[i-1]*(1-ak(26));I.ml[i]=I.e12[i]-I.e26[i];I.sg[i]=I.ml[i]*ak(9)+I.sg[i-1]*(1-ak(9));I.hs[i]=I.ml[i]-I.sg[i]}}
  return I;
}
/* ---------- formatting ---------- */
const fp=v=>v===0?'0.00':v>=1000?v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):v>=1?v.toFixed(2):v>=.01?v.toFixed(4):v>=1e-4?v.toFixed(6):v.toFixed(9);
const px=fp,usd=v=>'$'+fp(v),inr=v=>'₹'+(v*INR).toLocaleString('en-IN',{maximumFractionDigits:2});
const fmtQ=q=>q.toLocaleString('en-US',{maximumFractionDigits:6});
const cvol=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?(v/1e3).toFixed(1)+'K':v.toFixed(0);
function tl(t,full){const d=new Date(t),dd=d.getUTCDate()+' '+MO[d.getUTCMonth()];
  if(S.tf==='1M')return MO[d.getUTCMonth()]+' '+(full?d.getUTCFullYear():String(d.getUTCFullYear()).slice(2));
  if(S.tf==='1D'||S.tf==='1W')return dd+(full?' '+d.getUTCFullYear():'');
  return dd+' '+String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0')}
const ok=c=>c.live||c.pre;
const ch24=c=>c.ch24!=null?c.ch24:c.d?(c.d.c[c.d.c.length-1]/c.d.c[c.d.c.length-97]-1)*100:0;
let cv=null,ctx=null,cx=null,ox=null;
function refreshColors(el){const cs=getComputedStyle(el),K=k=>cs.getPropertyValue(k).trim();CL={UP:K('--up'),DN:K('--dn'),AC:K('--ac'),MU:K('--mu'),LN:K('--ln'),O1:K('--o1'),O2:K('--o2')}}
function size(){if(!cv)return;const r=cv.parentElement.getBoundingClientRect();W=r.width;H=r.height;DPR=Math.min(window.devicePixelRatio||1,2);
  [cv,cx].forEach(k=>{k.width=Math.round(W*DPR);k.height=Math.round(H*DPR)});need(1)}
function need(m){if(!CAN||!cv)return;if(m)dM=1;if(!rf)rf=requestAnimationFrame(()=>{rf=0;if(!cv)return;if(dM){dM=0;drawMain()}drawOv()})}
function drawMain(){
  const c=COINS[cur],B=bars(c,S.tf),I=ensureInd(B),n=B.t.length;
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
  if(!n||W<50)return;
  const{UP,DN,AC,MU,LN,O1,O2}=CL;
  const sub=S.pane!=='none'?H*.22:0,vol=S.vol?H*.14:0,pY=6,pH=H-TAX-sub-vol-pY,vY=pY+pH,sY=vY+vol,PW=W-AX;
  S.off=Math.max(0,Math.min(n-10,S.off));
  const e=n-S.off,s=e-S.n,slot=PW/(S.n+RM),i0=Math.max(0,s),i1=e,tms=TMS(S.tf),X=i=>(i-s+.5)*slot;
  let lo=Infinity,hi=-Infinity,vm=0;
  for(let i=i0;i<i1;i++){if(B.l[i]<lo)lo=B.l[i];if(B.h[i]>hi)hi=B.h[i];if(B.v[i]>vm)vm=B.v[i];
    if(S.bb&&I.bu[i]!=null){if(I.bu[i]>hi)hi=I.bu[i];if(I.bl[i]<lo)lo=I.bl[i]}}
  const T=S.log?Math.log:v=>v,t0=T(lo),t1=T(hi),mid=(t0+t1)/2+S.py*(t1-t0),span=((t1-t0)||Math.abs(t1)*.02||1)*1.12/S.pz,top=mid+span/2,bot=mid-span/2;
  const Y=v=>pY+(1-(T(v)-bot)/(top-bot))*pH,inv=y=>{const v=bot+(1-(y-pY)/pH)*(top-bot);return S.log?Math.exp(v):v};
  const fi=x=>x/slot+s-.5;
  const fOf=t=>{const L=n-1;if(t<=B.t[0])return(t-B.t[0])/tms;if(t>=B.t[L])return L+(t-B.t[L])/tms;let a=0,b=L;while(b-a>1){const m=(a+b)>>1;B.t[m]<=t?a=m:b=m}return a+(t-B.t[a])/(B.t[b]-B.t[a])};
  const tAt=f=>{const L=n-1;if(f<0)return B.t[0]+f*tms;if(f>=L)return B.t[L]+(f-L)*tms;const j=Math.floor(f);return B.t[j]+(f-j)*(B.t[j+1]-B.t[j])};
  V={B,I,n,s,e,i0,i1,slot,PW,pY,pH,Y,inv,fi,tAt,X,fOf};
  ctx.font='10px Poppins,system-ui,sans-serif';ctx.textBaseline='middle';ctx.lineWidth=1;ctx.strokeStyle=LN;ctx.fillStyle=MU;
  ctx.beginPath();for(let k=0;k<=5;k++){const y=Math.round(pY+pH*k/5)+.5;ctx.moveTo(0,y);ctx.lineTo(PW,y)}ctx.stroke();
  for(let k=1;k<5;k++)ctx.fillText(px(inv(pY+pH*k/5)),PW+6,pY+pH*k/5);
  const iv=axIv(slot,tms);ctx.textAlign='center';ctx.textBaseline='top';ctx.beginPath();
  for(let i=Math.max(1,i0);i<i1;i++){if(abk(B.t[i],iv)===abk(B.t[i-1],iv))continue;const x=X(i);if(x<26||x>PW-26)continue;const lb=axL(B.t[i],iv);ctx.moveTo(Math.round(x)+.5,pY);ctx.lineTo(Math.round(x)+.5,H-TAX);ctx.font=(lb[1]?'600 ':'')+'10px Poppins,system-ui,sans-serif';ctx.fillText(lb[0],x,H-TAX+5)}ctx.font='10px Poppins,system-ui,sans-serif';
  ctx.stroke();ctx.textAlign='left';ctx.textBaseline='middle';
  ctx.save();ctx.beginPath();ctx.rect(0,pY,PW,pH);ctx.clip();
  const bw=Math.max(1,slot*.7);
  const plot=(a,col,w,YF=Y)=>{ctx.beginPath();let f=0;for(let i=i0;i<i1;i++){const v=a[i];if(v==null){f=0;continue}f?ctx.lineTo(X(i),YF(v)):ctx.moveTo(X(i),YF(v));f=1}ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()};
  if(S.bb&&I.bu){ctx.beginPath();let f=0;for(let i=i0;i<i1;i++){if(I.bu[i]==null)continue;f?ctx.lineTo(X(i),Y(I.bu[i])):ctx.moveTo(X(i),Y(I.bu[i]));f=1}
    for(let i=i1-1;i>=i0;i--)if(I.bl[i]!=null)ctx.lineTo(X(i),Y(I.bl[i]));ctx.closePath();ctx.globalAlpha=.12;ctx.fillStyle=O2;ctx.fill();ctx.globalAlpha=1}
  if(S.type==='line'||S.type==='area'){
    ctx.beginPath();for(let i=i0;i<i1;i++)i===i0?ctx.moveTo(X(i),Y(B.c[i])):ctx.lineTo(X(i),Y(B.c[i]));
    if(S.type==='area'){ctx.lineTo(X(i1-1),pY+pH);ctx.lineTo(X(i0),pY+pH);ctx.closePath();ctx.globalAlpha=.18;ctx.fillStyle=AC;ctx.fill();ctx.globalAlpha=1;
      ctx.beginPath();for(let i=i0;i<i1;i++)i===i0?ctx.moveTo(X(i),Y(B.c[i])):ctx.lineTo(X(i),Y(B.c[i]))}
    ctx.strokeStyle=AC;ctx.lineWidth=1.8;ctx.stroke();
  }else{
    for(const upc of[true,false]){const col=upc?UP:DN;ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=1;ctx.beginPath();
      for(let i=i0;i<i1;i++){const o=B.o[i],cl=B.c[i];if((cl>=o)!==upc)continue;const x=Math.round(X(i))+.5;
        if(S.type==='bars'){ctx.moveTo(x,Y(B.h[i]));ctx.lineTo(x,Y(B.l[i]));ctx.moveTo(x-bw/2,Y(o));ctx.lineTo(x,Y(o));ctx.moveTo(x,Y(cl));ctx.lineTo(x+bw/2,Y(cl))}
        else{ctx.moveTo(x,Y(B.h[i]));ctx.lineTo(x,Y(B.l[i]))}}
      ctx.stroke();
      if(S.type==='candle')for(let i=i0;i<i1;i++){const o=B.o[i],cl=B.c[i];if((cl>=o)!==upc)continue;const yt=Y(Math.max(o,cl)),yb=Y(Math.min(o,cl));ctx.fillRect(X(i)-bw/2,yt,bw,Math.max(1,yb-yt))}}
  }
  if(S.sma&&I.sma)plot(I.sma,AC,1.4);
  if(S.ema&&I.ema)plot(I.ema,O1,1.4);
  if(S.bb&&I.bu){plot(I.bu,O2,1);plot(I.bl,O2,1)}
  ctx.strokeStyle=AC;ctx.fillStyle=AC;ctx.lineWidth=1.5;
  for(const d of[...c.dr,...(S.draft?[S.draft]:[])]){ctx.lineWidth=d===S.sel?2.5:1.5;const x1=X(fOf(d.t1)),y1=Y(d.p1);
    if(d.k==='h'){ctx.beginPath();ctx.moveTo(0,y1);ctx.lineTo(PW,y1);ctx.stroke()}else if(d.k==='v'){ctx.beginPath();ctx.moveTo(x1,pY);ctx.lineTo(x1,pY+pH);ctx.stroke()}else if(d.k==='long'||d.k==='short'){drawPos(d)}
    else{const x2=X(fOf(d.t2)),y2=Y(d.p2);
      if(d.k==='t'||d.k==='ray'){let xe=x2,ye=y2;if(d.k==='ray'&&x2!==x1){xe=x2>x1?PW:0;ye=y1+(y2-y1)/(x2-x1)*(xe-x1)}ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(xe,ye);ctx.stroke()}
      else if(d.k==='fib'){const xa=Math.min(x1,x2),xb=Math.max(x1,x2);
        [0,.236,.382,.5,.618,.786,1].forEach(l=>{const pr=d.p1+(d.p2-d.p1)*l,yy=Y(pr);ctx.beginPath();ctx.moveTo(xa,yy);ctx.lineTo(xb,yy);ctx.stroke();ctx.fillText(l+' ('+px(pr)+')',xa+4,yy-6)});
        ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([])}
      else if(d.k==='m'){const col=d.p2>=d.p1?UP:DN,dp=d.p2-d.p1,nb=Math.round(Math.abs(fOf(d.t2)-fOf(d.t1))),tx=(dp>=0?'+':'')+px(dp)+' ('+(dp/d.p1*100).toFixed(2)+'%) · '+nb+' bars';
        ctx.fillStyle=col;ctx.strokeStyle=col;ctx.globalAlpha=.15;ctx.fillRect(x1,y1,x2-x1,y2-y1);ctx.globalAlpha=1;ctx.setLineDash([4,4]);ctx.strokeRect(x1,y1,x2-x1,y2-y1);ctx.setLineDash([]);
        ctx.font='11px Poppins,system-ui,sans-serif';const w=ctx.measureText(tx).width+12,bx=(x1+x2)/2-w/2,by=Math.max(pY+2,Math.min(y1,y2)-24);ctx.fillRect(bx,by,w,18);ctx.fillStyle='#fff';ctx.fillText(tx,bx+6,by+9);ctx.strokeStyle=AC;ctx.fillStyle=AC}
      else{ctx.globalAlpha=.15;ctx.fillRect(x1,y1,x2-x1,y2-y1);ctx.globalAlpha=1;ctx.strokeRect(x1,y1,x2-x1,y2-y1)}}}
  ctx.restore();
  const hs_=S.sel&&c.dr.includes(S.sel);UI.onSel(!!hs_);
  if(hs_){ctx.fillStyle='#fff';ctx.strokeStyle=AC;ctx.lineWidth=2;for(const[,hx,hy]of handles(S.sel)){ctx.beginPath();ctx.arc(hx,hy,5,0,6.2832);ctx.fill();ctx.stroke()}ctx.lineWidth=1}
  if(hs_&&(S.sel.k==='long'||S.sel.k==='short')){ctx.font='10px Poppins,system-ui,sans-serif';ctx.textAlign='left';[[S.sel.pt,UP],[S.sel.p1,AC],[S.sel.ps,DN]].forEach(([v,col])=>{const ty=Math.max(pY+8,Math.min(Y(v),pY+pH-8));ctx.fillStyle=col;ctx.fillRect(PW,ty-8,AX,16);ctx.fillStyle=col===AC?'#2A2150':'#fff';ctx.fillText(px(v),PW+6,ty)})}
  if(S.vol){ctx.strokeStyle=LN;ctx.beginPath();ctx.moveTo(0,Math.round(vY)+.5);ctx.lineTo(PW,Math.round(vY)+.5);ctx.stroke();ctx.globalAlpha=.4;
    for(let i=i0;i<i1;i++){const h=B.v[i]/(vm||1)*(vol-6);ctx.fillStyle=B.c[i]>=B.o[i]?UP:DN;ctx.fillRect(X(i)-bw/2,vY+vol-h,bw,h)}ctx.globalAlpha=1}
  if(sub){const y0=sY+4,hh=sub-8;ctx.strokeStyle=LN;ctx.beginPath();ctx.moveTo(0,Math.round(sY)+.5);ctx.lineTo(PW,Math.round(sY)+.5);ctx.stroke();
    ctx.fillStyle=MU;ctx.fillText(S.pane==='rsi'?'RSI 14':'MACD 12 26 9',6,sY+10);
    if(S.pane==='rsi'&&I.rsi){const Yr=v=>y0+(1-v/100)*hh;ctx.strokeStyle=LN;ctx.setLineDash([3,3]);[30,70].forEach(v=>{ctx.beginPath();ctx.moveTo(0,Yr(v));ctx.lineTo(PW,Yr(v));ctx.stroke()});ctx.setLineDash([]);plot(I.rsi,AC,1.4,Yr)}
    else if(I.ml){let mx=1e-12;for(let i=i0;i<i1;i++)mx=Math.max(mx,Math.abs(I.ml[i]),Math.abs(I.sg[i]),Math.abs(I.hs[i]));
      const Ym=v=>y0+hh/2-v/mx*(hh/2),z=Ym(0);ctx.globalAlpha=.5;
      for(let i=i0;i<i1;i++){const yy=Ym(I.hs[i]);ctx.fillStyle=I.hs[i]>=0?UP:DN;ctx.fillRect(X(i)-bw/2,Math.min(yy,z),bw,Math.max(1,Math.abs(yy-z)))}
      ctx.globalAlpha=1;plot(I.ml,AC,1.3,Ym);plot(I.sg,O1,1.3,Ym)}}
  const lastC=B.c[n-1],lc=lastC>=B.o[n-1]?UP:DN,ly=Y(lastC);
  ctx.setLineDash([3,3]);ctx.strokeStyle=lc;ctx.beginPath();ctx.moveTo(0,Math.round(ly)+.5);ctx.lineTo(PW,Math.round(ly)+.5);ctx.stroke();ctx.setLineDash([]);
  const tfm=TFM[S.tf],lt=B.t[n-1];let end;if(tfm>0)end=lt+tfm*6e4;else{const q=new Date(lt);end=new Date(q.getFullYear(),q.getMonth()+1,1).getTime()}
  const rem=Math.max(0,end-Date.now()),sec=Math.floor(rem/1e3),p2=v=>String(v).padStart(2,'0'),hh2=Math.floor(sec/3600),mm2=Math.floor(sec%3600/60),ss2=sec%60;
  const cd=sec>=86400?Math.floor(sec/86400)+'d '+Math.floor(sec%86400/3600)+'h':hh2?p2(hh2)+':'+p2(mm2)+':'+p2(ss2):p2(mm2)+':'+p2(ss2);
  const tY=Math.min(Math.max(ly,pY+17),pY+pH-17);ctx.fillStyle=lc;ctx.fillRect(PW,tY-17,AX,34);ctx.fillStyle='#fff';ctx.fillText(px(lastC),PW+6,tY-7);
  const f0=ctx.font;ctx.font=f0.replace(/\d+(\.\d+)?px/,'10px');ctx.globalAlpha=.9;ctx.fillText(cd,PW+6,tY+8);ctx.globalAlpha=1;ctx.font=f0;
}
const posClamp=(d,v)=>d.k==='long'?Math.max(v,d.p1*1.00005):Math.min(v,d.p1*.99995);
function fixPos(d){const sg=d.k==='long'?1:-1;
  if(Math.abs(V.Y(d.pt)-V.Y(d.p1))<6){d.pt=V.inv(V.Y(d.p1)-sg*V.pH*.18);d.ps=V.inv(V.Y(d.p1)+sg*V.pH*.09)}
  d.pt=Math.max(d.pt,1e-9);d.ps=Math.max(d.ps,1e-9);
  if(V.fOf(d.t2)-V.fOf(d.t1)<3)d.t2=V.tAt(V.fOf(d.t1)+Math.max(8,Math.round(S.n*.25)))}
function drawPos(d){
  const{X,Y,fOf,PW,pY,pH}=V,{UP,DN,AC}=CL,L=d.k==='long',x1=X(fOf(d.t1)),x2=X(fOf(d.t2)),y1=Y(d.p1),yt=Y(d.pt),ys=Y(d.ps),w=x2-x1;
  const rew=Math.max(L?d.pt-d.p1:d.p1-d.pt,0),rsk=Math.max(L?d.p1-d.ps:d.ps-d.p1,1e-12),rr=rew/rsk,risk=Math.max(BAL,0)*.01,qty=risk/rsk;
  ctx.globalAlpha=.16;ctx.fillStyle=UP;ctx.fillRect(x1,Math.min(y1,yt),w,Math.abs(yt-y1));ctx.fillStyle=DN;ctx.fillRect(x1,Math.min(y1,ys),w,Math.abs(ys-y1));ctx.globalAlpha=1;
  [[yt,UP],[ys,DN],[y1,AC]].forEach(([yy,col])=>{ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(x1,yy);ctx.lineTo(x2,yy);ctx.stroke()});
  ctx.font='10px Poppins,system-ui,sans-serif';ctx.textAlign='left';
  const pill=(t,x,y,c,tc)=>{const tw=ctx.measureText(t).width+10,xx=Math.max(2,Math.min(x,PW-tw-2)),yy=Math.max(pY+9,Math.min(y,pY+pH-9));ctx.fillStyle=c;ctx.fillRect(xx,yy-8,tw,16);ctx.fillStyle=tc;ctx.fillText(t,xx+5,yy)};
  pill('Target '+px(d.pt)+' (+'+(rew/d.p1*100).toFixed(2)+'%)  +'+usd(qty*rew),x1,yt+(L?-10:10),UP,'#fff');
  pill('Stop '+px(d.ps)+' (-'+(rsk/d.p1*100).toFixed(2)+'%)  -'+usd(risk),x1,ys+(L?10:-10),DN,'#fff');
  const rt='R/R '+rr.toFixed(2)+' \u00b7 Qty '+qty.toLocaleString('en-US',{maximumSignificantDigits:4});pill(rt,x2-ctx.measureText(rt).width-14,y1,AC,'#2A2150');
  ctx.fillStyle=AC;ctx.strokeStyle=AC;ctx.textAlign='left'}
const IVS=[9e5,18e5,36e5,72e5,144e5,216e5,432e5,864e5,1728e5,6048e5,12096e5,-1,-3,-6,-12];
function axIv(slot,tms){for(const v of IVS)if((v>0?v:-v*2.63e9)/tms*slot>=70)return v;return -12}
function abk(t,iv){if(iv>0)return Math.floor(t/iv);const x=new Date(t);return Math.floor((x.getUTCFullYear()*12+x.getUTCMonth())/-iv)}
function axL(t,iv){const x=new Date(t),D=x.getUTCDate(),m=MO[x.getUTCMonth()];
  if(iv<0)return x.getUTCMonth()===0||iv===-12?[String(x.getUTCFullYear()),1]:[m,0];
  if(iv>=864e5)return D<=Math.ceil(iv/864e5)?[m,1]:[String(D),0];
  const hh=x.getUTCHours(),mm=x.getUTCMinutes();
  return hh===0&&mm===0?[D+' '+m,1]:[String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0'),0]}
function geoOf(d){const{X,Y,fOf}=V,g={x1:X(fOf(d.t1)),y1:Y(d.p1)};
  if(d.k==='long'||d.k==='short'){g.x2=X(fOf(d.t2));g.yt=Y(d.pt);g.ys=Y(d.ps);g.xm=(g.x1+g.x2)/2}
  else if(d.t2!=null){g.x2=X(fOf(d.t2));g.y2=Y(d.p2)}
  return g}
function handles(d){const g=geoOf(d);
  if(d.k==='long'||d.k==='short')return[['tp',g.xm,g.yt],['sl',g.xm,g.ys],['rw',g.x2,g.y1]];
  if(d.k==='h'||d.k==='v')return[];
  return[['p1',g.x1,g.y1],['p2',g.x2,g.y2]]}
const dseg=(a,b,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((a-ax)*dx+(b-ay)*dy)/l));return Math.hypot(a-ax-t*dx,b-ay-t*dy)};
function hit(p){const tol=12,list=COINS[cur].dr;
  if(S.sel&&list.includes(S.sel))for(const[k,x,y]of handles(S.sel))if(Math.hypot(p.x-x,p.y-y)<=tol)return{d:S.sel,part:k};
  for(let j=list.length-1;j>=0;j--){const d=list[j],g=geoOf(d);let ok=false;
    switch(d.k){
      case'h':ok=Math.abs(p.y-g.y1)<=tol;break;
      case'v':ok=Math.abs(p.x-g.x1)<=tol;break;
      case't':ok=dseg(p.x,p.y,g.x1,g.y1,g.x2,g.y2)<=tol;break;
      case'ray':{const xe=g.x2>g.x1?V.PW:0,ye=g.x2===g.x1?g.y2:g.y1+(g.y2-g.y1)/(g.x2-g.x1)*(xe-g.x1);ok=dseg(p.x,p.y,g.x1,g.y1,xe,ye)<=tol;break}
      case'long':case'short':ok=p.x>=Math.min(g.x1,g.x2)-6&&p.x<=Math.max(g.x1,g.x2)+6&&p.y>=Math.min(g.yt,g.ys,g.y1)&&p.y<=Math.max(g.yt,g.ys,g.y1);break;
      default:ok=p.x>=Math.min(g.x1,g.x2)-6&&p.x<=Math.max(g.x1,g.x2)+6&&p.y>=Math.min(g.y1,g.y2)-6&&p.y<=Math.max(g.y1,g.y2)+6}
    if(ok)return{d,part:'body'}}
  return null}
function moveDrawing(p){const{hh,o,x0,y0}=M;if(!hh)return;const d=hh.d,part=hh.part,ip=d.k==='long'||d.k==='short',pr=y=>V.inv(Math.min(Math.max(y,V.pY),V.pY+V.pH)),tt=(t,f)=>V.tAt(V.fOf(t)+f);
  if(part==='body'){const dF=V.fi(p.x)-V.fi(x0),dt=d.k==='h'?0:dF,dp=d.k==='v'?0:V.inv(V.Y(o.p1)+(p.y-y0))-o.p1;
    d.t1=tt(o.t1,dt);d.p1=o.p1+dp;if(o.t2!=null)d.t2=tt(o.t2,dt);if(o.p2!=null)d.p2=o.p2+dp;if(ip){d.pt=o.pt+dp;d.ps=o.ps+dp}}
  else if(part==='p1'){d.t1=V.tAt(V.fi(p.x));d.p1=pr(p.y)}
  else if(part==='p2'){d.t2=V.tAt(V.fi(p.x));d.p2=pr(p.y)}
  else if(part==='tp')d.pt=posClamp(d,pr(p.y));
  else if(part==='sl')d.ps=d.k==='long'?Math.min(pr(p.y),d.p1*.99995):Math.max(pr(p.y),d.p1*1.00005);
  else if(part==='rw')d.t2=Math.max(V.tAt(V.fi(p.x)),V.tAt(V.fOf(d.t1)+1))}
function drawOv(){
  ox.setTransform(DPR,0,0,DPR,0,0);ox.clearRect(0,0,W,H);if(!V.B)return;
  const{B,I,s,i0,i1,slot,PW,pY,pH,inv,fi,X}=V,{MU,AC,O1}=CL;let k=i1-1;
  ox.font='10px Poppins,system-ui,sans-serif';ox.textBaseline='middle';
  if(S.hov&&S.hov.x<PW&&S.hov.y<H-TAX){const h=S.hov;k=Math.max(i0,Math.min(i1-1,Math.round(fi(h.x))));const xk=Math.round(X(k))+.5;
    ox.setLineDash([2,3]);ox.strokeStyle=MU;ox.beginPath();ox.moveTo(xk,pY);ox.lineTo(xk,H-TAX);if(h.y<pY+pH){ox.moveTo(0,Math.round(h.y)+.5);ox.lineTo(PW,Math.round(h.y)+.5)}ox.stroke();ox.setLineDash([]);
    ox.fillStyle=MU;if(h.y<pY+pH){ox.fillRect(PW,h.y-9,AX,18);ox.fillStyle='#fff';ox.fillText(px(inv(h.y)),PW+6,h.y)}
    const c2=Math.min(Math.max(X(k),40),PW-40);ox.fillStyle=MU;ox.fillRect(c2-40,H-TAX,80,TAX);ox.fillStyle='#fff';ox.textAlign='center';ox.fillText(tl(B.t[k],1),c2,H-TAX/2);ox.textAlign='left'}
  const pc=(B.c[k]/B.o[k]-1)*100;
  UI.onLegend({t:tl(B.t[k],1),o:px(B.o[k]),h:px(B.h[k]),l:px(B.l[k]),c:px(B.c[k]),pc,v:cvol(B.v[k]),sma:S.sma&&I.sma&&I.sma[k]!=null?px(I.sma[k]):null,ema:S.ema&&I.ema?px(I.ema[k]):null,ac:AC,o1:O1});
}
function resetView(){S.n=DEF_N;S.off=0;S.pz=1;S.py=0}
const ICON={"BTC":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#F7931A\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M25 18v28\"/><path d=\"M25 18h11a6.5 6.5 0 0 1 0 13H25\"/><path d=\"M25 31h13a7.5 7.5 0 0 1 0 15H25\"/><path d=\"M30 12v6\"/><path d=\"M36 12v6\"/><path d=\"M30 46v6\"/><path d=\"M36 46v6\"/></g></svg>","ETH":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#627EEA\"/><g fill=\"#fff\"><path d=\"M32 11l-13 21 13 8 13-8z\"/><path d=\"M32 44l-13-8 13 17 13-17-13 8z\"/></g></svg>","BNB":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#F3BA2F\"/><g fill=\"#fff\"><path d=\"M13 32l5-5 5 5-5 5z\"/><path d=\"M41 32l5-5 5 5-5 5z\"/><path d=\"M27 18l5-5 5 5-5 5z\"/><path d=\"M27 46l5-5 5 5-5 5z\"/><path d=\"M26.5 32l5.5-5.5 5.5 5.5-5.5 5.5z\"/></g></svg>","XRP":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#23292F\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M18 20l11 11a4.2 4.2 0 0 0 6 0l11-11\"/><path d=\"M18 44l11-11a4.2 4.2 0 0 1 6 0l11 11\"/></g></svg>","SOL":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs><linearGradient id=\"gS\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#9945FF\"/><stop offset=\"1\" stop-color=\"#14F195\"/></linearGradient></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"url(#gS)\"/><g fill=\"#fff\"><path d=\"M21 17h28l-6 7H15z\"/><path d=\"M15 28.5h28l6 7H21z\"/><path d=\"M21 40h28l-6 7H15z\"/></g></svg>","DOGE":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#C2A633\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M24 17h8a15 15 0 0 1 0 30h-8z\"/><path d=\"M18 32h18\"/></g></svg>","ADA":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#0033AD\"/><g fill=\"#fff\"><circle cx=\"32\" cy=\"32\" r=\"3.6\"/><circle cx=\"44.0\" cy=\"32.0\" r=\"2.4\"/><circle cx=\"38.0\" cy=\"42.4\" r=\"2.4\"/><circle cx=\"26.0\" cy=\"42.4\" r=\"2.4\"/><circle cx=\"20.0\" cy=\"32.0\" r=\"2.4\"/><circle cx=\"26.0\" cy=\"21.6\" r=\"2.4\"/><circle cx=\"38.0\" cy=\"21.6\" r=\"2.4\"/><circle cx=\"49.3\" cy=\"42.0\" r=\"2\"/><circle cx=\"32.0\" cy=\"52.0\" r=\"2\"/><circle cx=\"14.7\" cy=\"42.0\" r=\"2\"/><circle cx=\"14.7\" cy=\"22.0\" r=\"2\"/><circle cx=\"32.0\" cy=\"12.0\" r=\"2\"/><circle cx=\"49.3\" cy=\"22.0\" r=\"2\"/></g></svg>","TRX":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#EF0027\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M17 19l30 5-15 25z\"/><path d=\"M17 19l17 14\"/><path d=\"M47 24l-13 9\"/></g></svg>","AVAX":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#E84142\"/><g fill=\"#fff\"><path d=\"M32 15l16 29H16z\"/></g><path d=\"M32 30l5.5 9.5h-11z\" fill=\"#E84142\"/></svg>","LINK":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#2A5ADA\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M32 13l17 9.5v19L32 51 15 41.5v-19z\"/></g></svg>","DOT":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#E6007A\"/><g fill=\"#fff\"><ellipse cx=\"32\" cy=\"14.5\" rx=\"4.2\" ry=\"6.5\"/><ellipse cx=\"32\" cy=\"49.5\" rx=\"4.2\" ry=\"6.5\"/><circle cx=\"16.5\" cy=\"23\" r=\"4.2\"/><circle cx=\"47.5\" cy=\"23\" r=\"4.2\"/><circle cx=\"16.5\" cy=\"41\" r=\"4.2\"/><circle cx=\"47.5\" cy=\"41\" r=\"4.2\"/></g></svg>","TON":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#0098EA\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M17 19h30L32 48z\"/><path d=\"M32 19v29\"/></g></svg>","SHIB":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#FFA409\"/><g fill=\"#fff\"><path d=\"M18 17l9 7h10l9-7v19a14 11 0 0 1-28 0z\"/></g><g fill=\"#FFA409\"><circle cx=\"26\" cy=\"33\" r=\"2.6\"/><circle cx=\"38\" cy=\"33\" r=\"2.6\"/><path d=\"M29 40h6l-3 3z\"/></g></svg>","LTC":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#345D9D\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M29 14l-8 28h23\"/><path d=\"M17 33l18-6\"/></g></svg>","BCH":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#8DC351\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(-15 32 32)\"><path d=\"M25 18v28\"/><path d=\"M25 18h11a6.5 6.5 0 0 1 0 13H25\"/><path d=\"M25 31h13a7.5 7.5 0 0 1 0 15H25\"/><path d=\"M30 12v6\"/><path d=\"M36 12v6\"/><path d=\"M30 46v6\"/><path d=\"M36 46v6\"/></g></svg>","NEAR":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#1A1A1A\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M22 46V19l20 27V19\"/></g></svg>","UNI":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#FF007A\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M22 20v16a10 10 0 0 0 20 0V20\"/></g><circle cx=\"48\" cy=\"17\" r=\"3.5\" fill=\"#fff\"/></svg>","APT":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#00B8A0\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M15 25q17 7 34 0\"/><path d=\"M15 33q17 7 34 0\"/><path d=\"M15 41q17 7 34 0\"/></g></svg>","ICP":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs><linearGradient id=\"gI\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#3B00B9\"/><stop offset=\"1\" stop-color=\"#29ABE2\"/></linearGradient></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"url(#gI)\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M32 32C26 22 14 22 14 32C14 42 26 42 32 32C38 22 50 22 50 32C50 42 38 42 32 32z\"/></g></svg>","ETC":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#3AB83A\"/><g fill=\"#fff\"><path d=\"M32 11l-13 21 13 8 13-8z\"/><path d=\"M32 44l-13-8 13 17 13-17-13 8z\"/></g><path d=\"M24 32h16\" stroke=\"#3AB83A\" stroke-width=\"3\"/></svg>","XLM":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#14B6E7\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M32 17a15 15 0 1 0 0 30a15 15 0 1 0 0-30z\"/><path d=\"M14 38l36-12\"/></g></svg>","ATOM":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#2E3148\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><ellipse cx=\"32\" cy=\"32\" rx=\"19\" ry=\"7.5\" transform=\"rotate(0 32 32)\"/><ellipse cx=\"32\" cy=\"32\" rx=\"19\" ry=\"7.5\" transform=\"rotate(60 32 32)\"/><ellipse cx=\"32\" cy=\"32\" rx=\"19\" ry=\"7.5\" transform=\"rotate(120 32 32)\"/></g><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"#fff\"/></svg>","FIL":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#0090FF\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M26 48V24a8 8 0 0 1 8-8h8\"/><path d=\"M19 32h20\"/><path d=\"M19 40h17\"/></g></svg>","ARB":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#213147\"/><g fill=\"none\" stroke=\"#28A0F0\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M22 47l10-27 10 27\"/><path d=\"M26.5 38h11\"/></g></svg>","OP":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#FF0420\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M14 32a9 9 0 1 0 18 0a9 9 0 1 0-18 0\"/><path d=\"M37 42V22h6a6.5 6.5 0 0 1 0 13h-6\"/></g></svg>","SUI":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#4DA2FF\"/><g fill=\"#fff\"><path d=\"M32 13c9 10 15 17 15 25a15 15 0 0 1-30 0c0-8 6-15 15-25z\"/></g><path d=\"M22 39c4-5 8 3 12-1s6-2 8 0\" fill=\"none\" stroke=\"#4DA2FF\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>","INJ":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#0082FA\"/><g fill=\"#fff\"><path d=\"M36 13L21 36h10l-3 15 15-24H33z\"/></g></svg>","AAVE":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs><linearGradient id=\"gA\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#B6509E\"/><stop offset=\"1\" stop-color=\"#2EBAC6\"/></linearGradient></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"url(#gA)\"/><g fill=\"#fff\"><path d=\"M32 14a14 14 0 0 1 14 14v22l-4.7-4-4.6 4-4.7-4-4.7 4-4.6-4-4.7 4V28a14 14 0 0 1 14-14z\"/></g><g fill=\"#8B3F9E\"><circle cx=\"26\" cy=\"29\" r=\"3\"/><circle cx=\"38\" cy=\"29\" r=\"3\"/></g></svg>","HBAR":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#222222\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M22 16v32\"/><path d=\"M42 16v32\"/><path d=\"M22 26h20\"/><path d=\"M22 38h20\"/></g></svg>","PEPE":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#4C9F3A\"/><circle cx=\"22\" cy=\"25\" r=\"8\" fill=\"#fff\"/><circle cx=\"42\" cy=\"25\" r=\"8\" fill=\"#fff\"/><circle cx=\"24\" cy=\"26\" r=\"3.2\" fill=\"#111\"/><circle cx=\"40\" cy=\"26\" r=\"3.2\" fill=\"#111\"/><path d=\"M15 42q17 9 34 0\" fill=\"none\" stroke=\"#143d12\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>","XMR":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#FF6600\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M16 43V22l16 15 16-15v21\"/></g></svg>","ALGO":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs></defs><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#1B1B1B\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"\"><path d=\"M20 47l12-30 12 30\"/><path d=\"M26 37h12\"/></g></svg>","MOON":"<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#AB9FF2\"/><circle cx=\"32\" cy=\"32\" r=\"25\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".4\" stroke-width=\"1.6\"/><path fill=\"#fff\" transform=\"translate(32 32) scale(1.2) translate(-12.2 -12)\" d=\"M15.5 3.2A9 9 0 1 0 20.8 15 7.2 7.2 0 0 1 15.5 3.2z\"/></svg>"};
const lsG=k=>{try{return localStorage.getItem(k)}catch(e){return MEM[k]||null}},lsS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}MEM[k]=v};
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function hashPin(p){try{const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('mm-pin:'+p));return b64(h)}catch(e){return 'p:'+p}}
async function bio(){
  if(!window.PublicKeyCredential||!navigator.credentials)throw{nb:1};
  let av=false;try{av=await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch(e){}
  if(!av)throw{nb:1};
  const ch=crypto.getRandomValues(new Uint8Array(32)),id=lsG('mm_cred');
  try{
    if(!id){const cr=await navigator.credentials.create({publicKey:{challenge:ch,rp:{name:'Moon Markets'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'portfolio',displayName:'Moon Markets portfolio'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});lsS('mm_cred',b64(cr.rawId))}
    else await navigator.credentials.get({publicKey:{challenge:ch,allowCredentials:[{type:'public-key',id:ub64(id)}],userVerification:'required',timeout:60000}});
    return true}
  catch(e){const m=String(e&&e.message||'');if(e&&(e.name==='SecurityError'||e.name==='NotSupportedError'||/feature|policy|permission|not enabled/i.test(m)))throw{nb:1};throw{cancel:1}}}
function placeholder(c){const d=mkData(),now=Math.floor(Date.now()/BAR)*BAR;
  if(c.sp&&c.sp.length>2){const L=c.sp.length,n=7*96;for(let i=0;i<n;i++){const f=i/(n-1)*(L-1),k=Math.min(L-2,Math.floor(f)),v=i===n-1?c.p:c.sp[k]+(c.sp[k+1]-c.sp[k])*(f-k),o=i?d.c[i-1]:v;push(d,now-(n-1-i)*BAR,o,Math.max(o,v),Math.min(o,v),v,0)}}
  else for(let i=0;i<200;i++)push(d,now-(199-i)*BAR,c.p,c.p,c.p,c.p,0);
  c.d=d;c.bc={'15m':d};c.ph=1}
var BNS=['BTC','ETH','BNB','XRP','SOL','DOGE','ADA','TRX','AVAX','LINK','DOT','TON','SHIB','LTC','BCH','NEAR','UNI','APT','ICP','ETC','XLM','ATOM','FIL','ARB','OP','SUI','INJ','AAVE','HBAR','PEPE','ALGO'];
const BNREST=['https://api.binance.com','https://data-api.binance.vision'],BNWS=['wss://stream.binance.com:9443','wss://data-stream.binance.vision'];
async function bnKl(sym,iv,lim,end){for(const h of BNREST){try{const r=await fetch(`${h}/api/v3/klines?symbol=${sym}USDT&interval=${iv}&limit=${lim}`+(end?`&endTime=${end}`:''));
  if(r.ok){const a=await r.json();if(Array.isArray(a)&&a.length)return a.map(k=>[k[0],+k[1],+k[2],+k[3],+k[4],+k[5]])}}catch(_){}}return null}
function bnExp(d,rows,step,lim){const n=step/BAR;for(const[t,o,h,l,c,v]of rows){const up=c>=o,ih=Math.floor(n*(up?.75:.25)),il=Math.floor(n*(up?.25:.75));
  for(let i=0;i<n;i++){const tt=t+i*BAR;if(tt>=lim)return;const a=o+(c-o)*i/n,b=o+(c-o)*(i+1)/n;
    push(d,tt,a,i===ih?Math.max(h,a,b):Math.max(a,b),i===il?Math.min(l,a,b):Math.min(a,b),b,v/n)}}}
function bnBuild(c){const k=c.bk,d=mkData(),m0=k.m[0][0];
  bnExp(d,k.d,864e5,k.h.length?k.h[0][0]:m0);bnExp(d,k.h,36e5,m0);bnExp(d,k.m,BAR,Infinity);
  const L=d.c.length-1;if(c.live&&L>=0){if(c.p>d.h[L])d.h[L]=c.p;if(c.p<d.l[L])d.l[L]=c.p;d.c[L]=c.p}
  c.d=d;c.bc={'15m':d};c.ph=0}
async function bnLoad(c){const m=await bnKl(c.s,'15m',1000);if(!m)return false;
  const h=(await bnKl(c.s,'1h',1000,m[0][0]-1))||[],dd=(await bnKl(c.s,'1d',600,(h.length?h[0][0]:m[0][0])-1))||[];
  c.bk={m,h,d:dd};if(c.d){bnBuild(c);if(c===COINS[cur])need(1)}return true}

/* ---------- engine state (module level, mutated only from effects / handlers) ---------- */
let cur=0,BAL=START,CAN=0,TVFB=0,M={mode:'none'};
let V={},W=0,H=0,DPR=1,rf=0,dM=0,CL={};
const MEM={};
/* callbacks the React components register so the canvas engine can push UI changes */
const UI={onSel:()=>{},onLegend:()=>{},sync:()=>{}};

/* keep candle data of the visible coin growing every second */
function tickData(){
  const bk=Math.floor(Date.now()/BAR)*BAR;
  for(const c of COINS){const d=c.d;if(!d)continue;let L=d.t.length-1;
    while(d.t[L]+BAR<=bk){const o=d.c[L];push(d,d.t[L]+BAR,o,o,o,o,0);L++;for(const tf in c.bc)if(tf!=='15m')fold(c.bc[tf],tf,d,L)}
    live(c,0);
  }
}
const loaded=[];
function ensure(c){if(c.d)return;if(c.bk)bnBuild(c);else placeholder(c);loaded.push(c);if(loaded.length>6){const o=loaded.shift();if(o!==c&&o!==COINS[cur]){o.d=null;o.bc={}}else loaded.push(o)}}
function loadHist(c){if(c.pre||c.hl||c.bk||!BNS.includes(c.s))return;c.hl=1;
  bnLoad(c).then(ok=>{if(!ok){c.hl=0;setTimeout(()=>{if(c===COINS[cur])loadHist(c)},15000)}})}

/* ---------- pointer handling for the canvas chart (attached from useEffect) ---------- */
function bindPointer(){
  const P=new Map();
  const loc=e=>{const r=cx.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
  const down=e=>{
    const p=loc(e);cx.setPointerCapture(e.pointerId);P.set(e.pointerId,p);
    if(P.size===2){const[a,b]=[...P.values()];M={mode:'pinch',d0:Math.hypot(a.x-b.x,a.y-b.y)||1,n0:S.n};return}
    if(P.size>2)return;
    let mode=p.x>W-AX?'py':p.y>H-TAX?'tx':S.tool==='cross'?'pan':'draw';const hh=mode==='pan'?hit(p):null;if(hh){mode='move';S.sel=hh.d}else if(mode==='pan')S.sel=null;
    M={mode,x0:p.x,y0:p.y,off0:S.off,n0:S.n,pz0:S.pz,py0:S.py,man:S.pz!==1||S.py!==0,hh,o:hh&&{...hh.d}};
    if(mode==='draw'){const t=V.tAt(V.fi(p.x)),pr=V.inv(p.y);S.draft={k:S.tool,t1:t,p1:pr,t2:t,p2:pr,pt:pr,ps:pr}}
    need(1);
  };
  const move=e=>{
    const p=loc(e);S.hov=p;
    if(!P.has(e.pointerId)){need(0);return}
    P.set(e.pointerId,p);
    switch(M.mode){
      case'pinch':{const[a,b]=[...P.values()];S.n=Math.max(10,Math.min(300,Math.round(M.n0*M.d0/(Math.hypot(a.x-b.x,a.y-b.y)||1))));break}
      case'pan':S.off=Math.max(0,Math.min(V.n-10,M.off0+Math.round((p.x-M.x0)/V.slot)));if(M.man)S.py=M.py0+(p.y-M.y0)/V.pH*1.12/S.pz;break;
      case'tx':S.n=Math.max(10,Math.min(300,Math.round(M.n0*Math.exp(-(p.x-M.x0)/150))));break;
      case'py':S.pz=Math.min(20,Math.max(.2,M.pz0*Math.exp((M.y0-p.y)/150)));break;
      case'draw':if(S.draft){const d=S.draft,yy=V.inv(Math.min(Math.max(p.y,V.pY),V.pY+V.pH));d.t2=V.tAt(V.fi(p.x));if(d.k==='long'||d.k==='short'){d.pt=posClamp(d,yy);d.ps=d.p1-(d.pt-d.p1)/2}else d.p2=yy}break;
      case'move':moveDrawing(p);break}
    need(1);
  };
  const up=e=>{
    if(!P.has(e.pointerId))return;P.delete(e.pointerId);
    if(M.mode==='draw'&&S.draft){const d=S.draft;const ip=d.k==='long'||d.k==='short';if(ip)fixPos(d);if(ip||d.k==='h'||d.k==='v'||d.t1!==d.t2||d.p1!==d.p2){if(d.k==='m')COINS[cur].dr=COINS[cur].dr.filter(z=>z.k!=='m');COINS[cur].dr.push(d);S.sel=d}S.draft=null;S.tool='cross';UI.sync()}
    if(P.size===0){M={mode:'none'};if(e.pointerType!=='mouse')S.hov=null}else if(M.mode==='pinch')M={mode:'none'};
    need(1);
  };
  const leave=e=>{if(e.pointerType==='mouse'){S.hov=null;need(0)}};
  const dbl=e=>{if(loc(e).x>W-AX){S.pz=1;S.py=0}else resetView();need(1)};
  const wheel=e=>{e.preventDefault();
    if(e.shiftKey)S.pz=Math.min(20,Math.max(.2,S.pz*(e.deltaY>0?.9:1.1)));else S.n=Math.max(10,Math.min(300,Math.round(S.n*(e.deltaY>0?1.12:.89))));need(1)};
  const el=cx;
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('pointerleave',leave);el.addEventListener('dblclick',dbl);
  el.addEventListener('wheel',wheel,{passive:false});
  return()=>{
    el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);
    el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);
    el.removeEventListener('pointerleave',leave);el.removeEventListener('dblclick',dbl);
    el.removeEventListener('wheel',wheel);
  };
}

/* ===================== React UI ===================== */
const ICB="grid place-items-center flex-none overflow-hidden rounded-full text-[11px] font-bold text-[color:var(--ac)] [&_svg]:block [&_svg]:w-full [&_svg]:h-full [&_img]:block [&_img]:w-full [&_img]:h-full [&_img]:object-cover";
const UPC="text-[color:var(--up)] bg-[rgba(46,192,139,.12)]",DNC="text-[color:var(--dn)] bg-[rgba(229,72,77,.12)]";
const CHPS="inline-block font-semibold text-[11px] px-[7px] py-0.5 rounded-md mt-[3px]";
const CHPB="inline-block font-semibold text-[12px] px-2 py-[3px] rounded-lg mt-1";
const PILL="font-semibold px-2.5 py-[5px] rounded-full whitespace-nowrap transition-[color,background-color] duration-500";
const PBTN="border-0 rounded-xl bg-[color:var(--tx)] text-[color:var(--pn)] font-semibold text-[14px] px-[18px] py-3 cursor-pointer disabled:opacity-50 transition hover:-translate-y-px hover:shadow-[0_10px_22px_-12px_var(--ac)] active:scale-[.97]";
const BTN="p-3 border-0 rounded-xl font-semibold text-[15px] cursor-pointer text-white disabled:opacity-40 disabled:cursor-not-allowed transition hover:-translate-y-px hover:shadow-[0_10px_22px_-12px_var(--ac)] active:scale-[.97]";
const BTN0="flex-none border rounded-lg px-[9px] py-[5px] text-[12px] leading-[1.2] cursor-pointer transition active:scale-[.97]";
const GHOST="mt-2.5 bg-[color:var(--bg)] text-[color:var(--tx)] border border-[color:var(--ln)] rounded-xl px-4 py-[9px] font-semibold text-[13px] cursor-pointer transition active:scale-[.97]";
const LCARD="relative overflow-hidden bg-[color:var(--pn)] border border-[color:var(--ln)] rounded-[20px] pt-[22px] px-[18px] pb-2.5 min-w-0 transition-[box-shadow,border-color] duration-300 hover:shadow-[0_14px_34px_-18px_rgba(171,159,242,.7)] before:content-[''] before:absolute before:-top-[120px] before:-right-20 before:w-[280px] before:h-[280px] before:rounded-full before:bg-[radial-gradient(circle,rgba(171,159,242,.28),transparent_70%)] before:animate-[blob_9s_ease-in-out_infinite_alternate] before:pointer-events-none [&>*]:relative";
const GC="flex-none w-[166px] snap-start flex flex-col gap-3 p-3.5 bg-[color:var(--bg)] border border-[color:var(--ln)] rounded-2xl cursor-pointer transition duration-[250ms] hover:-translate-y-0.5 hover:border-[color:var(--ac)] hover:shadow-[0_10px_22px_-16px_var(--ac)]";
const GS="flex gap-2.5 overflow-x-auto snap-x snap-proximity pt-0.5 px-0.5 pb-2 -mx-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const OVT="bg-[color:var(--bg)] border border-[color:var(--ln)] rounded-[14px] p-3.5 min-w-0";
const SENT="h-1.5 rounded-full bg-[rgba(229,72,77,.35)] overflow-hidden";
const NAVB="flex-none w-10 h-10 grid place-items-center rounded-xl border border-[color:var(--ln)] bg-[color:var(--pn)] text-[color:var(--tx)] cursor-pointer transition-[border-color] duration-200 hover:border-[color:var(--ac)]";
const HRW="grid grid-cols-[36px_minmax(0,1fr)_auto] gap-3 items-center px-1 py-3 border-t border-[color:var(--ln)] animate-[mmFade_.5s_ease_both]";
const PNL="bg-[color:var(--pn)] border border-[color:var(--ln)] min-w-0";
const AL=['var(--ac)','rgba(171,159,242,.75)','rgba(171,159,242,.55)','rgba(171,159,242,.4)','rgba(171,159,242,.28)'];
const sgn=v=>(v>=0?'+':'−')+Math.abs(v).toFixed(2)+'%';
const fv=v=>v>=1e9?(v/1e9).toFixed(2)+'B':v>=1e6?(v/1e6).toFixed(1)+'M':Math.round(v/1e3)+'K';
const big=v=>v==null?'—':v>=1e12?'$'+(v/1e12).toFixed(2)+'T':v>=1e9?'$'+(v/1e9).toFixed(2)+'B':v>=1e6?'$'+(v/1e6).toFixed(2)+'M':usd(v);
const qn=v=>v==null?'—':v>=1e9?(v/1e9).toFixed(2)+'B':v>=1e6?(v/1e6).toFixed(2)+'M':v>=1e3?(v/1e3).toFixed(1)+'K':String(Math.round(v));
const stepQ=c=>c.pre?1/c.p:Math.pow(10,Math.round(Math.log10(50/c.p)));
const tvOk=c=>!!c&&!c.pre&&BNS.includes(c.s);
const loadTv=()=>new Promise((res,rej)=>{
  if(window.TradingView)return res();
  let s=document.querySelector('script[data-tv-js]');
  if(!s){s=document.createElement('script');s.src='https://s3.tradingview.com/tv.js';s.async=true;s.dataset.tvJs='1';document.head.appendChild(s)}
  s.addEventListener('load',()=>res());
  s.addEventListener('error',()=>{s.remove();rej(new Error('tradingview'))});
});

/* animated number (replaces tw()) */
function useTween(to,fmt,dur=550){
  const [txt,setTxt]=useState('');
  const r=useRef({v:null,raf:0}),f=useRef(fmt);f.current=fmt;
  useEffect(()=>{
    const s=r.current;
    if(!isFinite(to)){cancelAnimationFrame(s.raf);s.v=null;setTxt('—');return}
    const from=s.v;s.v=to;
    if(from==null||from===to||document.hidden){setTxt(f.current(to));return}
    cancelAnimationFrame(s.raf);const t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);setTxt(f.current(k<1?from+(to-from)*e:to));if(k<1)s.raf=requestAnimationFrame(step)};
    s.raf=requestAnimationFrame(step);
  },[to,dur]);
  useEffect(()=>()=>cancelAnimationFrame(r.current.raf),[]);
  return txt;
}
function Tw({v,fmt,className}){const t=useTween(v,fmt);return <span className={className}>{t}</span>}

/* coin logo: inline SVG from ICON, plain <img> if a url exists, monogram otherwise */
function CoinIcon({c,className}){
  const [bad,setBad]=useState(false);
  const svg=c.pre?ICON.MOON:ICON[c.s];
  if(svg)return <div className={className} dangerouslySetInnerHTML={{__html:svg}}/>;
  if(c.img&&!bad)return <div className={className}><img src={c.img} alt="" decoding="async" referrerPolicy="no-referrer" onError={()=>setBad(true)}/></div>;
  const t=String(c.s).slice(0,4),n=t.length,fs=n<=2?15:n===3?12.5:10.5;
  return <div className={className}><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#AB9FF2" fillOpacity=".2"/><circle cx="20" cy="20" r="19.2" fill="none" stroke="#AB9FF2" strokeOpacity=".45" strokeWidth="1.2"/><text x="20" y="20.5" textAnchor="middle" dominantBaseline="central" fontFamily="Poppins,sans-serif" fontWeight="600" fontSize={fs} fill="#8D7DEA">{t}</text></svg></div>;
}

/* top gainer / loser rotating strip (header) */
function MoverCell({k,paused,onOpen}){
  const [idx,setIdx]=useState(0),[out,setOut]=useState(null);
  const last=useRef(null),tm=useRef(0);
  const L=COINS.filter(c=>c.live&&!c.pre&&ch24(c)!=null);
  const M=[...L].sort((x,y)=>k==='g'?ch24(y)-ch24(x):ch24(x)-ch24(y)).slice(0,5);
  const c=M.length?M[idx%M.length]:null;
  useEffect(()=>{
    const prev=last.current;
    if(prev&&c&&prev.s!==c.s){setOut(prev);clearTimeout(tm.current);tm.current=setTimeout(()=>setOut(null),380)}
    last.current=c?{s:c.s,c,p:c.p,ch:ch24(c)}:null;
  });
  useEffect(()=>{
    let iv=0;const st=setTimeout(()=>{iv=setInterval(()=>{if(!paused.current)setIdx(i=>i+1)},3600)},k==='l'?1800:0);
    return()=>{clearTimeout(st);clearInterval(iv);clearTimeout(tm.current)};
  },[k,paused]);
  const MI="absolute inset-0 flex items-center gap-[7px] text-[12px] whitespace-nowrap";
  const row=o=><>
    <CoinIcon c={o.c} className={ICB+' w-5 h-5'}/><b className="font-semibold">{o.c.s}</b>
    <span className="text-[color:var(--mu)] overflow-hidden text-ellipsis max-[520px]:hidden">{usd(o.p)}</span>
    <span className={'ml-auto font-semibold '+(o.ch>=0?'text-[color:var(--up)]':'text-[color:var(--dn)]')}>{sgn(o.ch)}</span></>;
  const g=k==='g';
  return (
    <button className={"flex items-center gap-2.5 px-3.5 py-[9px] border-0 bg-transparent text-[color:var(--tx)] text-left cursor-pointer min-w-0 transition-colors duration-[250ms] hover:bg-[color:color-mix(in_srgb,var(--bg)_80%,transparent)] max-[520px]:px-2.5 max-[520px]:gap-2 "+(g?'rounded-bl-[20px]':'border-l border-[color:var(--ln)] rounded-br-[20px]')}
      aria-label={g?'Top gainer':'Top loser'}
      onMouseEnter={()=>{paused.current=1}} onMouseLeave={()=>{paused.current=0}}
      onClick={()=>{if(c)onOpen(c.s)}}>
      <span className={"flex-none text-[10px] font-semibold tracking-[.5px] uppercase px-2 py-[3px] rounded-full max-[520px]:px-1.5 "+(g?UPC:DNC)}>{g?'▲ Gainer':'▼ Loser'}</span>
      <span className="relative flex-1 min-w-0 h-[22px] overflow-hidden">
        {c&&<div key={'i'+c.s} className={MI+' animate-[mvIn_.5s_cubic-bezier(.2,.8,.2,1)_both]'}>{row({c,p:c.p,ch:ch24(c)})}</div>}
        {out&&<div key={'o'+out.s} className={MI+' animate-[mvOut_.38s_ease_both]'}>{row(out)}</div>}
      </span>
    </button>
  );
}

/* gainer / loser mini card */
function GCard({sym,price,pct,onOpen}){
  const c=COINS.find(x=>x.s===sym);
  return (
    <div className={GC} onClick={()=>onOpen(sym)}>
      <div className="flex items-center gap-[9px] min-w-0"><CoinIcon c={c} className={ICB+' w-[30px] h-[30px]'}/><div className="flex flex-col min-w-0"><b className="text-[14px] font-semibold">{sym}</b><span className="text-[11px] text-[color:var(--mu)] overflow-hidden text-ellipsis whitespace-nowrap">{c?c.n:sym}</span></div></div>
      <div className="flex justify-between items-center gap-1.5 text-[12px]"><b className="text-[13px] font-semibold">{usd(price)}</b><span className={CHPS+' '+(pct>=0?UPC:DNC)}>{pct>=0?'+':''}{pct.toFixed(2)}%</span></div>
    </div>
  );
}

/* ---------- markets list ---------- */
function ListView({E,flash,st,onOpen}){
  const L=BNS.filter(x=>E[x].pct!=null);
  let ov=null;
  if(L.length>=6){
    const up=L.filter(x=>E[x].pct>=0).length,u=Math.round(up/L.length*100),avg=L.reduce((a,x)=>a+E[x].pct,0)/L.length,tv=L.reduce((a,x)=>E[x].qv>E[a].qv?x:a,L[0]);
    const S2=[...L].sort((a,b)=>E[b].pct-E[a].pct);
    ov={u,avg,tv,G:S2.slice(0,8),Lo:[...S2].reverse().slice(0,8)};
  }
  const OVL="text-[10.5px] text-[color:var(--mu)] font-semibold uppercase tracking-[.5px]",OVV="text-[20px] font-semibold tracking-[-.3px] mt-2";
  const sec=(t,A)=>(
    <div className="mt-[22px]">
      <div className="flex justify-between items-baseline text-[15px] font-semibold mt-3 mb-3 text-[color:var(--mu)]"><span>{t}</span><em className="not-italic font-normal text-[11.5px] text-[color:var(--mu)]">Last 24h</em></div>
      <div className={GS}>{A.map(x=><GCard key={x} sym={x} price={E[x].price} pct={E[x].pct} onOpen={onOpen}/>)}</div>
    </div>);
  const BSTAT="ml-auto flex items-center gap-[7px] px-[11px] py-[5px] text-[11.5px] font-medium text-[color:var(--tx)] border border-[color:var(--ln)] rounded-full bg-[color:var(--bg)]";
  return (
    <div className="max-w-[760px] mx-auto animate-[mmView_.45s_cubic-bezier(.2,.8,.2,1)_both]">
      <div className={LCARD}>
        <div className="flex items-center gap-2.5"><h2 className="m-0 text-[19px] font-semibold tracking-[-.2px] leading-[1.3] text-[color:var(--tx)]">Market Overview</h2><span className={BSTAT}><span className="w-2 h-2 rounded-full bg-[color:var(--up)] animate-[dotP_2s_ease-out_infinite]"/><span>Last 24h</span></span></div>
        <div className="text-[12.5px] text-[color:var(--mu)] mt-1">How the market is moving right now</div>
        <div>{ov&&<>
          <div className="grid grid-cols-3 max-[420px]:grid-cols-2 gap-2 mt-4">
            <div className={OVT+' max-[420px]:col-span-full'}><div className={OVL}>Market mood</div><div className={OVV}>{ov.u}% up</div><div className={SENT+' mt-[9px]'}><i className="block h-full bg-[color:var(--up)] rounded-full transition-[width] duration-[600ms]" style={{width:ov.u+'%'}}/></div></div>
            <div className={OVT}><div className={OVL}>Avg change</div><div className={OVV+' '+(ov.avg>=0?'text-[color:var(--up)]':'text-[color:var(--dn)]')}>{ov.avg>=0?'+':''}{ov.avg.toFixed(2)}%</div><div className="text-[11px] text-[color:var(--mu)] mt-0.5">24h average</div></div>
            <div className={OVT}><div className={OVL}>Most traded</div><div className={OVV}>{ov.tv}</div><div className="text-[11px] text-[color:var(--mu)] mt-0.5">${fv(E[ov.tv].qv)} volume</div></div>
          </div>
          {sec('Top gainers',ov.G)}{sec('Top losers',ov.Lo)}</>}</div>
      </div>
      <div className={LCARD+' mt-3.5'}>
        <div className="flex items-center gap-2.5"><h2 className="m-0 text-[19px] font-semibold tracking-[-.2px] leading-[1.3] text-[color:var(--tx)]">Moon Crypto</h2><span className={BSTAT}><span className={'w-2 h-2 rounded-full '+(st.on?'bg-[color:var(--up)] animate-[dotP_2s_ease-out_infinite]':'bg-[color:var(--mu)]')}/><span>{st.t}</span></span></div>
        <div className="text-[12.5px] text-[color:var(--mu)] mt-1">Live prices and 24h change</div>
        <div className="grid grid-cols-[1fr_auto] gap-2.5 mt-3.5 pt-2.5 px-2 pb-2 text-[11px] font-semibold text-[color:var(--mu)] uppercase tracking-[.6px] border-b border-[color:var(--ln)]"><span>Coin</span><span className="text-right">Price · 24h</span></div>
        <div>{BNS.map(x=>{
          const e=E[x],co=COINS.find(k=>k.s===x),f=flash[x];
          return (
            <div key={x} onClick={()=>onOpen(x)} className="relative flex items-center gap-3.5 px-2 py-[13px] border-t border-[color:var(--ln)] first:border-t-0 rounded-xl cursor-pointer transition-colors duration-200 hover:bg-[color:var(--bg)]">
              {f&&<span key={f.n} className={'absolute inset-0 rounded-xl pointer-events-none '+(f.d>0?'animate-[bnU_.9s_ease-out]':'animate-[bnD_.9s_ease-out]')}/>}
              <CoinIcon c={co} className={ICB+' w-10 h-10'}/>
              <div className="flex-1 flex flex-col min-w-0"><b className="text-[15px] font-semibold">{x}</b><span className="text-[12px] text-[color:var(--mu)] mt-px">{co?co.n:x}</span></div>
              <div className="flex flex-col items-end"><b className="text-[15px] font-semibold tracking-[-.1px]">{e.price?usd(e.price):'—'}</b><span className={CHPB+(e.pct!=null?' '+(e.pct>=0?UPC:DNC):'')}>{e.pct!=null?(e.pct>=0?'+':'')+e.pct.toFixed(2)+'%':'—'}</span></div>
            </div>);
        })}</div>
      </div>
    </div>
  );
}

/* ---------- portfolio (lock screen + detailed dashboard) ---------- */
const PCOL=['#AB9FF2','#2EC08B','#8D7DEA','#F5A623','#5BA8F5','#C9C0F7'];
const FPSVG=<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M12 11v3a8 8 0 0 1-1.3 4.4"/><path d="M8.5 7.5A5 5 0 0 1 17 11v1.5a12 12 0 0 1-.7 4"/><path d="M5.5 15A10 10 0 0 0 7 11a5 5 0 0 1 .4-2"/><path d="M4 7.5A9 9 0 0 1 20.5 9"/><path d="M14.5 11v2a10 10 0 0 1-1.6 5.5"/><path d="M9.5 11v.5a6 6 0 0 1-1.2 3.7"/></svg>;
const eqOf=(bal,pos)=>bal+Object.keys(pos).reduce((t,s)=>{const c=COINS.find(x=>x.s===s);return t+(c?pos[s].q*c.p:0)},0);
const ago=t=>{const s=Math.max(0,(Date.now()-t)/1e3);return s<60?'just now':s<3600?Math.floor(s/60)+'m ago':s<86400?Math.floor(s/3600)+'h ago':Math.floor(s/86400)+'d ago'};
const dt=t=>new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const sm=v=>(v>=0?'+':'−')+usd(Math.abs(v));
const cc=v=>v>=0?'text-[color:var(--up)]':'text-[color:var(--dn)]';
const SEG=on=>'flex-none border-0 rounded-[9px] px-3 py-1.5 text-[12px] leading-[1.2] cursor-pointer transition active:scale-[.97] '+(on?'bg-[color:var(--pn)] text-[color:var(--tx)] font-semibold shadow-[0_1px_6px_rgba(171,159,242,.3)]':'bg-transparent text-[color:var(--mu)]');
const EYE=<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>;
const EYEX=<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>;
const LOCKI=<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>;

/* portfolio value over time (recorded every 30 s and after every trade) */
function ValueChart({hist,eq,mask}){
  const [rg,setRg]=useState('All'),[hv,setHv]=useState(null);
  const now=Date.now(),R={'1H':36e5,'24H':864e5,'7D':6048e5,'All':Infinity};
  let P=hist.filter(h=>now-h.t<=R[rg]).concat([{t:now,v:eq}]);
  const thin=P.length<=2;
  if(P.length<2)P=[{t:now-6e4,v:eq},{t:now,v:eq}];
  const VW=600,VH=160,t0=P[0].t,t1=P[P.length-1].t;
  let lo=Infinity,hi=-Infinity;for(const p of P){if(p.v<lo)lo=p.v;if(p.v>hi)hi=p.v}
  if(hi-lo<1e-6){const e=Math.max(1,hi*.002);hi+=e;lo-=e}
  const pd=(hi-lo)*.15;lo-=pd;hi+=pd;
  const X=t=>(t-t0)/((t1-t0)||1)*VW,Y=v=>VH-(v-lo)/(hi-lo)*VH;
  const line=P.map((p,i)=>(i?'L':'M')+X(p.t).toFixed(1)+' '+Y(p.v).toFixed(1)).join(' ');
  const first=P[0].v,chg=eq-first,pct=first?chg/first*100:0,up=chg>=0,hex=up?'#2EC08B':'#E5484D';
  const pt=hv!=null?P[Math.min(hv,P.length-1)]:null;
  const move=e=>{const r=e.currentTarget.getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),t=t0+f*(t1-t0);let b=0,bd=Infinity;P.forEach((p,i)=>{const d=Math.abs(p.t-t);if(d<bd){bd=d;b=i}});setHv(b)};
  return (
    <div className="mt-5">
      <div className="flex justify-between items-center gap-2 flex-wrap">
        <div className="text-[12px] text-[color:var(--mu)] min-h-[18px]">{pt
          ?<><b className="text-[color:var(--tx)] font-semibold">{mask?'••••••':usd(pt.v)}</b> · {dt(pt.t)}</>
          :<>Change ({rg}) <b className={'font-semibold '+cc(chg)}>{mask?'••••':sm(chg)} ({sgn(pct)})</b></>}</div>
        <div className="inline-flex bg-[color:var(--bg)] rounded-xl p-[3px] gap-0.5">{Object.keys(R).map(k=><button key={k} onClick={()=>setRg(k)} className={SEG(rg===k)}>{k}</button>)}</div>
      </div>
      <div className="relative mt-3 h-[160px] touch-none cursor-crosshair" onPointerMove={move} onPointerLeave={()=>setHv(null)}>
        <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" aria-label="Portfolio value chart">
          <defs><linearGradient id="pvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hex} stopOpacity=".22"/><stop offset="1" stopColor={hex} stopOpacity="0"/></linearGradient></defs>
          <path d={line+` L${VW} ${VH} L0 ${VH} Z`} fill="url(#pvg)"/>
          <line x1="0" x2={VW} y1={Y(first)} y2={Y(first)} style={{stroke:'var(--ln)'}} strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/>
          <path d={line} fill="none" stroke={hex} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round"/>
          {pt&&<line x1={X(pt.t)} x2={X(pt.t)} y1="0" y2={VH} style={{stroke:'var(--mu)'}} strokeDasharray="3 3" vectorEffect="non-scaling-stroke"/>}
        </svg>
        {pt&&<span className="absolute w-2.5 h-2.5 rounded-full border-2 border-[color:var(--pn)] -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{left:(X(pt.t)/VW*100)+'%',top:(Y(pt.v)/VH*100)+'%',background:hex}}/>}
      </div>
      {thin&&<div className="text-[11px] text-[color:var(--mu)] mt-2">The chart fills in as your value is recorded (every 30 seconds while the app is open, and after each trade).</div>}
    </div>);
}

function PortfolioView({pos,bal,trades,stats,hist,lk,pinVal,setPinVal,pinRef,onBack,onOpen,onTrade,onLock,onReset,onBio,onPinMode,onBioMode,onPin}){
  const [mask,setMask]=useState(()=>lsG('mm_mask')==='1');
  const [sk,setSk]=useState('v'),[exp,setExp]=useState(null),[af,setAf]=useState('all'),[seg,setSeg]=useState(null),[more,setMore]=useState(false);
  const toggleMask=()=>setMask(m=>{lsS('mm_mask',m?'0':'1');return !m});
  const MU="text-[color:var(--mu)] text-[12px]",LERR="text-[color:var(--dn)] text-[12px] min-h-4 mt-1.5",LNK="bg-transparent border-0 text-[color:var(--ac)] font-semibold text-[13px] p-2 cursor-pointer";
  const M=s=>mask?'••••••':s;
  let body;
  if(lk.on){
    const m=lk.mode,t=m==='set'?'Create a 4-digit PIN':m==='confirm'?'Confirm your PIN':'Enter your PIN';
    body=(
      <div className={PNL+' rounded-[20px] p-5'}><div className="flex flex-col items-center text-center gap-1.5 px-2 py-7">
        <div className="w-16 h-16 rounded-[20px] bg-[color:var(--bg)] grid place-items-center text-[color:var(--ac)] mb-2">{FPSVG}</div>
        {m==='bio'?<>
          <b className="text-[16px] font-semibold">Portfolio locked</b><span className={MU+' max-w-[280px]'}>Verify with fingerprint or Face ID to view your portfolio.</span>
          <button className={'mt-3.5 min-w-[200px] '+PBTN} onClick={onBio}>Unlock</button><div className={LERR}>{lk.msg}</div>
          <button className={LNK} onClick={onPinMode}>Use PIN instead</button></>
        :<>
          <b className="text-[16px] font-semibold">{t}</b><span className={MU+' max-w-[280px]'}>{m==='pin'?'Unlock your portfolio with your PIN.':'You will use this PIN to open your portfolio.'}</span>
          <input ref={pinRef} key={m} value={pinVal} onChange={e=>setPinVal(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')onPin(e.target.value)}} className="w-[200px] mt-3 text-center tracking-[12px] font-semibold text-[22px] p-2.5 border border-[color:var(--ln)] rounded-xl bg-[color:var(--bg)] text-[color:var(--tx)] select-text focus:outline focus:outline-2 focus:outline-[color:var(--ac)] focus:outline-offset-1" type="password" inputMode="numeric" pattern="[0-9]*" maxLength={4} autoComplete="off"/>
          <button className={'mt-3.5 min-w-[200px] '+PBTN} onClick={()=>onPin(pinVal)}>{m==='set'?'Continue':'Unlock'}</button><div className={LERR}>{lk.msg}</div>
          {lk.inf?<span className={MU+' max-w-[280px]'}>{lk.inf}</span>:null}
          {m==='pin'?<button className={LNK} onClick={onBioMode}>Use fingerprint instead</button>:null}</>}
      </div></div>);
  }else{
    /* ---- numbers ---- */
    const H=Object.keys(pos).map(s=>{const c=COINS.find(x=>x.s===s);if(!c)return null;const P2=pos[s],v=P2.q*c.p,g=v-P2.cost,ch=ok(c)&&ch24(c)!=null?ch24(c):0;
      return{c,q:P2.q,cost:P2.cost,avg:P2.cost/P2.q,v,g,gp:P2.cost?g/P2.cost*100:0,ch,d24:v-v/(1+ch/100)}}).filter(Boolean);
    const hv=H.reduce((t,h)=>t+h.v,0),inv=H.reduce((t,h)=>t+h.cost,0),unreal=hv-inv,eq=bal+hv,pl=eq-START,pp=pl/START*100;
    const day=H.reduce((t,h)=>t+h.d24,0),dayPct=hv-day>0?day/(hv-day)*100:0;
    H.forEach(h=>{h.al=eq>0?h.v/eq*100:0});
    const SK={v:(a,b)=>b.v-a.v,g:(a,b)=>b.g-a.g,ch:(a,b)=>b.ch-a.ch,az:(a,b)=>a.c.s.localeCompare(b.c.s)};
    const L=[...H].sort(SK[sk]),byV=[...H].sort(SK.v);
    const sg=byV.slice(0,5).map((h,i)=>({n:h.c.s,v:h.v,col:PCOL[i]}));const rest=byV.slice(5).reduce((t,h)=>t+h.v,0);
    if(rest>0)sg.push({n:'Other',v:rest,col:PCOL[5]});if(bal>0)sg.push({n:'Cash',v:bal,col:'var(--ln)'});
    const pc=v=>eq>0?v/eq*100:0;
    const best=H.length?H.reduce((a,b)=>b.gp>a.gp?b:a):null,worst=H.length>1?H.reduce((a,b)=>b.gp<a.gp?b:a):null;
    const big1=byV[0]||null,mover=H.length?H.reduce((a,b)=>Math.abs(b.ch)>Math.abs(a.ch)?b:a):null;
    const ST="flex flex-col gap-0.5 min-w-0 bg-[color:var(--bg)] rounded-xl px-3 py-2.5 animate-[mmFade_.5s_ease_both]",STB="text-[14px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis";
    const HB="font-semibold text-[14px]",HMU="block text-[11px] text-[color:var(--mu)] overflow-hidden text-ellipsis whitespace-nowrap";
    const CARD=PNL+' rounded-[20px] p-5 mt-3',H2="flex justify-between items-center gap-2 flex-wrap font-semibold text-[15px]";
    const EMPTY="text-center px-3 py-[22px] border border-dashed border-[color:var(--ln)] rounded-[14px] text-[color:var(--mu)] text-[13px] mt-3";
    const SBTN=col=>'flex-1 border-0 rounded-xl py-2.5 text-[13px] font-semibold cursor-pointer text-white transition active:scale-[.97] hover:-translate-y-px '+col;
    const tiles=[
      ['Cash',M(usd(bal)),'Available to trade'],
      ['Invested',M(usd(inv)),'Cost basis incl. fees'],
      ['Holdings value',M(usd(hv)),H.length+(H.length===1?' asset':' assets')],
      ['Unrealized P/L',M(sm(unreal)),inv?sgn(unreal/inv*100)+' on open positions':'No open positions',unreal],
      ['Realized P/L',M(sm(stats.real)),'Locked in from sells',stats.real],
      ['Total P/L',M(sm(pl)),'vs $'+START.toLocaleString('en-US')+' start',pl],
      ['Fees paid',M(usd(stats.fees)),(FEE*100)+'% per trade'],
      ['Trades',String(stats.n),stats.buys+' buys · '+stats.sells+' sells']];
    /* donut */
    const R=40,CF=2*Math.PI*R;let acc=0;const sv=sg.filter(x=>x.v>0),hs=seg!=null?sv[seg]:null;
    /* activity */
    const TF=trades.filter(t=>af==='all'||t.side===af),TL=more?TF:TF.slice(0,8);
    const exportCsv=()=>{const rows=[['Date','Side','Coin','Quantity','Price (USD)','Fee (USD)','Total (USD)','Realized P/L (USD)']].concat(trades.map(t=>[new Date(t.t).toISOString(),t.side,t.s,t.q,t.p,(t.fee||0).toFixed(6),(t.q*t.p).toFixed(6),t.pl!=null?t.pl.toFixed(6):'']));
      const u=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'})),a=document.createElement('a');a.href=u;a.download='moon-portfolio-trades.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)};
    const INS=[
      best&&['Best performer',best,sgn(best.gp),cc(best.gp),'Return on cost'],
      worst&&['Worst performer',worst,sgn(worst.gp),cc(worst.gp),'Return on cost'],
      big1&&['Largest position',big1,big1.al.toFixed(1)+'%','text-[color:var(--tx)]','Share of total value'],
      mover&&['Biggest 24h move',mover,sgn(mover.ch),cc(mover.ch),'Price change, 24h']].filter(Boolean);
    body=(<>
      {/* ---- summary ---- */}
      <div className={PNL+' rounded-[20px] p-5 relative overflow-hidden before:content-[\'\'] before:absolute before:-top-[120px] before:-right-20 before:w-[280px] before:h-[280px] before:rounded-full before:bg-[radial-gradient(circle,rgba(171,159,242,.22),transparent_70%)] before:pointer-events-none [&>*]:relative'}>
        <div className="flex justify-between items-start gap-3 flex-wrap">
          <div className="min-w-0">
            <div className={MU}>Total value</div>
            <div className="text-[32px] font-bold tracking-[-.6px] leading-[1.15] my-0.5">{mask?'••••••':<Tw v={eq} fmt={usd}/>}</div>
            <div className={MU}>≈ {M(inr(eq))}</div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className={PILL+' text-[12px] '+(pl>=0?UPC:DNC)}>{sgn(pp)} all time</span>
            <span className={'text-[12px] font-semibold '+cc(day)}>{M(sm(day))} ({sgn(dayPct)}) <span className="text-[color:var(--mu)] font-normal">24h</span></span>
          </div>
        </div>
        <ValueChart hist={hist} eq={eq} mask={mask}/>
        <div className="grid grid-cols-2 min-[700px]:grid-cols-4 gap-2 mt-5">{tiles.map(([l,v,s,col])=>(
          <div key={l} className={ST}><span className="text-[color:var(--mu)] text-[11px]">{l}</span><b className={STB+(col!=null&&!mask?' '+cc(col):'')}>{v}</b><span className="text-[10.5px] text-[color:var(--mu)] overflow-hidden text-ellipsis whitespace-nowrap">{s}</span></div>))}</div>
      </div>

      {/* ---- allocation + insights ---- */}
      <div className="grid min-[760px]:grid-cols-2 gap-3">
        <div className={CARD}>
          <div className={H2}>Allocation <span className={MU+' font-normal'}>{sv.length} slices</span></div>
          <div className="flex items-center gap-5 mt-4 max-[420px]:flex-col">
            <div className="relative w-[150px] h-[150px] flex-none">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r={R} fill="none" style={{stroke:'var(--bg)'}} strokeWidth="12"/>
                {sv.map((x,i)=>{const len=pc(x.v)/100*CF,el=<circle key={i} cx="50" cy="50" r={R} fill="none" style={{stroke:x.col,transition:'stroke-width .2s'}} strokeWidth={seg===i?15:12} strokeDasharray={`${Math.max(0,len-(sv.length>1?1.2:0))} ${CF}`} strokeDashoffset={-acc} onPointerEnter={()=>setSeg(i)} onPointerLeave={()=>setSeg(null)} className="cursor-pointer"/>;acc+=len;return el})}
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center pointer-events-none"><div>
                <div className="text-[11px] text-[color:var(--mu)]">{hs?hs.n:'Assets'}</div>
                <div className="text-[18px] font-bold">{hs?pc(hs.v).toFixed(1)+'%':H.length}</div>
              </div></div>
            </div>
            <div className="flex-1 min-w-0 w-full">{sv.map((x,i)=>(
              <div key={x.n} onPointerEnter={()=>setSeg(i)} onPointerLeave={()=>setSeg(null)} className={'flex items-center gap-2 py-1.5 px-1.5 rounded-lg text-[12px] transition-colors '+(seg===i?'bg-[color:var(--bg)]':'')}>
                <i className="flex-none w-2.5 h-2.5 rounded-full" style={{background:x.col}}/><b className="font-semibold">{x.n}</b>
                <span className="ml-auto text-[color:var(--mu)]">{M(usd(x.v))}</span><b className="w-[52px] text-right font-semibold">{pc(x.v).toFixed(1)}%</b>
              </div>))}</div>
          </div>
        </div>
        <div className={CARD}>
          <div className={H2}>Insights <span className={MU+' font-normal'}>Live</span></div>
          {INS.length?<div className="mt-2">{INS.map(([l,h,v,col,s])=>(
            <div key={l} className="flex items-center gap-3 py-2.5 border-t border-[color:var(--ln)] first:border-t-0 cursor-pointer rounded-lg hover:bg-[color:var(--bg)] px-1" onClick={()=>onOpen(h.c.s)}>
              <CoinIcon c={h.c} className={ICB+' w-8 h-8'}/>
              <div className="min-w-0 flex-1"><span className={HMU}>{l}</span><b className="text-[14px] font-semibold">{h.c.s}</b> <span className="text-[11px] text-[color:var(--mu)]">{h.c.n}</span></div>
              <div className="text-right"><b className={'text-[14px] font-semibold '+col}>{v}</b><span className={HMU}>{s}</span></div>
            </div>))}
            <div className="mt-2 text-[11.5px] text-[color:var(--mu)] bg-[color:var(--bg)] rounded-xl px-3 py-2.5">Cash is <b className="text-[color:var(--tx)] font-semibold">{pc(bal).toFixed(1)}%</b> of your portfolio{big1&&big1.al>=50?<> · <b className="text-[color:var(--tx)] font-semibold">{big1.c.s}</b> alone is {big1.al.toFixed(0)}% of total value</>:null}.</div>
          </div>
          :<div className={EMPTY}>Insights appear once you hold a coin.</div>}
        </div>
      </div>

      {/* ---- holdings ---- */}
      <div className={CARD}>
        <div className={H2}><span>Holdings <span className={MU+' font-normal ml-1'}>{H.length}</span></span>
          {H.length>1&&<div className="inline-flex bg-[color:var(--bg)] rounded-xl p-[3px] gap-0.5">{[['v','Value'],['g','P/L'],['ch','24h'],['az','A–Z']].map(([k,n])=><button key={k} onClick={()=>setSk(k)} className={SEG(sk===k)}>{n}</button>)}</div>}
        </div>
        {H.length?<div className="mt-2">{L.map(h=>{const s=h.c.s,open=exp===s;return (
          <div key={s} className="border-t border-[color:var(--ln)] first:border-t-0">
            <div className="grid grid-cols-[36px_minmax(0,1fr)_auto] gap-3 items-center px-1 pt-3 pb-2 cursor-pointer rounded-[10px] hover:bg-[color:var(--bg)]" onClick={()=>setExp(open?null:s)} aria-expanded={open}>
              <CoinIcon c={h.c} className={ICB+' w-9 h-9'}/>
              <div className="min-w-0"><div className="flex items-center gap-1.5"><b className={HB}>{s}</b><span className={'text-[10.5px] font-semibold px-1.5 py-px rounded-md '+(h.ch>=0?UPC:DNC)}>{sgn(h.ch)}</span></div><span className={HMU}>{M(fmtQ(h.q))} {s} · {usd(h.c.p)}</span></div>
              <div className="text-right"><b className={HB}>{M(usd(h.v))}</b><span className={'block text-[11px] '+cc(h.g)}>{M(sm(h.g))} ({sgn(h.gp)})</span></div>
            </div>
            <div className="flex items-center gap-2 px-1 pb-3"><div className="flex-1 h-1 rounded-full bg-[color:var(--bg)] overflow-hidden"><i className="block h-full rounded-full bg-[color:var(--ac)] transition-[width] duration-500" style={{width:Math.min(100,h.al).toFixed(1)+'%'}}/></div><span className="text-[10.5px] text-[color:var(--mu)] w-[42px] text-right">{h.al.toFixed(1)}%</span></div>
            {open&&<div className="mx-1 mb-3 p-3 rounded-xl bg-[color:var(--bg)] animate-[mmFade_.35s_ease_both]">
              <div className="grid grid-cols-2 min-[600px]:grid-cols-4 gap-x-3 gap-y-2.5">{[
                ['Current price',usd(h.c.p)],['24h change',sgn(h.ch),cc(h.ch)],['Avg buy price',usd(h.avg)],['Break-even price',usd(h.avg/(1-FEE))],
                ['Quantity',M(fmtQ(h.q)+' '+s)],['Cost basis',M(usd(h.cost))],['Market value',M(usd(h.v))],['24h value change',M(sm(h.d24)),cc(h.d24)]
              ].map(([l,v,col])=><div key={l} className="min-w-0"><span className="block text-[10.5px] text-[color:var(--mu)]">{l}</span><b className={'block text-[13px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis '+(col&&!mask?col:'')}>{v}</b></div>)}</div>
              <div className="flex gap-2 mt-3.5">
                <button className={SBTN('bg-[color:var(--up)]')} disabled={!ok(h.c)} onClick={()=>onTrade(s,'buy')}>Buy</button>
                <button className={SBTN('bg-[color:var(--dn)]')} disabled={!ok(h.c)} onClick={()=>onTrade(s,'sell')}>Sell</button>
                <button className="flex-1 rounded-xl py-2.5 text-[13px] font-semibold cursor-pointer bg-[color:var(--pn)] text-[color:var(--tx)] border border-[color:var(--ln)] transition active:scale-[.97]" onClick={()=>onOpen(s)}>Chart</button>
              </div>
            </div>}
          </div>)})}</div>
        :<div className={EMPTY}>No holdings yet<br/><button className={GHOST} onClick={onBack}>Explore tokens</button></div>}
      </div>

      {/* ---- activity ---- */}
      <div className={CARD}>
        <div className={H2}><span>Activity <span className={MU+' font-normal ml-1'}>{trades.length}</span></span>
          <div className="flex items-center gap-2">
            <div className="inline-flex bg-[color:var(--bg)] rounded-xl p-[3px] gap-0.5">{[['all','All'],['buy','Buys'],['sell','Sells']].map(([k,n])=><button key={k} onClick={()=>{setAf(k);setMore(false)}} className={SEG(af===k)}>{n}</button>)}</div>
            {trades.length>0&&<button className={BTN0+' bg-transparent text-[color:var(--mu)] border-[color:var(--ln)] !py-[7px]'} onClick={exportCsv}>Export CSV</button>}
          </div>
        </div>
        {TL.length?<div className="mt-2">{TL.map((t,i)=>{const co=COINS.find(x=>x.s===t.s),b=t.side!=='sell';return (
          <div key={t.t+'-'+i} className="grid grid-cols-[36px_minmax(0,1fr)_auto] gap-3 items-center px-1 py-3 border-t border-[color:var(--ln)] first:border-t-0 animate-[mmFade_.4s_ease_both]">
            <div className="relative"><CoinIcon c={co||{s:t.s}} className={ICB+' w-9 h-9'}/><span className={'absolute -right-1 -bottom-1 w-[18px] h-[18px] rounded-full grid place-items-center text-[10px] font-bold text-white border-2 border-[color:var(--pn)] '+(b?'bg-[color:var(--up)]':'bg-[color:var(--dn)]')}>{b?'↓':'↑'}</span></div>
            <div className="min-w-0"><b className={HB}>{b?'Bought':'Sold'} {t.s}</b><span className={HMU} title={dt(t.t)}>{ago(t.t)} · {dt(t.t)}</span></div>
            <div className="text-right"><b className={HB}>{M((b?'−':'+')+usd(b?t.q*t.p+(t.fee||0):t.q*t.p-(t.fee||0)))}</b>
              <span className={HMU}>{M(fmtQ(t.q))} @ {usd(t.p)}</span>
              {!b&&t.pl!=null&&<span className={'block text-[11px] font-semibold '+cc(t.pl)}>P/L {M(sm(t.pl))}</span>}</div>
          </div>)})}
          {TF.length>8&&<button className={GHOST+' w-full'} onClick={()=>setMore(v=>!v)}>{more?'Show less':'Show all '+TF.length}</button>}
        </div>
        :<div className={EMPTY}>{trades.length?'No '+(af==='buy'?'buys':'sells')+' yet':'No trades yet'}</div>}
      </div>

      <div className="flex justify-between items-center gap-3 flex-wrap mt-3 px-1 text-[11px] text-[color:var(--mu)]">
        <span>Paper trading with a virtual ${START.toLocaleString('en-US')} balance · prices from Binance · {(FEE*100)}% fee per trade</span>
        <button className="bg-transparent border-0 p-1 text-[color:var(--dn)] font-semibold text-[11px] cursor-pointer" onClick={()=>{if(window.confirm('Reset portfolio? This clears all holdings and trades and restores the $'+START.toLocaleString('en-US')+' balance.'))onReset()}}>Reset portfolio</button>
      </div>
    </>);
  }
  const RB="flex-none w-10 h-10 grid place-items-center rounded-xl border border-[color:var(--ln)] bg-[color:var(--pn)] text-[color:var(--mu)] cursor-pointer transition hover:border-[color:var(--ac)] hover:text-[color:var(--tx)]";
  return (
    <div className="max-w-[860px] mx-auto animate-[mmView_.45s_cubic-bezier(.2,.8,.2,1)_both]">
      <div className="flex items-center gap-3 mb-3"><button className={NAVB} onClick={onBack} aria-label="Back"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button><span className="font-semibold text-[16px]">Portfolio</span>
        {!lk.on&&<div className="ml-auto flex gap-2">
          <button className={RB} onClick={toggleMask} aria-label={mask?'Show balances':'Hide balances'} title={mask?'Show balances':'Hide balances'}>{mask?EYEX:EYE}</button>
          <button className={RB} onClick={onLock} aria-label="Lock portfolio" title="Lock portfolio">{LOCKI}</button>
        </div>}
      </div>
      {body}
    </div>
  );
}

/* ---------- coin page: hero + TradingView / canvas chart + buy bar ---------- */
const IND=[['Overlays',[['vol','Volume','Bars under the chart'],['sma','SMA 20','Simple moving average'],['ema','EMA 50','Exponential moving average'],['bb','Bollinger Bands','20 period, 2 deviations']]],['Oscillators',[['rsi','RSI 14','Momentum, 30 / 70 levels'],['macd','MACD 12 26 9','Trend and momentum']]]];
const TOOLS=[['cross','Cursor','Pan and inspect'],['t','Trend line','Two points'],['ray','Ray','Extends to the right'],['h','Horizontal line','Support and resistance'],['v','Vertical line','Mark a time'],['r','Rectangle','Highlight a zone'],['fib','Fib retracement','0 to 1 with key levels'],['m','Measure','Price change, % and bars'],['long','Long position','Entry, target, stop and R/R'],['short','Short position','Entry, target, stop and R/R']];
const isOn=k=>k==='rsi'||k==='macd'?S.pane===k:!!S[k];
const snap=()=>({tf:S.tf,type:S.type,vol:S.vol,sma:S.sma,ema:S.ema,bb:S.bb,pane:S.pane,log:S.log,tool:S.tool});

function Hero({c}){
  const bn=c.bn,live=ok(c);
  const [col,setCol]=useState('');const prev=useRef(null),tm=useRef(0);
  useEffect(()=>{
    if(live){if(prev.current!=null&&prev.current!==c.p){setCol(c.p>prev.current?'text-[color:var(--up)]':'text-[color:var(--dn)]');clearTimeout(tm.current);tm.current=setTimeout(()=>setCol(''),800)}prev.current=c.p}
  });
  useEffect(()=>()=>clearTimeout(tm.current),[]);
  const price=useTween(live?c.p:NaN,usd),inrT=useTween(live?c.p:NaN,v=>'≈ '+inr(v));
  const chT=useTween(live&&c.ch24!=null?c.ch24:NaN,v=>(v>=0?'▲ +':'▼ ')+v.toFixed(2)+'%');
  const showR=bn&&live&&!c.pre;
  const lo=showR?Math.min(bn.l,c.p):0,hi=showR?Math.max(bn.h,c.p):0,f=hi>lo?(c.p-lo)/(hi-lo)*100:50;
  const K=showR?[['24h high',bn.h,usd],['24h low',bn.l,usd],['24h open',bn.o,usd],['Avg price (24h)',bn.w,usd],['24h volume',bn.q,big],['Volume',bn.v,v=>qn(v)+' '+c.s],['24h change',c.ch24||0,v=>(v>=0?'+':'')+v.toFixed(2)+'%'],['Trades (24h)',bn.n,qn]]:[];
  const loT=useTween(showR?lo:NaN,usd),hiT=useTween(showR?hi:NaN,usd);
  return (
    <div className={PNL+' rounded-[20px] p-5 mb-3'}>
      <div className="flex justify-between items-center gap-3"><div className="flex items-center gap-2.5"><CoinIcon c={c} className={ICB+' w-11 h-11'}/><div><div className="text-[18px] font-bold">{c.n}</div><div className="text-[color:var(--mu)] text-[12px]">{c.s}</div></div></div></div>
      <div className="flex items-end justify-between flex-wrap gap-x-4 gap-y-2 mt-[18px] mb-1">
        <div className="text-[34px] font-bold tracking-[-.8px] leading-[1.1]"><span className={'text-[28px] font-bold tracking-[-.5px] leading-[1.2] my-0.5 transition-colors duration-[800ms] '+col}>{live?price:'—'}</span><div className="text-[color:var(--mu)] text-[13px] font-normal tracking-normal mt-1">{live?inrT:'Loading…'}</div></div>
        <div>{live&&c.ch24!=null&&<span className={PILL+' text-[13px] '+(c.ch24>=0?UPC:DNC)}>{chT} · 24h</span>}</div>
      </div>
      {showR&&<div className="mt-4">
        <div className="flex justify-between text-[11px] text-[color:var(--mu)] mb-1.5"><span>24h low <b className="text-[color:var(--tx)] font-semibold">{loT}</b></span><span>24h high <b className="text-[color:var(--tx)] font-semibold">{hiT}</b></span></div>
        <div className="relative h-1.5 rounded-full bg-[linear-gradient(90deg,rgba(229,72,77,.25),var(--ln),rgba(46,192,139,.3))]"><span className="absolute top-1/2 w-3.5 h-3.5 rounded-full bg-[color:var(--pn)] border-[3px] border-[color:var(--ac)] -translate-x-1/2 -translate-y-1/2 shadow-[0_2px_6px_rgba(171,159,242,.35)] transition-[left] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{left:f.toFixed(1)+'%'}}/></div>
      </div>}
      {showR&&<div className="grid grid-cols-2 min-[700px]:grid-cols-4 gap-2 mt-4">{K.map(([l,v,fm])=>(
        <div key={l} className="bg-[color:var(--bg)] rounded-xl px-3 py-2.5 min-w-0 animate-[mmFade_.5s_ease_both]"><span className="block text-[11px] text-[color:var(--mu)]">{l}</span><Tw v={v} fmt={fm} className="block text-[14px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis transition-colors duration-[400ms]"/></div>))}</div>}
    </div>
  );
}

function ChartView({idx,theme,onBack,onBuy}){
  const c=COINS[idx];
  const [tvMode,setTvMode]=useState(()=>TVFB||!tvOk(c)?'fb':'pending');
  const [ui,setUi]=useState(snap),[legend,setLegend]=useState(null),[dop,setDop]=useState(false);
  const [lockOn,setLockOn]=useState(false),[fs,setFs]=useState(false),[pSheet,setPSheet]=useState(null);
  const tvBoxRef=useRef(null),cvRef=useRef(null),cxRef=useRef(null),legKey=useRef(''),preLock=useRef(false);

  /* TradingView widget: clean container first, then load script + create widget */
  useEffect(()=>{
    const box=tvBoxRef.current,cc=COINS[idx];
    if(!tvOk(cc)){TVFB=1;setTvMode('fb');return}
    if(TVFB){setTvMode('fb');return}
    if(!box)return;
    box.innerHTML='';
    setTvMode('pending');
    let dead=false;
    const sym='BINANCE:'+cc.s+'USDT',th=theme,dk=th==='dark';
    const tm=setTimeout(()=>{
      loadTv().then(()=>{
        if(dead||!tvBoxRef.current)return;
        box.innerHTML='';
        const d=document.createElement('div');d.id='tvw'+Date.now();d.style.height='100%';box.appendChild(d);
        new window.TradingView.widget({container_id:d.id,autosize:true,symbol:sym,interval:'15',timezone:'Asia/Kolkata',theme:th,style:'1',locale:'en',enable_publishing:false,hide_side_toolbar:false,allow_symbol_change:false,save_image:true,withdateranges:true,details:false,hotlist:false,calendar:false,studies:[],hide_legend:true,disabled_features:['header_symbol_search','symbol_search_hints','header_compare'],
          backgroundColor:dk?'#211B3D':'#FFFFFF',gridColor:dk?'#3A3260':'#E2DFFE',toolbar_bg:dk?'#211B3D':'#FFFFFF'});
        setTvMode('on');
      }).catch(()=>{if(dead)return;TVFB=1;setTvMode('fb')});
    },120);
    return()=>{dead=true;clearTimeout(tm);box.innerHTML=''};
  },[idx,theme]);

  /* canvas engine only runs when TradingView is not used (fallback) */
  useEffect(()=>{
    if(tvMode!=='fb'){CAN=0;return}
    const a=cvRef.current,b=cxRef.current;if(!a||!b)return;
    cv=a;ctx=a.getContext('2d');cx=b;ox=b.getContext('2d');CAN=1;
    refreshColors(a.closest('[data-theme]'));
    UI.onSel=v=>setDop(v);
    UI.onLegend=o=>{const k=JSON.stringify(o);if(k!==legKey.current){legKey.current=k;setLegend(o)}};
    UI.sync=()=>setUi(snap());
    const unbind=bindPointer(),ro=new ResizeObserver(size);ro.observe(a.parentElement);
    size();
    return()=>{unbind();ro.disconnect();CAN=0;cv=null;ctx=null;cx=null;ox=null;UI.onSel=UI.onLegend=UI.sync=()=>{}};
  },[tvMode]);
  useEffect(()=>{if(tvMode==='fb'){const cc=COINS[idx];ensure(cc);loadHist(cc);need(1)}},[tvMode,idx]);
  useEffect(()=>{if(cvRef.current){refreshColors(cvRef.current.closest('[data-theme]'));need(1)}},[theme]);
  useEffect(()=>{const t=setTimeout(()=>window.dispatchEvent(new Event('resize')),200);return()=>clearTimeout(t)},[]);
  useEffect(()=>{const t=setTimeout(()=>window.dispatchEvent(new Event('resize')),200);return()=>clearTimeout(t)},[fs]);

  /* scroll lock + Escape exits fullscreen */
  useEffect(()=>{
    const h=document.documentElement,b=document.body;
    if(lockOn){h.style.overflow='hidden';h.style.overscrollBehavior='none';b.style.overflow='hidden'}
    else{h.style.overflow='';h.style.overscrollBehavior='';b.style.overflow=''}
    return()=>{h.style.overflow='';h.style.overscrollBehavior='';b.style.overflow=''};
  },[lockOn]);
  const exitFs=()=>{setFs(false);if(!preLock.current)setLockOn(false)};
  useEffect(()=>{const k=e=>{if(e.key==='Escape'&&fs)exitFs()};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)});
  const toggleFull=()=>{if(fs)return exitFs();preLock.current=lockOn;setLockOn(true);setFs(true)};

  const showTv=tvMode!=='fb';
  const setTf=tf=>{S.tf=tf;S.off=0;setUi(snap());need(1)};
  const dDel=()=>{const L=COINS[cur].dr,i=L.indexOf(S.sel);if(i>=0)L.splice(i,1);S.sel=null;need(1)};
  const dDup=()=>{if(!S.sel)return;const d={...S.sel};d.t1=V.tAt(V.fOf(d.t1)+3);if(d.t2!=null)d.t2=V.tAt(V.fOf(d.t2)+3);COINS[cur].dr.push(d);S.sel=d;need(1)};
  const nInd=['vol','sma','ema','bb'].filter(k=>ui[k]).length+(ui.pane!=='none'?1:0);
  const toolName=(TOOLS.find(x=>x[0]===ui.tool)||TOOLS[0])[1];
  const bcls=on=>BTN0+(on?' bg-[color:var(--ln)] text-[color:var(--tx)] font-semibold border-[color:var(--ln)]':' bg-transparent text-[color:var(--mu)] border-[color:var(--ln)]');
  const pick=k=>{
    if(pSheet==='ind'){if(k==='rsi'||k==='macd')S.pane=S.pane===k?'none':k;else S[k]=!S[k];setUi(snap());need(1)}
    else{S.tool=k;setUi(snap());setPSheet(null)}
  };
  const LG=legend;
  return (
    <div className="max-w-[980px] mx-auto animate-[mmView_.45s_cubic-bezier(.2,.8,.2,1)_both]">
      <div className="flex items-center gap-3 mb-3"><button className={NAVB} onClick={onBack} aria-label="Back"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button><span className="font-semibold text-[16px]">Markets</span></div>
      <Hero key={c.s} c={c}/>
      <div className={PNL+' rounded-[20px] p-4 '+(showTv?'overscroll-contain ':'')+(fs?'fixed inset-0 z-[300] m-0 !rounded-none border-0 flex flex-col bg-[color:var(--pn)] !pt-[max(10px,env(safe-area-inset-top))] !px-2.5 !pb-[max(10px,env(safe-area-inset-bottom))]':'')}>
        {showTv&&<div className="flex justify-between items-center px-0.5 pb-2.5 gap-2"><span className="text-[13px] font-semibold">Chart</span><div className="flex gap-2">
          <button className={BTN0+' '+(lockOn?'bg-[color:var(--ac)] text-white border-[color:var(--ac)]':'bg-transparent text-[color:var(--mu)] border-[color:var(--ln)]')} disabled={fs} onClick={()=>setLockOn(v=>!v)}>{lockOn?'Unlock scroll':'Lock scroll'}</button>
          <button className={BTN0+' bg-transparent text-[color:var(--mu)] border-[color:var(--ln)]'} onClick={toggleFull}>{fs?'Exit full screen':'Full screen'}</button></div></div>}
        {/* TradingView outer container: fixed height so the chart never collapses */}
        {showTv&&<div ref={tvBoxRef} className={'w-full rounded-xl overflow-hidden bg-[color:var(--pn)] [&_iframe]:touch-auto '+(fs?'flex-1 min-h-[300px]':'h-[420px] md:h-[500px]')}/>}
        {!showTv&&<>
          <div className="mb-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><div className="inline-flex bg-[color:var(--bg)] rounded-xl p-[3px] gap-0.5">
            {['15m','1h','4h','1D','1W','1M'].map(tf=><button key={tf} onClick={()=>setTf(tf)} className={'flex-none border-0 rounded-[9px] px-[13px] py-[7px] text-[12px] leading-[1.2] cursor-pointer transition active:scale-[.97] '+(ui.tf===tf?'bg-[color:var(--pn)] text-[color:var(--tx)] font-semibold shadow-[0_1px_6px_rgba(171,159,242,.3)]':'bg-transparent text-[color:var(--mu)]')}>{tf}</button>)}</div></div>
          <div className="flex gap-1.5 overflow-x-auto pt-1 pb-2 items-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <select className={BTN0+' text-[color:var(--mu)] bg-[color:var(--pn)] border-[color:var(--ln)]'} value={ui.type} onChange={e=>{S.type=e.target.value;setUi(snap());need(1)}}><option value="candle">Candles</option><option value="bars">OHLC</option><option value="line">Line</option><option value="area">Area</option></select>
            <span className="w-px h-5 bg-[color:var(--ln)] flex-none"/>
            <button className={bcls(nInd>0)} onClick={()=>setPSheet('ind')}>{'Indicators'+(nInd?' · '+nInd:'')}</button>
            <button className={bcls(ui.tool!=='cross')} onClick={()=>setPSheet('drw')}>{ui.tool==='cross'?'Drawing':toolName}</button>
            <span className="w-px h-5 bg-[color:var(--ln)] flex-none"/>
            <button className={bcls(false)} onClick={()=>{COINS[cur].dr.pop();S.sel=null;need(1)}}>Undo</button>
            <button className={bcls(false)} onClick={()=>{COINS[cur].dr.length=0;S.sel=null;need(1)}}>Clear</button>
            <span className="w-px h-5 bg-[color:var(--ln)] flex-none"/>
            <button className={bcls(ui.log)} onClick={()=>{S.log=!S.log;setUi(snap());need(1)}}>Log</button>
            <button className={bcls(false)} onClick={()=>{resetView();need(1)}}>Auto</button>
          </div>
          <div className="relative h-[min(60vh,520px)] min-h-[300px] rounded-[14px] overflow-hidden border border-[color:var(--ln)] bg-[color:var(--pn)] [contain:layout_paint]">
            <canvas ref={cvRef} className="absolute inset-0 w-full h-full touch-none cursor-crosshair pointer-events-none"/>
            <canvas ref={cxRef} className="absolute inset-0 w-full h-full touch-none cursor-crosshair"/>
            {LG&&<div className="absolute left-2 top-1.5 text-[11px] leading-[1.6] text-[color:var(--mu)] pointer-events-none"><b className="text-[color:var(--tx)]">{LG.t}</b> &nbsp;O {LG.o} H {LG.h} L {LG.l} C {LG.c} <span className={LG.pc>=0?'text-[color:var(--up)]':'text-[color:var(--dn)]'}>{LG.pc>=0?'+':''}{LG.pc.toFixed(2)}%</span> V {LG.v}
              {LG.sma!=null&&<><br/><span style={{color:LG.ac}}>SMA 20 {LG.sma}</span> </>}{LG.ema!=null&&<span style={{color:LG.o1}}>EMA 50 {LG.ema}</span>}</div>}
            {dop&&<div className="absolute left-1/2 -translate-x-1/2 bottom-[30px] flex gap-1.5 z-[3]"><button className={BTN0+' bg-[color:var(--pn)] text-[color:var(--mu)] border-[color:var(--ln)]'} onClick={dDup}>Duplicate</button><button className={BTN0+' bg-[color:var(--pn)] text-[color:var(--dn)] border-[color:var(--ln)]'} onClick={dDel}>Delete</button></div>}
          </div></>}
      </div>
      <div className="sticky bottom-3 z-[5] flex items-center justify-between gap-3 mt-3 pt-3 pr-3 pb-3 pl-[18px] rounded-[18px] bg-[color:color-mix(in_srgb,var(--pn)_88%,transparent)] backdrop-blur-[12px] border border-[color:var(--ln)] shadow-[0_8px_30px_rgba(171,159,242,.22)] animate-[mmUp_.6s_.25s_cubic-bezier(.2,.8,.2,1)_both]">
        <div className="flex flex-col min-w-0"><span className="text-[color:var(--mu)] text-[12px]">{c.s} price</span><Tw v={ok(c)?c.p:NaN} fmt={usd} className="text-[17px] font-bold whitespace-nowrap"/></div>
        <button className={BTN+' bg-[color:var(--up)] min-w-[150px] !px-[22px] !py-[13px]'} disabled={!ok(c)} onClick={onBuy}>Buy {c.s}</button>
      </div>
      {pSheet&&<div className="fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(10,8,25,.5)]" onClick={e=>{if(e.target===e.currentTarget)setPSheet(null)}}>
        <div className="bg-[color:var(--pn)] w-full max-w-[480px] rounded-t-[18px] pt-[18px] px-[18px] pb-[calc(18px+env(safe-area-inset-bottom))] border border-[color:var(--ln)] max-h-[85vh] overflow-auto">
          <div><div className="font-bold text-[16px]">{pSheet==='ind'?'Indicators':'Drawing tools'}</div>
            {(pSheet==='ind'?IND:[['',TOOLS]]).map(([g,A],gi)=><div key={gi}>
              {g?<div className="flex justify-between items-baseline text-[15px] font-semibold mt-3 mb-3 text-[color:var(--mu)]">{g}</div>:null}
              {A.map(([k,n,d])=>{const on=pSheet==='ind'?isOn(k):ui.tool===k;
                return <div key={k} onClick={()=>pick(k)} className={'flex justify-between items-center gap-3 px-1 py-3 border-t border-[color:var(--ln)] cursor-pointer text-[14px] '+(on?'text-[color:var(--ac)]':'')}>
                  <span>{n}<span className="block text-[color:var(--mu)] text-[11px]">{d}</span></span>
                  {pSheet==='ind'?<span className={'relative flex-none w-[38px] h-[22px] rounded-xl '+(on?'bg-[color:var(--ac)]':'bg-[color:var(--ln)]')}><i className={'absolute top-[3px] w-4 h-4 rounded-full transition-[left] duration-150 '+(on?'left-[19px] bg-white':'left-[3px] bg-[color:var(--mu)]')}/></span>:<span className="text-[color:var(--ac)] font-bold">{on?'✓':''}</span>}
                </div>})}
            </div>)}
          </div>
          <button className={BTN+' bg-transparent text-[color:var(--mu)] border border-[color:var(--ln)] w-full mt-2'} onClick={()=>setPSheet(null)}>Close</button>
        </div></div>}
    </div>
  );
}

/* ===================== Page ===================== */
const CSS=`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
.mm{--bg:#F5F2FF;--pn:#FFFFFF;--tx:#3C315B;--mu:#7A7193;--ln:#E2DFFE;--ac:#AB9FF2;--up:#2EC08B;--dn:#E5484D;--o1:#F5A623;--o2:#5BA8F5;--on:#2A2150;color-scheme:light}
.mm[data-theme=dark]{--bg:#15112A;--pn:#211B3D;--tx:#F5F2FF;--mu:#A39CC0;--ln:#3A3260;color-scheme:dark}
.mm [hidden]{display:none!important}
@keyframes dotP{0%{box-shadow:0 0 0 0 rgba(46,192,139,.55)}70%{box-shadow:0 0 0 7px rgba(46,192,139,0)}100%{box-shadow:0 0 0 0 rgba(46,192,139,0)}}
@keyframes mmFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes mmView{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes mmUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes mmSpin{from{opacity:0;transform:rotate(-90deg) scale(.5)}to{opacity:1;transform:none}}
@keyframes mvIn{from{opacity:0;transform:translateY(60%)}to{opacity:1;transform:none}}
@keyframes mvOut{to{opacity:0;transform:translateY(-60%)}}
@keyframes bnU{0%{background:rgba(46,192,139,.16)}100%{background:transparent}}
@keyframes bnD{0%{background:rgba(229,72,77,.16)}100%{background:transparent}}
@keyframes blob{to{transform:translate(-60px,40px) scale(1.15)}}
@keyframes ftI{from{opacity:0;transform:translateY(8px) scale(.85)}to{opacity:1;transform:none}}
@keyframes ftT{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
@keyframes okD{to{stroke-dashoffset:0}}
@keyframes okF{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes okP{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.6);opacity:0}}
@keyframes okBar{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.mm *{transition:none!important;animation:none!important}.mm .ok-c,.mm .ok-k{stroke-dashoffset:0!important}}`;

export default function Page(){
  const [theme,setTheme]=useState('light');
  const [view,setView]=useState('list');
  const [curIdx,setCurIdx]=useState(0);
  const [,force]=useReducer(x=>x+1,0);
  const [st,setSt]=useState({t:'Connecting…',on:false});
  const [lvu,setLvu]=useState('');
  const [bal,setBal]=useState(START);
  const [pos,setPos]=useState({});
  const [trades,setTrades]=useState([]);
  const [stats,setStats]=useState({fees:0,real:0,n:0,buys:0,sells:0});
  const [hist,setHist]=useState([]);
  const [sheet,setSheet]=useState(false),[side,setSide]=useState('buy'),[qty,setQty]=useState(0),[qStr,setQStr]=useState('');
  const [okInfo,setOkInfo]=useState(null),[okOn,setOkOn]=useState(false),[okKey,setOkKey]=useState(0);
  const [lk,setLk]=useState({on:true,mode:'bio',msg:'',tmp:'',inf:''}),[pinVal,setPinVal]=useState('');
  const [scrolled,setScrolled]=useState(false),[flash,setFlash]=useState({});
  const [ft,setFt]=useState({k:0,out:false}),[indPos,setIndPos]=useState({w:0,x:0});
  const wrapRef=useRef(null),tabsRef=useRef(null),pinRef=useRef(null),okDoneRef=useRef(null);
  const E=useRef(null),viewRef=useRef(view),lkRef=useRef(lk),busyRef=useRef(false),portRef=useRef({bal:START,pos:{}}),loadedRef=useRef(false);
  const pausedG=useRef(0),pausedL=useRef(0);
  if(!E.current){E.current={};BNS.forEach(x=>{E.current[x]={price:0,pct:null,qv:0,last:null,d:0,co:COINS.find(k=>k.s===x)}})}
  viewRef.current=view;lkRef.current=lk;portRef.current={bal,pos};

  /* ---------- theme ---------- */
  useEffect(()=>{setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')},[]);
  useEffect(()=>{if(wrapRef.current){refreshColors(wrapRef.current);need(1)}},[theme]);

  /* ---------- portfolio: load / save (this browser only) + value history ---------- */
  useEffect(()=>{
    try{const d=JSON.parse(lsG('mm_port')||'null');
      if(d&&typeof d.bal==='number'){BAL=d.bal;setBal(d.bal);setPos(d.pos||{});setTrades(d.trades||[]);setHist(d.hist||[]);
        setStats({fees:0,real:0,n:(d.trades||[]).length,buys:0,sells:0,...(d.stats||{})})}}catch(e){}
    loadedRef.current=true;
  },[]);
  useEffect(()=>{if(loadedRef.current)lsS('mm_port',JSON.stringify({bal,pos,trades,stats,hist}))},[bal,pos,trades,stats,hist]);
  const rec=v=>setHist(h=>{const t=Date.now(),n=h.concat([{t,v}]);return n.length>2000?n.slice(-2000):n});
  useEffect(()=>{
    const iv=setInterval(()=>{const P=portRef.current;if(!Object.keys(P.pos).length&&P.bal===START)return;if(!COINS.some(c=>c.live))return;rec(eqOf(P.bal,P.pos))},30000);
    return()=>clearInterval(iv);
  },[]);

  /* ---------- 1s tick: extend candles, refresh numbers ---------- */
  useEffect(()=>{
    const iv=setInterval(()=>{tickData();if(document.hidden)return;force();if(viewRef.current==='chart'&&(S.off===0||!V.B))need(1)},1000);
    return()=>clearInterval(iv);
  },[]);

  /* ---------- Binance live data (REST + WebSocket) ---------- */
  useEffect(()=>{
    let dead=false,ws=null,hi=0,retry=0,tm=0,rest=0;
    const e=E.current,PAIR=BNS.map(x=>x+'USDT');
    const stt=(t,on)=>{if(dead)return;setSt({t,on:!!on});if(on)setLvu(new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}))};
    const set=(x,price,pct,qv,ex)=>{const r=e[x];if(!r||!isFinite(price))return;
      r.price=price;if(isFinite(qv))r.qv=qv;if(isFinite(pct))r.pct=pct;
      const co=r.co;if(co){if(ex)co.bn=ex;co.p=price;co.live=1;if(isFinite(pct))co.ch24=pct}r.d=1};
    async function loadRest(){
      for(const h of BNREST){try{const r=await fetch(h+'/api/v3/ticker/24hr?symbols='+encodeURIComponent(JSON.stringify(PAIR)));
        if(r.ok){(await r.json()).forEach(t=>set(t.symbol.replace('USDT',''),+t.lastPrice,+t.priceChangePercent,+t.quoteVolume,{h:+t.highPrice,l:+t.lowPrice,o:+t.openPrice,w:+t.weightedAvgPrice,v:+t.volume,q:+t.quoteVolume,n:+t.count}));return true}}catch(_){}}
      let any=false;
      for(const h of BNREST){const res=await Promise.allSettled(PAIR.map(p=>fetch(h+'/api/v3/ticker/24hr?symbol='+p).then(r=>r.ok?r.json():null)));
        res.forEach(o=>{const t=o.value;if(t&&t.symbol){set(t.symbol.replace('USDT',''),+t.lastPrice,+t.priceChangePercent,+t.quoteVolume,{h:+t.highPrice,l:+t.lowPrice,o:+t.openPrice,w:+t.weightedAvgPrice,v:+t.volume,q:+t.quoteVolume,n:+t.count});any=true}});if(any)return true}
      return false}
    function later(){clearTimeout(tm);hi++;tm=setTimeout(conn,Math.min(15000,1000*2**retry++))}
    function conn(){
      if(dead)return;
      const url=BNWS[hi%BNWS.length]+'/stream?streams='+PAIR.map(p=>p.toLowerCase()+'@ticker').join('/');
      try{ws=new WebSocket(url)}catch(_){return later()}
      ws.onopen=()=>{retry=0;stt('Live',1)};
      ws.onmessage=m=>{try{const d=JSON.parse(m.data).data;if(d&&d.s)set(d.s.replace('USDT',''),+d.c,+d.P,+d.q,{h:+d.h,l:+d.l,o:+d.o,w:+d.w,v:+d.v,q:+d.q,n:+d.n})}catch(_){}};
      ws.onerror=()=>{try{ws.close()}catch(_){}};
      ws.onclose=()=>{if(dead)return;stt('Reconnecting…',0);later()};
    }
    loadRest().then(ok=>{if(!dead&&!ok&&!(ws&&ws.readyState===1))stt('Offline',0)});
    conn();
    rest=setInterval(()=>{if(!ws||ws.readyState!==1)loadRest()},5000);
    const onl=()=>{clearTimeout(tm);retry=0;conn()};
    window.addEventListener('online',onl);
    return()=>{dead=true;clearTimeout(tm);clearInterval(rest);window.removeEventListener('online',onl);if(ws){ws.onclose=null;ws.onerror=null;try{ws.close()}catch(_){}}};
  },[]);

  /* ---------- paint buffered Binance rows every 700 ms (with price flash) ---------- */
  useEffect(()=>{
    const iv=setInterval(()=>{
      const e=E.current,fl={};let ch=false;
      for(const x of BNS){const r=e[x];if(!r.d)continue;r.d=0;ch=true;if(r.last!=null&&r.price!==r.last)fl[x]=r.price>r.last?1:-1;r.last=r.price}
      if(!ch)return;
      if(Object.keys(fl).length)setFlash(p=>{const n={...p};for(const x in fl)n[x]={d:fl[x],n:(p[x]?p[x].n:0)+1};return n});
      force();
    },700);
    return()=>clearInterval(iv);
  },[]);

  /* ---------- header scroll shadow, tab indicator ---------- */
  useEffect(()=>{const f=()=>setScrolled(window.scrollY>6);window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
  useEffect(()=>{
    const place=()=>{const el=tabsRef.current&&tabsRef.current.querySelector('[data-on="1"]');if(el&&el.offsetWidth)setIndPos({w:el.offsetWidth,x:el.offsetLeft})};
    place();window.addEventListener('resize',place);
    (document.fonts&&document.fonts.ready||Promise.resolve()).then(place);
    const t=setTimeout(place,300);
    return()=>{window.removeEventListener('resize',place);clearTimeout(t)};
  },[view]);

  /* ---------- footer: rotating coin ---------- */
  useEffect(()=>{
    let t2=0;
    const iv=setInterval(()=>{setFt(f=>({...f,out:true}));t2=setTimeout(()=>setFt(f=>({k:f.k+1,out:false})),280)},3200);
    return()=>{clearInterval(iv);clearTimeout(t2)};
  },[]);

  /* ---------- views + browser history ---------- */
  const selectCoin=i=>{cur=i;resetView();S.draft=null;S.sel=null;setCurIdx(i)};
  const openChart=i=>{if(i<0)return;selectCoin(i);setView('chart');try{window.history.pushState({v:'chart',c:i},'')}catch(e){}};
  const openBySym=x=>openChart(COINS.findIndex(k=>k.s===x));
  const setLock=o=>{setPinVal('');setLk(p=>{const n={...p,...o};if(!('inf' in o)&&o.mode)n.inf='';return n})};
  async function unlockBio(){
    if(busyRef.current)return;busyRef.current=true;setLock({msg:''});
    try{await bio();busyRef.current=false;setLock({on:false,msg:''})}
    catch(e){busyRef.current=false;if(e&&e.nb)setLock({mode:lsG('mm_pin')?'pin':'set',msg:'',inf:'Fingerprint / Face ID is not available here, so use a PIN.'});else setLock({msg:'Not verified. Try again or use your PIN.'})}
  }
  async function pinSubmit(v){
    const L=lkRef.current;
    if(!/^\d{4}$/.test(v)){setLock({msg:'Enter 4 digits'});return}
    if(L.mode==='set'){setLock({mode:'confirm',tmp:v,msg:''});return}
    if(L.mode==='confirm'){if(v!==L.tmp){setLock({mode:'set',tmp:'',msg:'PINs did not match. Try again.'});return}lsS('mm_pin',await hashPin(v));setLock({on:false,mode:'pin',tmp:'',msg:''});return}
    if(await hashPin(v)===lsG('mm_pin'))setLock({on:false,msg:''});else setLock({msg:'Wrong PIN'});
  }
  const openPort=()=>{setView('port');try{window.history.pushState({v:'port'},'')}catch(e){}if(lk.on&&lk.mode==='bio')unlockBio()};
  const tradeFrom=(x,s)=>{const i=COINS.findIndex(k=>k.s===x);if(i<0)return;selectCoin(i);openSheet(s)};
  const lockNow=()=>setLock({on:true,mode:lsG('mm_pin')&&!lsG('mm_cred')?'pin':'bio',msg:''});
  const resetPort=()=>{BAL=START;setBal(START);setPos({});setTrades([]);setHist([]);setStats({fees:0,real:0,n:0,buys:0,sells:0})};
  const goBack=()=>{if(window.history.state&&window.history.state.v)window.history.back();else setView('list')};
  useEffect(()=>{
    const pop=e=>{const s=e.state;if(s&&s.v==='chart'){selectCoin(s.c);setView('chart')}else if(s&&s.v==='port')setView('port');else setView('list')};
    window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop);
  },[]);
  useEffect(()=>{window.scrollTo(0,0);if(view!=='chart')setSheet(false)},[view]);
  useEffect(()=>{if(view==='port'&&lk.on&&lk.mode!=='bio'){const t=setTimeout(()=>{if(pinRef.current)pinRef.current.focus()},50);return()=>clearTimeout(t)}},[view,lk.on,lk.mode]);

  /* re-lock the portfolio after the tab was hidden for 60 s */
  useEffect(()=>{
    let hid=0;
    const f=()=>{if(document.hidden)hid=Date.now();else if(!lkRef.current.on&&Date.now()-hid>60000)setLock({on:true,mode:lsG('mm_pin')&&!lsG('mm_cred')?'pin':'bio',msg:''})};
    document.addEventListener('visibilitychange',f);return()=>document.removeEventListener('visibilitychange',f);
  },[]);

  /* ---------- order sheet + success modal ---------- */
  const hideOk=()=>setOkOn(false);
  useEffect(()=>{
    if(!okOn)return;
    const a=setTimeout(hideOk,5000),b=setTimeout(()=>{if(okDoneRef.current)okDoneRef.current.focus({preventScroll:true})},400);
    return()=>{clearTimeout(a);clearTimeout(b)};
  },[okOn,okKey]);
  useEffect(()=>{
    const k=e=>{if(e.key!=='Escape')return;setSheet(false);S.tool='cross';UI.sync();need(1);setOkOn(false)};
    window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k);
  },[]);
  const setQ=v=>{const q=Math.max(0,v);setQty(q);setQStr(q?String(+q.toFixed(8)):'')};
  const openSheet=s=>{setSide(s);setQty(0);setQStr('');setSheet(true)};
  const confirmTrade=()=>{
    const c=COINS[curIdx],p=c.p,gross=qty*p,fee=gross*FEE,P2={...(pos[c.s]||{q:0,cost:0})};let nb=bal;
    let pl=null;
    if(side==='buy'){const t=gross+fee;nb-=t;P2.q+=qty;P2.cost+=t}
    else{const basis=P2.cost*(qty/P2.q),proc=gross-fee;pl=proc-basis;nb+=proc;P2.cost-=basis;P2.q-=qty}
    const np={...pos};if(P2.q<1e-9)delete np[c.s];else np[c.s]=P2;
    BAL=nb;setBal(nb);setPos(np);setTrades(t=>[{side,s:c.s,q:qty,p,fee,pl,t:Date.now()},...t].slice(0,500));
    setStats(o=>({fees:o.fees+fee,real:o.real+(pl||0),n:o.n+1,buys:o.buys+(side==='buy'?1:0),sells:o.sells+(side==='sell'?1:0)}));
    rec(eqOf(nb,np));
    setSheet(false);setOkInfo({side,n:c.n,s:c.s,q:qty,p,fee,pl,tot:side==='buy'?gross+fee:gross-fee});setOkKey(k=>k+1);setOkOn(true);
  };

  /* ---------- render ---------- */
  const dark=theme==='dark',c=COINS[curIdx];
  const SUN=<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>;
  const MOONI=<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>;
  const mvOn=COINS.some(x=>x.live&&!x.pre&&ch24(x)!=null);
  const pool=BNS.map(x=>COINS.find(k=>k.s===x)).filter(Boolean),fc=pool.length?pool[ft.k%pool.length]:COINS[1];
  const gross=qty*c.p,fee=gross*FEE,hold=(pos[c.s]||{q:0}).q,tot=side==='buy'?gross+fee:gross-fee;
  let err='';
  if(qty>0){if(side==='buy'){if(c.min&&gross<c.min)err='Minimum buy is $'+c.min;else if(gross+fee>bal)err='Insufficient balance'}else if(qty>hold)err='You hold only '+fmtQ(hold)+' '+c.s}
  const tab=on=>'relative z-[1] border-0 bg-transparent px-[18px] py-[7px] rounded-[10px] text-[13px] font-medium cursor-pointer transition-colors duration-[250ms] hover:text-[color:var(--tx)] '+(on?'text-[color:var(--tx)]':'text-[color:var(--mu)]');
  const tabOn=view==='port'?'port':'list';
  return (
    <div ref={wrapRef} data-theme={theme} className="mm min-h-screen bg-[color:var(--bg)] text-[color:var(--tx)] [font-family:Poppins,system-ui,sans-serif] text-[13px] leading-normal pt-[max(12px,env(safe-area-inset-top))] px-3 pb-7 select-none tabular-nums">
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <header className={"relative block mx-auto max-w-[1200px] overflow-hidden border rounded-t-[20px] backdrop-blur-[18px] backdrop-saturate-[1.4] [background:linear-gradient(180deg,rgba(171,159,242,.16),rgba(171,159,242,0)_75%),color-mix(in_srgb,var(--pn)_90%,transparent)] transition-[box-shadow,border-color] duration-[350ms] "+(scrolled?'border-[color:color-mix(in_srgb,var(--ac)_40%,var(--ln))]':'border-[color:var(--ln)]')}>
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-b border-[color:var(--ln)] max-[520px]:px-2.5 max-[520px]:py-[9px]">
          <a className="flex items-center gap-[11px] no-underline text-[color:var(--tx)] min-w-0" href="#" aria-label="Moon Markets home" onClick={e=>{e.preventDefault();if(view!=='list')setView('list');else window.scrollTo({top:0,behavior:'smooth'})}}>
            <span className="relative grid place-items-center flex-none w-9 h-9 rounded-[11px] bg-[color:var(--ac)] animate-[mmFade_.5s_ease_both]"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="#fff" d="M15.5 3.2A9 9 0 1 0 20.8 15 7.2 7.2 0 0 1 15.5 3.2z"/></svg></span>
            <span className="flex flex-col leading-[1.15] min-w-0"><b className="text-[15.5px] font-semibold tracking-[-.2px]">Moon<span className="font-normal text-[color:var(--mu)] ml-1">Markets</span></b><small className="text-[10.5px] text-[color:var(--mu)] tracking-[.2px] mt-0.5 max-[520px]:hidden">Live crypto prices</small></span>
          </a>
          <nav ref={tabsRef} className="relative flex gap-0.5 p-1 rounded-[14px] bg-[color:var(--bg)] border border-[color:var(--ln)] max-[700px]:hidden" aria-label="Sections">
            <button className={tab(tabOn==='list')} data-on={tabOn==='list'?'1':'0'} onClick={()=>{if(view!=='list')setView('list')}}>Markets</button>
            <button className={tab(tabOn==='port')} data-on={tabOn==='port'?'1':'0'} onClick={()=>{if(view!=='port')openPort()}}>Portfolio</button>
            <i className="absolute top-1 bottom-1 left-0 rounded-[10px] bg-[color:var(--pn)] shadow-[0_0_0_1px_var(--ln),0_4px_10px_-4px_rgba(171,159,242,.6)] transition-[transform,width] duration-[450ms] ease-[cubic-bezier(.2,.8,.2,1)]" style={{width:indPos.w,transform:'translateX('+indPos.x+'px)'}}/>
          </nav>
          <div className="flex items-center gap-2">
            <div className={"flex items-center gap-[7px] px-3 py-1.5 rounded-full border bg-transparent text-[color:var(--mu)] text-[12px] font-medium transition-[border-color] duration-[400ms] "+(st.on?'border-[color:rgba(46,192,139,.4)]':'border-[color:var(--ln)]')}>
              <span className={"w-2 h-2 rounded-full "+(st.on?'bg-[color:var(--up)] animate-[dotP_2s_ease-out_infinite]':'bg-[color:var(--mu)]')}/><span className="max-[420px]:hidden">{st.t}</span>
              {lvu&&<span className="text-[color:var(--mu)] font-normal text-[11px] pl-[7px] border-l border-[color:var(--ln)] max-[520px]:hidden">{lvu}</span>}
            </div>
            {view!=='port'&&<button className="min-[701px]:hidden inline-flex items-center gap-1.5 text-[12px] font-medium text-[color:var(--tx)] bg-[color:var(--bg)] border border-[color:var(--ln)] rounded-xl px-3 py-2 cursor-pointer transition hover:border-[color:var(--ac)] hover:-translate-y-px" onClick={openPort}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/></svg><span className="max-[420px]:hidden">Portfolio</span></button>}
            <button key={theme} className="inline-grid place-items-center w-9 h-9 p-0 text-[color:var(--tx)] bg-[color:var(--bg)] border border-[color:var(--ln)] rounded-xl cursor-pointer [&_svg]:animate-[mmSpin_.6s_cubic-bezier(.2,.8,.2,1)]" aria-label="Switch theme" onClick={()=>setTheme(dark?'light':'dark')}>{dark?SUN:MOONI}</button>
          </div>
        </div>
      </header>
      <div className="relative z-40 max-w-[1200px] mx-auto mb-3.5 grid grid-cols-2 border border-t-0 border-[color:var(--ln)] rounded-b-[20px] shadow-[0_10px_30px_-22px_rgba(171,159,242,.6)] [background:linear-gradient(180deg,rgba(171,159,242,.08),rgba(171,159,242,0)),var(--pn)]" style={{visibility:mvOn?'visible':'hidden'}}>
        <MoverCell k="g" paused={pausedG} onOpen={openBySym}/><MoverCell k="l" paused={pausedL} onOpen={openBySym}/>
      </div>

      {view==='list'&&<ListView E={E.current} flash={flash} st={st} onOpen={openBySym}/>}
      {view==='port'&&<PortfolioView pos={pos} bal={bal} trades={trades} stats={stats} hist={hist} onTrade={tradeFrom} onLock={lockNow} onReset={resetPort} lk={lk} pinVal={pinVal} setPinVal={setPinVal} pinRef={pinRef} onBack={goBack} onOpen={openBySym}
        onBio={unlockBio} onPinMode={()=>setLock({mode:lsG('mm_pin')?'pin':'set',msg:''})} onBioMode={()=>setLock({mode:'bio',msg:''})} onPin={pinSubmit}/>}
      {view==='chart'&&<ChartView idx={curIdx} theme={theme} onBack={goBack} onBuy={()=>openSheet('buy')}/>}

      {sheet&&<div className="fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(10,8,25,.5)]" onClick={e=>{if(e.target===e.currentTarget)setSheet(false)}}>
        <div className="bg-[color:var(--pn)] w-full max-w-[480px] rounded-t-[18px] pt-[18px] px-[18px] pb-[calc(18px+env(safe-area-inset-bottom))] border border-[color:var(--ln)] max-h-[85vh] overflow-auto">
          <div className="flex items-center justify-between gap-3 mb-3"><div className="font-semibold">{side==='buy'?'Buy':'Sell'} {c.s}</div>
            <div className="inline-flex bg-[color:var(--bg)] rounded-xl p-[3px] gap-0.5">{['buy','sell'].map(k=><button key={k} onClick={()=>{setSide(k);setQ(0)}} className={'border-0 rounded-[9px] px-3.5 py-1.5 text-[12px] cursor-pointer '+(side===k?(k==='buy'?'bg-[color:var(--up)]':'bg-[color:var(--dn)]')+' text-white font-semibold':'bg-transparent text-[color:var(--mu)]')}>{k==='buy'?'Buy':'Sell'}</button>)}</div></div>
          <div className="flex justify-between text-[12px] text-[color:var(--mu)] mb-2"><span>{side==='buy'?'Cash '+usd(bal):'You hold '+fmtQ(hold)+' '+c.s}</span><span>{c.s} {usd(c.p)}</span></div>
          <div className="flex gap-2 items-center mb-2">
            <button className="w-11 h-11 rounded-[10px] border border-[color:var(--ln)] bg-transparent cursor-pointer text-[20px]" onClick={()=>setQ(qty-stepQ(c))}>−</button>
            <input className="flex-1 min-w-0 text-center text-[20px] font-semibold bg-[color:var(--bg)] border border-[color:var(--ln)] rounded-[10px] p-2.5 text-[color:var(--tx)] outline-none select-text" type="number" inputMode="decimal" min="0" placeholder="0" value={qStr} onChange={e=>{setQStr(e.target.value);setQty(Math.max(0,parseFloat(e.target.value)||0))}}/>
            <button className="w-11 h-11 rounded-[10px] border border-[color:var(--ln)] bg-transparent cursor-pointer text-[20px]" onClick={()=>setQ(qty+stepQ(c))}>+</button>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3.5 mb-3">{[25,50,75,100].map(v=>
            <button key={v} className="flex-1 text-center border border-[color:var(--ln)] bg-transparent text-[color:var(--mu)] rounded-lg py-[7px] text-[12px] leading-[1.2] cursor-pointer transition active:scale-[.97]" onClick={()=>setQ(side==='buy'?bal*(v/100)/(c.p*(1+FEE)):((pos[c.s]||{q:0}).q*(v/100)))}>{v===100?'Max':v+'%'}</button>)}</div>
          <div className="flex justify-between my-1.5 text-[13px]"><span>Price</span><span>{usd(c.p)}</span></div>
          <div className="flex justify-between my-1.5 text-[13px]"><span>Fee 0.1%</span><span>{usd(fee)}</span></div>
          <div className="flex justify-between my-1.5 text-[13px]"><b>{side==='buy'?'Total':'You receive'}</b><b>{usd(tot)+' · '+inr(tot)}</b></div>
          <div className="text-[color:var(--dn)] text-[12px] min-h-[18px] my-1.5">{err}</div>
          <button className={BTN+' w-full '+(side==='buy'?'bg-[color:var(--up)]':'bg-[color:var(--dn)]')} disabled={!(qty>0)||!!err} onClick={confirmTrade}>{side==='buy'?'Confirm buy':'Confirm sell'}</button>
          <button className={BTN+' bg-transparent text-[color:var(--mu)] border border-[color:var(--ln)] w-full mt-2'} onClick={()=>setSheet(false)}>Cancel</button>
        </div></div>}

      <footer className="max-w-[1200px] mx-auto mt-10 mb-[90px] px-3 pt-[18px] border-t border-[color:var(--ln)] text-center">
        <div className={"inline-flex items-center gap-2.5 min-h-10 transition-[opacity,transform] duration-[450ms] ease-in-out "+(ft.out?'opacity-0 translate-y-1.5':'')}>
          <div key={'i'+ft.k} className="relative w-8 h-8 flex-none"><CoinIcon c={fc} className={ICB+' w-8 h-8 shadow-[0_6px_14px_-8px_var(--ac)] animate-[ftI_.6s_cubic-bezier(.2,.8,.2,1)_both]'}/></div>
          <div key={'t'+ft.k} className="text-left animate-[ftT_.6s_.12s_cubic-bezier(.2,.8,.2,1)_both]"><div className="font-semibold text-[13px]">{fc.n}</div><div className="text-[color:var(--mu)] text-[11px] tracking-[1px]">{fc.s}</div></div>
        </div>
        <div className="flex justify-center gap-3.5 flex-wrap mt-3 text-[color:var(--mu)] text-[11px]"><span>© 2026 Moon Markets</span></div>
      </footer>

      <div className={"fixed inset-0 z-[60] grid place-items-center p-4 bg-[rgba(21,17,42,.32)] backdrop-blur-[6px] transition-opacity duration-300 "+(okOn?'opacity-100 pointer-events-auto':'opacity-0 pointer-events-none')} aria-hidden={okOn?'false':'true'} onClick={e=>{if(e.target===e.currentTarget)hideOk()}}>
        <div key={okKey} className={"relative overflow-hidden w-[min(380px,100%)] bg-[color:var(--pn)] border border-[color:var(--ln)] rounded-3xl pt-7 px-[22px] pb-[22px] text-center shadow-[0_24px_60px_rgba(171,159,242,.35)] transition-transform duration-[450ms] ease-[cubic-bezier(.2,.9,.3,1.2)] "+(okOn?'translate-y-0 scale-100':'translate-y-4 scale-[.96]')} role="alertdialog" aria-modal="true" aria-labelledby="okT">
          <div className="relative w-[76px] h-[76px] mx-auto mb-3.5"><span className={"absolute inset-0 rounded-full bg-[rgba(46,192,139,.18)] scale-[.6] opacity-0 "+(okOn?'animate-[okP_1.6s_ease-out_.55s_2]':'')}/>
            <svg viewBox="0 0 52 52" className="relative w-[76px] h-[76px]"><circle className={"ok-c fill-[rgba(46,192,139,.1)] stroke-[color:var(--up)] [stroke-width:3] [stroke-dasharray:145] [stroke-dashoffset:145] -rotate-90 origin-center "+(okOn?'animate-[okD_.6s_cubic-bezier(.65,0,.35,1)_.1s_forwards]':'')} cx="26" cy="26" r="23"/><path className={"ok-k fill-none stroke-[color:var(--up)] [stroke-width:4] [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:36] [stroke-dashoffset:36] "+(okOn?'animate-[okD_.35s_cubic-bezier(.65,0,.35,1)_.6s_forwards]':'')} d="M15 27l7 7 15-16"/></svg></div>
          <div id="okT" className={"text-[19px] font-bold "+(okOn?'animate-[okF_.4s_ease_.55s_both]':'')}>{okInfo&&okInfo.side==='sell'?'Sale successful':'Purchase successful'}</div>
          <div className={"text-[13px] text-[color:var(--mu)] mt-1 "+(okOn?'animate-[okF_.4s_ease_.62s_both]':'')}>{okInfo?(okInfo.side==='sell'?'You sold ':'You bought ')+fmtQ(okInfo.q)+' '+okInfo.s:''}</div>
          <div className="mt-[18px] mb-1 bg-[color:var(--bg)] rounded-[14px] px-3.5 py-1.5 text-left">{okInfo&&[['Coin',okInfo.n+' ('+okInfo.s+')','animate-[okF_.4s_ease_.7s_both]'],['Price',usd(okInfo.p),'animate-[okF_.4s_ease_.76s_both]'],['Amount',fmtQ(okInfo.q)+' '+okInfo.s,'animate-[okF_.4s_ease_.82s_both]'],['Fee (0.1%)',usd(okInfo.fee),'animate-[okF_.4s_ease_.88s_both]'],[okInfo.side==='sell'?(okInfo.pl!=null?'Received · P/L '+sm(okInfo.pl):'Received'):'Total paid',usd(okInfo.tot),'animate-[okF_.4s_ease_.94s_both]']].map(([l,v,a],i)=>
            <div key={l} className={"flex justify-between gap-3 py-2 text-[13px] border-t border-[color:var(--ln)] first:border-t-0 "+(okOn?a:'')}><span className="text-[color:var(--mu)]">{l}</span><b className={(i===4?'text-[15px] ':'')+"font-semibold text-right"}>{v}</b></div>)}</div>
          <div className={"grid grid-cols-2 gap-2.5 mt-4 "+(okOn?'animate-[okF_.4s_ease_1s_both]':'')}>
            <button className="m-0 w-full bg-[color:var(--bg)] text-[color:var(--tx)] border border-[color:var(--ln)] rounded-xl px-4 py-[9px] font-semibold text-[13px] cursor-pointer transition active:scale-[.97]" onClick={()=>{hideOk();openPort()}}>View portfolio</button>
            <button ref={okDoneRef} className={"m-0 w-full "+PBTN} onClick={hideOk}>Done</button></div>
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[color:var(--ln)]"><i className={"block h-full w-full bg-[color:var(--up)] origin-left "+(okOn?'animate-[okBar_5s_linear_forwards]':'')}/></div>
        </div></div>
    </div>
  );
}
