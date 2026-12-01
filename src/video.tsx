import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
const C={ink:"#172554",blue:"#3157E8",violet:"#7357E8",cyan:"#32C5D2",orange:"#FF9B54",pink:"#F17DB5",paper:"#F7F9FF",muted:"#6B7899"};
const scenes=[
{a:0,b:240,k:"شروع",title:"تمرکزت رو پس بگیر",sub:"قرار نیست بیشتر کار کنی؛ قراره هوشمندانه‌تر پیش بری",color:C.blue},
{a:240,b:510,k:"روش ساده",title:"پومودورو چیه؟",sub:"ترکیب زمان‌های کوتاه تمرکز و استراحت",color:C.violet},
{a:510,b:960,k:"مرحله اول",title:"۲۵ دقیقه فقط یک کار",sub:"یک هدف مشخص انتخاب کن؛ اعلان‌ها رو خاموش کن و شروع کن",color:C.orange},
{a:960,b:1200,k:"مرحله دوم",title:"۵ دقیقه ریکاوری",sub:"از جات بلند شو، کمی حرکت کن و به ذهنت استراحت بده",color:C.cyan},
{a:1200,b:1590,k:"چرخه رو کامل کن",title:"چهار دور تکرار",sub:"بعد از چهار چرخه، یک استراحت طولانی‌تر داشته باش",color:C.pink},
{a:1590,b:1800,k:"نورست | Neverest",title:"هر روز، یک قدم جلوتر",sub:"با تمرکز بیشتر، مسیر یادگیریت رو بساز",color:C.blue}
];
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
export const PomodoroVideo:React.FC=()=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig(),sc=scenes.find(s=>f>=s.a&&f<s.b)||scenes[5],local=f-sc.a;
 const enter=interpolate(local,[0,22],[0,1],clamp),exit=interpolate(f,[sc.b-14,sc.b],[1,0],clamp),elapsed=Math.max(0,Math.min(1,local/(sc.b-sc.a)));
 const focus=f>=510&&f<960,rest=f>=960&&f<1200,drift=Math.sin(f/38)*24;
 const blob=(x:number,y:number,size:number,color:string,rotation:number)=>({position:"absolute" as const,left:x,top:y,width:size,height:size,borderRadius:"35%",background:color,transform:"rotate("+rotation+"deg)"});
 return <AbsoluteFill style={{background:C.paper,color:C.ink,fontFamily:"Vazirmatn, sans-serif",direction:"rtl",overflow:"hidden"}}>
 <AbsoluteFill style={{backgroundImage:"radial-gradient(circle at 12% 12%,#E6EFFF 0,transparent 34%),radial-gradient(circle at 90% 82%,#FDE8F4 0,transparent 30%),linear-gradient(145deg,#FBFCFF,#F2F5FF)"}}/>
 <div style={blob(-130,90,360,"#DCE7FF",f*.25)}/>
 <div style={blob(520,260,180,"#DDF8F5",f*-.3)}/>
 <div style={blob(430,930,280,"#FFE9D8",f*.18)}/>
 <div style={{position:"absolute",top:68,left:42,right:42,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div style={{display:"flex",alignItems:"center",gap:10}}><Img src={staticFile("neverest-logo.svg")} style={{width:95,height:48,objectFit:"contain"}}/><span style={{fontSize:21,fontWeight:900,letterSpacing:1}}>NEVEREST</span></div>
 <div style={{fontSize:18,fontWeight:700,color:C.muted}}>یادگیری هوشمندانه</div></div>
 <div style={{position:"absolute",top:240,left:-90,width:280,height:280,border:"3px solid #D6E1FF",borderRadius:"50%",transform:"translateY("+drift+"px) rotate("+f*.3+"deg)"}}/>
 <div style={{position:"absolute",top:315,right:-60,width:190,height:190,border:"22px solid #E6DFFF",borderRadius:"42%",transform:"rotate("+f*.45+"deg)"}}/>
 <div style={{position:"absolute",top:465,left:75,width:42,height:42,background:C.orange,borderRadius:12,transform:"rotate("+f*1.1+"deg) scale("+(1+Math.sin(f/12)*.035)+")"}}/>
 <div style={{position:"absolute",top:650,right:65,width:24,height:24,background:C.cyan,borderRadius:"50%",transform:"translateY("+Math.sin(f/10)*30+"px)"}}/>
 <div style={{position:"absolute",top:380,left:0,right:0,display:"flex",justifyContent:"center",opacity:enter*exit,transform:"translateY("+(1-enter)*45+"px) scale(" +(.96+enter*.04)+")"}}>
 <div style={{width:600,textAlign:"center"}}>
 <div style={{display:"inline-flex",alignItems:"center",gap:12,padding:"13px 28px",borderRadius:40,background:"#FFFFFF",boxShadow:"0 12px 40px #263A7312",fontSize:22,fontWeight:800,color:sc.color}}><span style={{width:12,height:12,borderRadius:"50%",background:sc.color}}/>{sc.k}</div>
 <div style={{fontSize:62,fontWeight:950,lineHeight:1.55,marginTop:34}}>{sc.title}</div>
 <div style={{fontSize:28,lineHeight:1.9,color:C.muted,fontWeight:550,marginTop:20}}>{sc.sub}</div></div></div>
 <div style={{position:"absolute",top:790,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center"}}>
 {(focus||rest)?<div style={{width:420,height:420,borderRadius:"50%",background:"linear-gradient(145deg,#FFFFFF,#F2F5FF)",boxShadow:"0 25px 80px #344A8A20",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative"}}>
 <div style={{position:"absolute",inset:22,borderRadius:"50%",border:"15px solid #E8EDFA"}}/>
 <svg width="380" height="380" viewBox="0 0 400 400" style={{position:"absolute",transform:"rotate(-90deg)"}}><circle cx="200" cy="200" r="180" fill="none" stroke={sc.color} strokeWidth="15" strokeLinecap="round" strokeDasharray="1131" strokeDashoffset={1131*(1-elapsed)}/></svg>
 <div style={{fontSize:22,color:sc.color,fontWeight:800}}>{focus?"DEEP FOCUS":"TAKE A BREAK"}</div><div style={{fontSize:74,fontWeight:950,fontVariantNumeric:"tabular-nums",marginTop:4}}>{focus?"25:00":"05:00"}</div><div style={{fontSize:20,color:C.muted}}>یک قدم در هر لحظه</div></div>
 :<div style={{display:"flex",gap:18,alignItems:"center",transform:"translateY("+Math.sin(f/18)*12+"px)"}}>{[0,1,2,3].map(n=><div key={n} style={{width:82,height:116,borderRadius:28,background:n<Math.floor(elapsed*4)?sc.color:"#FFFFFF",boxShadow:"0 15px 35px #263A7318",display:"grid",placeItems:"center",fontSize:38,fontWeight:900,color:n<Math.floor(elapsed*4)?"white":C.ink,transform:"translateY("+(n%2?18:-12)+"px) rotate("+(n%2?5:-5)+"deg)"}}>{n+1}</div>)}</div>}</div>
 <div style={{position:"absolute",bottom:85,left:50,right:50,height:8,background:"#E3E9F7",borderRadius:20,overflow:"hidden"}}><div style={{height:"100%",width:(f/1799*100)+"%",background:"linear-gradient(90deg,"+C.blue+","+C.cyan+","+C.violet+")",borderRadius:20}}/></div>
 <div style={{position:"absolute",bottom:35,left:50,fontSize:16,color:C.muted,fontWeight:700}}>NEVEREST • LEARN BETTER</div>
 <div style={{position:"absolute",bottom:35,right:50,fontSize:16,color:C.muted,fontWeight:700}}>۰{Math.floor(f/fps/60)}:{String(Math.floor(f/fps)%60).padStart(2,"0")}</div>
 </AbsoluteFill>;
};