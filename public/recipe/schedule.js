// Offsets are whole minutes relative to serving. Each cook and equipment slot is [start, end).
const referenceOnly=r=>/醉蟹|酱蟹|辣酱螃蟹|生腌|杀生鱼|生鱼片|刺身/.test(r.z)
const heatTools=new Set([...burnerTools,'oven','rice','fryer','griddle','grill'])
const setupMinutes=4
function dinnerPlan(recipes,burners,extra={},folded=false,portions=()=>2){
  const steps=[],events=[],excluded=[],busy=new Map(),jobs=[]
  for(const r of recipes){
    if(r.gap||!r.s.length||referenceOnly(r)){excluded.push(r);continue}
    const count=portions(r)
    const tasks=cookwareFor(r).flatMap(({tools,burner},i)=>{
      // Two alternative shaping methods in this episode.
      if(r.id==='T7qONDNQ7WQ'&&i===(folded?3:4))return []
      const time=stepTiming(r,i,count)
      const added=extra[r.id]?.[i]||0
      return [{r,i,tools,burner,resources:tools.filter(k=>heatTools.has(k)),...time,minutes:time.minutes+added,added}]
    })
    const firstHeat=tasks.findIndex(s=>s.resources.length)
    const split=firstHeat<0?tasks.length-1:firstHeat
    const prep=tasks.slice(0,split).map(s=>[s])
    const hot=tasks.slice(split)
    // These editions explicitly separate making the sauce, toasting pepper or
    // preparing the scallion oil from the final cooking sequence.
    const breakBefore={qXuAO6Jes_0:5,'l-aTFrsIVOA':1,T7qONDNQ7WQ:3}[r.id]
    if(breakBefore>split)prep.push(hot.splice(0,breakBefore-split))
    const last=tasks.at(-1)
    const length=hot.reduce((sum,s)=>sum+s.minutes,0)
    const immediate=/马上|立刻|趁热|趁脆|迅速|快速|翻炒/.test(r.s.slice(-2).map(s=>s[0]).join(''))
    const priority=last.wait||!last.resources.length?0:hot.some(s=>s.wait)?1:immediate?3:2
    jobs.push({hot,prep,priority,length,deadline:0})
  }

  // Keep stove sequences together. Fit other dishes into a wait only if their
  // hands-on work, return actions, burner and cooking vessels are all free.
  function place(tasks,deadline){
    const slots=[],actions=[]
    let length=0
    function action(s,phase,start,end){
      actions.push({...s,phase,start,end})
      slots.push(['cook',start,end])
    }
    const first=tasks.find(s=>s.resources.length)
    if(first&&!first.heatAfterWait){
      length=setupMinutes
      action(first,'setup',0,length)
      for(const key of first.resources)slots.push([key,0,length])
    }
    for(const s of tasks){
      s.start=length
      length+=s.minutes
      s.end=length
      const resume=s.end-s.finish
      const heatStart=s.heatAfterWait?resume:s.start
      for(const k of s.resources)slots.push([k,heatStart,s.end])
      if(s.burner)slots.push(['burner',heatStart,s.end])
      const begin=s.heatAfterWait?{...s,burner:false,tools:s.tools.filter(k=>!heatTools.has(k))}:s
      action(begin,'start',s.start,resume-s.wait)
      // Put setup just before heating, even if the soak started yesterday.
      const setupAt=s===first&&s.heatAfterWait?resume-setupMinutes:resume
      if(setupAt<resume){
        action(s,'setup',setupAt,resume)
        for(const key of s.resources)slots.push([key,setupAt,resume])
      }
      // Leave a minute to switch tasks at each edge of a usable wait.
      if(s.wait)slots.push(['cook',resume-s.wait,resume-s.wait+1],['cook',setupAt-1,setupAt])
      if(s.finish)action(s,'return',s.end-s.finish,s.end)
    }
    let start=-Infinity,station=0
    const count=tasks.some(s=>s.burner)?burners:1
    for(let b=1;b<=count;b++){
      let at=deadline-length
      while(at>start){
        let next=at
        for(const [key,lo,hi] of slots){
          const ranges=busy.get(key==='burner'?b:key)
          if(!ranges)continue
          for(const [a,z] of ranges)if(at+lo<z&&at+hi>a)next=Math.min(next,a-hi)
        }
        if(next===at){start=at;station=b;break}
        at=next
      }
    }
    for(const [key,lo,hi] of slots){
      const resource=key==='burner'?station:key
      if(!busy.has(resource))busy.set(resource,[])
      busy.get(resource).push([start+lo,start+hi])
    }
    for(const s of [...tasks,...actions]){
      s.start+=start
      s.end+=start
      if(s.burner&&s.phase!=='setup')s.station=station
    }
    steps.push(...tasks)
    events.push(...actions)
    return start
  }
  // Reserve the most time-sensitive finishes first, working backwards from dinner.
  jobs.sort((a,b)=>b.priority-a.priority||a.length-b.length)
  for(const job of jobs)job.deadline=place(job.hot,0)
  const pending=jobs.filter(j=>j.prep.length)
  while(pending.length){
    pending.sort((a,b)=>a.deadline-b.deadline)
    const job=pending.pop()
    job.deadline=place(job.prep.pop(),job.deadline)
    if(job.prep.length)pending.push(job)
  }
  steps.sort((a,b)=>a.start-b.start)
  events.sort((a,b)=>a.start-b.start)
  return {steps,events,excluded,start:events[0]?.start||0}
}
