// Original synthesized sound. All voices share a conservative ceiling.
const tones={wake:110,scar:98,hub:130.81,silt:82.41,vascular:146.83,grave:92.5,comb:123.47,aperture:164.81}
export class Sound{
  muted=false
  unlock(){
    try{
      if(!this.ctx){
        const ctx=this.ctx=new AudioContext()
        const master=this.master=ctx.createGain(),lim=ctx.createDynamicsCompressor()
        lim.threshold.value=-12;lim.ratio.value=5
        master.gain.value=0;master.connect(lim);lim.connect(ctx.destination)
        this.voices=[1,1.5,2.003,3,4].map(m=>{
          const o=ctx.createOscillator(),a=ctx.createGain()
          a.gain.value=0;o.frequency.value=m*110;o.connect(a);a.connect(master);o.start()
          return {o,a,m}
        })
      }
      if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})
    }catch{this.muted=true}
  }
  ping(from,to,strength,length,delay=0,type='sine'){
    const c=this.ctx,o=c.createOscillator(),a=c.createGain(),t=c.currentTime+delay
    o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+length*.69)
    a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(strength,t+.018)
    a.gain.exponentialRampToValueAtTime(.0001,t+length)
    o.connect(a);a.connect(this.master);o.start(t);o.stop(t+length+.03)
  }
  step(h,events,paused){
    if(!this.master)return
    const t=this.ctx.currentTime,f=tones[h.area]
    this.master.gain.setTargetAtTime(paused||this.muted?0:h.near?.64:.48,t,.045)
    if(paused||this.muted)return
    const cycle=h.area==='vascular'?2:h.memories.includes('vascular')?1.61:1.22
    const beat=Math.floor(h.time*cycle)
    if(beat!==this.beat){
      this.beat=beat
      this.ping(f*2*[1,1.5,2][beat%3],f*[1,1.5,2][beat%3],beat%3?.033:.068,1.27)
    }
    const levels=[.054+.025*h.pressure,.031,.022,h.last.brace?.086:.001,h.last.draw?.083:.001]
    this.voices.forEach(({a,o,m},i)=>{
      a.gain.setTargetAtTime(levels[i],t,.08)
      o.frequency.setTargetAtTime(m*f*(1+.012*Math.sin(i+h.time)+.09*h.meter),t,.19)
    })
    for(const e of events){
      if(e.type==='pulse'||e.type==='launch'){
        this.ping(490,73,.37+e.charge*.16,.84)
        this.ping(900,360,.16,.58)
      }else if(e.type==='echo'||e.type==='contact'){
        for(let i=0;i<3;i++)this.ping(710,760,.24/(i+1),.72,.165*i)
      }else if(['armed','memory','composition'].includes(e.type)){
        for(let i=0;i<3;i++)this.ping(f*[2,3,4][i],f*[2,3,4][i],.17,1.3,.105*i)
      }else if(['retry','drift','miss','refusal'].includes(e.type))this.ping(163,76,.2,.36,0,'triangle')
      else if(e.type==='progress')this.ping(f*2,f*4,.134,.7)
    }
  }
}
