import {useEffect,useRef,useState} from 'react'
import {Music2,Pause,Play,Upload,Volume2,Crown,Sparkles,ChevronDown} from 'lucide-react'

function getCountdown(){
 const now=new Date()
 const target=new Date(now.getFullYear()+1,0,1,0,0,0)
 const ms=Math.max(0,target-now)
 return {days:Math.floor(ms/86400000),hours:Math.floor(ms/3600000)%24,minutes:Math.floor(ms/60000)%60,seconds:Math.floor(ms/1000)%60}
}
const stars=Array.from({length:90},(_,i)=>({x:(i*37.7)%100,y:(i*61.3)%100,d:(i%9)*-.7,s:i%5===0?3:1.5}))
const pad=n=>String(n).padStart(2,'0')

export default function App(){
 const [time,setTime]=useState(getCountdown)
 const [track,setTrack]=useState('')
 const [url,setUrl]=useState('')
 const [playing,setPlaying]=useState(false)
 const [muted,setMuted]=useState(false)
 const [wish,setWish]=useState(false)
 const [celebrate,setCelebrate]=useState(false)
 const audio=useRef(null),picker=useRef(null)
 useEffect(()=>{const id=setInterval(()=>setTime(getCountdown()),1000);return()=>clearInterval(id)},[])
 useEffect(()=>{if(!celebrate)return;const id=setTimeout(()=>setCelebrate(false),7000);return()=>clearTimeout(id)},[celebrate])
 function selectMusic(e){
  const file=e.target.files?.[0];if(!file)return
  if(url)URL.revokeObjectURL(url)
  setUrl(URL.createObjectURL(file));setTrack(file.name.replace(/\.[^.]+$/,''));setPlaying(false)
  if(audio.current)audio.current.pause()
 }
 async function toggle(){
  if(!url){picker.current?.click();return}
  if(playing){audio.current?.pause();setPlaying(false)}
  else{try{await audio.current?.play();setPlaying(true)}catch{setPlaying(false)}}
 }
 function mute(){const next=!muted;setMuted(next);if(audio.current)audio.current.muted=next}
 return <main className="page">
  <div className="grain"/><div className="glow glow-a"/><div className="glow glow-b"/>
  <div className="stars">{stars.map((s,i)=><i key={i} style={{left:s.x+'%',top:s.y+'%',animationDelay:s.d+'s',width:s.s,height:s.s}}/>)}</div>
  <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Crown size={16}/></span><span>THE ROYAL <b>MIDNIGHT</b></span></a><span className="edition">A NEW YEAR'S EVE EXPERIENCE <i/> VOL. 2027</span></header>
  <section className="hero">
   <div className="eyebrow"><span/> THE FINAL CHAPTER OF 2026 <span/></div>
   <p className="pretitle">A little magic before the clock strikes twelve</p>
   <h1>THE ROYAL<br/><em>MIDNIGHT</em></h1>
   <div className="year-wrap"><i/><b>2027</b><i/></div>
   <p className="intro">An ending worth remembering.<br/>A beginning waiting to be written.</p>
   <div className="countdown-shell">
    <div className="countdown-label"><span className="live-dot"/> THE COUNTDOWN TO A NEW BEGINNING</div>
    <div className="countdown">{[['DAYS',time.days],['HOURS',time.hours],['MINUTES',time.minutes],['SECONDS',time.seconds]].map(([label,value])=><div className="unit" key={label}><strong>{pad(value)}</strong><span>{label}</span></div>)}</div>
    <div className="countdown-foot"><span>31 DECEMBER</span><b>✦</b><span>THE WORLD AWAITS</span></div>
   </div>
   <button className="outline-btn" onClick={()=>setCelebrate(true)}><Sparkles size={15}/> PREVIEW THE CELEBRATION <span>↗</span></button>
   <div className="scroll-cue">SCROLL TO EXPLORE <ChevronDown size={15}/></div>
  </section>
  <section className="interlude">
   <div className="kicker">✦ &nbsp; A MOMENT TO YOURSELF &nbsp; ✦</div>
   <h2>Make this midnight<br/><em>your own.</em></h2>
   <p className="copy">Choose the song that deserves to soundtrack your next chapter.</p>
   <div className="music-card">
    <div className="record-area"><div className={'record '+(playing?'spinning':'')}><div className="grooves"/><div className="record-label"><Crown size={19}/><small>ROYAL<br/>RECORDS</small></div><div className="hole"/></div><div className="needle"/></div>
    <div className="music-info"><span className="music-kicker"><Music2 size={13}/> YOUR MIDNIGHT SOUNDTRACK</span><h3>{track||'Your song. Your moment.'}</h3><p>{track?'Your selected track is ready.':'Add a song from your device to make this moment yours.'}</p>
     <div className="music-actions"><button className="play-btn" onClick={toggle}>{playing?<Pause size={15} fill="currentColor"/>:<Play size={15} fill="currentColor"/>}{playing?'PAUSE':url?'PLAY MUSIC':'ADD YOUR MUSIC'}</button><button className="icon-btn" onClick={()=>picker.current?.click()} aria-label="Upload music"><Upload size={17}/></button><button className="icon-btn" onClick={mute} aria-label="Toggle mute"><Volume2 size={17}/>{muted?'×':''}</button></div>
     <div className="music-note"><i/> MUSIC STAYS ON YOUR DEVICE. NOTHING IS UPLOADED.</div>
    </div>
    <input ref={picker} type="file" accept="audio/*" hidden onChange={selectMusic}/><audio ref={audio} src={url||undefined} onEnded={()=>setPlaying(false)}/>
   </div>
  </section>
  <section className="letter-section"><div className="letter-card"><div className="ornament">✧</div><div className="kicker">BEFORE THE YEAR TURNS</div><h2>A note for<br/><em>the next chapter.</em></h2><p>Leave a little room for wonder. Keep the memories that made you, release the moments that weighed you down, and step into the new year with an open heart.</p><button className="outline-btn" onClick={()=>setWish(v=>!v)}>{wish?'CLOSE YOUR NOTE':'UNFOLD YOUR WISH'} <span>✦</span></button>{wish&&<div className="wish-note">May 2027 bring you quiet peace, brave beginnings, unexpected joy, and a thousand reasons to believe in tomorrow.<b>With hope, into the new year.</b></div>}</div></section>
  <footer><Crown size={19}/><p>HERE'S TO WHAT'S NEXT.</p><span>MADE FOR ONE UNFORGETTABLE MIDNIGHT · 2027</span><div className="footer-bottom">© THE ROYAL MIDNIGHT <i/> A NEW CHAPTER BEGINS</div></footer>
  {celebrate&&<div className="celebration"><div className="burst">✦</div><span>THE NIGHT IS YOURS</span><strong>HELLO, 2027.</strong><p>May the next chapter be golden.</p><button onClick={()=>setCelebrate(false)}>BACK TO MIDNIGHT</button></div>}
 </main>
}