import {useEffect,useRef,useState} from 'react'
import {Disc3} from 'lucide-react'
export default function MusicToggle(){
  const ref=useRef(),btnRef=useRef(),[on,setOn]=useState(false),[msg,setMsg]=useState(''),[hint,setHint]=useState(true)
  const play=async()=>{
    try{await ref.current.play();setOn(true);setMsg('');return true}catch{return false}
  }
  const toggle=async()=>{
    setHint(false)
    if(on){ref.current.pause();return setOn(false)}
    const ok=await play()
    if(!ok)setMsg('Add public/audio/song.mp3')
  }
  useEffect(()=>{
    const t=setTimeout(()=>setHint(false),3000)
    return()=>clearTimeout(t)
  },[])
  useEffect(()=>{
    let started=false
    const onFirstInteraction=async(e)=>{
      if(started||btnRef.current?.contains(e.target))return
      started=true
      cleanup()
      await play()
    }
    const cleanup=()=>{
      window.removeEventListener('click',onFirstInteraction)
      window.removeEventListener('keydown',onFirstInteraction)
    }
    window.addEventListener('click',onFirstInteraction)
    window.addEventListener('keydown',onFirstInteraction)
    return cleanup
  },[])
  return <div className="fixed top-3 right-3 z-30 flex flex-col items-end gap-1.5">
    <div className="flex items-center gap-2">
      {msg&&<span role="status" className="rounded bg-white px-2 py-1 text-xs">{msg}</span>}
      <audio ref={ref} src={`${import.meta.env.BASE_URL}audio/song.mp3`} loop preload="auto"/>
      <button ref={btnRef} onClick={toggle} aria-label={on?'Pause music':'Play music'} className="rounded-full bg-wine p-3 text-cream"><Disc3 className={on?'animate-spin':''}/></button>
    </div>
    {hint&&<span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-wine shadow">Disable music</span>}
  </div>
}
