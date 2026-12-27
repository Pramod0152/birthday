import {useRef,useState} from 'react'
import {Disc3} from 'lucide-react'
export default function MusicToggle(){
  const ref=useRef(),[on,setOn]=useState(false),[msg,setMsg]=useState('')
  const toggle=async()=>{
    if(on){ref.current.pause();return setOn(false)}
    try{ref.current.load();await ref.current.play();setOn(true);setMsg('')}catch{setMsg('Add public/audio/song.mp3')}
  }
  return <div className="fixed top-3 right-3 z-30 flex items-center gap-2">
    {msg&&<span role="status" className="rounded bg-white px-2 py-1 text-xs">{msg}</span>}
    <audio ref={ref} src={`${import.meta.env.BASE_URL}audio/song.mp3`} loop preload="none"/>
    <button onClick={toggle} aria-label={on?'Pause music':'Play music'} className="rounded-full bg-wine p-3 text-cream"><Disc3 className={on?'animate-spin':''}/></button>
  </div>
}
