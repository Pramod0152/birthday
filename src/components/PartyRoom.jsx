import {useState} from 'react'
import confetti from 'canvas-confetti'
const C=['#F4C95D','#E5989B','#8ec5b5','#b9a0e0','#FAF6F0','#e8743b']
const balloons=[[2,16,0],[14,30,1],[-1,50,3],[80,14,2],[88,33,5],[79,52,1]]
export default function PartyRoom(){
  const [popped,setPopped]=useState([])
  const pop=(i,e)=>{setPopped(p=>[...p,i]);confetti({particleCount:40,spread:70,startVelocity:25,colors:C,origin:{x:e.clientX/innerWidth,y:e.clientY/innerHeight},disableForReducedMotion:true})}
  return <>
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="floor"/>
      <div className="curtain left-0"/><div className="curtain right-0 -scale-x-100"/>
      {[8,22,76,90].map((x,i)=><div key={x} className="streamer" style={{left:x+'%',color:C[i],height:120+i%2*70,animationDelay:i*.4+'s'}}/>)}
      {Array.from({length:60},(_,i)=><i key={i} className="fall" style={{left:(i*37)%100+'%',background:C[i%6],borderRadius:i%3?1:9,animationDelay:-(i*.73)%9+'s',animationDuration:6+i%5+'s'}}/>)}
      <div className="absolute inset-x-0 top-0 flex justify-between px-1">
        {Array.from({length:18},(_,i)=><i key={i} className="bulb" style={{color:C[i%4],marginTop:Math.sin(i/17*Math.PI*3)**2*18+4,animationDelay:i%3*.5+'s'}}/>)}
      </div>
      {['HAPPY','BIRTHDAY'].map((word,row)=><div key={word} className="absolute inset-x-0 flex justify-center gap-1" style={{top:40+row*46}}>
        {[...word].map((l,i)=><span key={i} className="flag" style={{background:C[(i+row*2)%4],marginTop:Math.sin(i/(word.length-1)*Math.PI)*14}}>{l}</span>)}
      </div>)}
    </div>
    {balloons.map(([x,y,c],i)=>!popped.includes(i)&&<button key={i} aria-label="Pop balloon" onClick={e=>pop(i,e)} className="balloon" style={{left:x+'%',top:y+'%',animationDelay:-i*.7+'s',background:`radial-gradient(at 32% 28%,#fff,${C[c]} 35%,${C[c]})`,color:C[c]}}/>)}
  </>
}
export function Table(){
  const gift=(c,s,pos)=><div className={`absolute bottom-full ${pos}`} style={{width:s,height:s,background:`linear-gradient(90deg,${c} 42%,#F4C95D 42% 58%,${c} 58%)`}}><span className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl">🎀</span></div>
  return <div aria-hidden className="relative -mt-3 h-14 w-[min(94vw,460px)]">
    <div className="hidden sm:block">{gift('#b9a0e0',64,'-left-6')}{gift('#8ec5b5',52,'-right-4')}</div>
    <div className="h-4 rounded-full bg-[#b07a52]"/>
    <div className="cloth"/>
  </div>
}
