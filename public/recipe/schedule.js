// Offsets are whole minutes relative to serving. Each cook and equipment slot is [start, end).
const referenceOnly=r=>/醉蟹|酱蟹|辣酱螃蟹|生腌|杀生鱼|生鱼片|刺身/.test(r.z)
const heatTools=new Set([...burnerTools,'oven','rice','fryer','griddle','grill'])
const setupMinutes=4
function dinnerPlan(recipes,burners,extra={},folded=false,portions=()=>2,cooks=1,assignments={}){
  const excluded=[],jobs=[]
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
    jobs.push({hot,prep,priority,length})
  }

  jobs.sort((a,b)=>b.priority-a.priority||a.length-b.length)
  let plan=scheduleKitchenBlocks(jobs,burners,cooks,assignments)
  if(cooks>1&&jobs.length>1){
    // Avoid passing a dish between cooks if one person can finish it just as soon.
    const owners=Object.fromEntries(plan.steps.map(s=>[s.r.id,s.cook]))
    if(plan.steps.some(s=>owners[s.r.id]!==s.cook)){
      const grouped=scheduleKitchenBlocks(jobs,burners,cooks,owners)
      if(grouped.start>=plan.start)plan=grouped
    }
    // Try one alternative: balance whole dishes, longest first. Include the
    // hot sequence and active prep so shorter dishes can share another cook.
    if(jobs.length>cooks){
      const load=Array(cooks).fill(0),balanced={...assignments},pending=[]
      for(const {hot,prep,length} of jobs){
        const id=hot[0].r.id,pin=assignments[id]
        const minutes=prep.flat().reduce((sum,s)=>sum+s.minutes-s.wait,length)
        if(Number.isInteger(pin)&&pin>=0&&pin<cooks)load[pin]+=minutes
        else pending.push({id,minutes})
      }
      for(const {id,minutes} of pending.sort((a,b)=>b.minutes-a.minutes)){
        balanced[id]=load.indexOf(Math.min(...load))
        load[balanced[id]]+=minutes
      }
      if(pending.some(({id})=>balanced[id]!==owners[id])){
        const alternative=scheduleKitchenBlocks(jobs,burners,cooks,balanced)
        if(alternative.start>plan.start)plan=alternative
      }
    }
    // Shared cookware may make a different order of long waits faster. Keep
    // the serial schedule as a feasible fallback with the same dish owners.
    const solo=scheduleKitchenBlocks(jobs,burners,1,{})
    if(solo.start>plan.start){
      for(const s of [...solo.steps,...solo.events])s.cook=owners[s.r.id]
      plan=solo
    }
  }
  return {...plan,excluded}
}
function scheduleKitchenBlocks(jobs,burners,cooks,assignments){
  const steps=[],events=[],busy=new Map(),load=Array(cooks).fill(0)
  const crew=load.map((_,i)=>i)
  // Count assigned work up front, even if that dish is placed later.
  for(const {hot,prep} of jobs){
    const pin=assignments[hot[0].r.id]
    if(crew.includes(pin))for(const s of [...hot,...prep.flat()])load[pin]+=s.minutes-s.wait
  }
  // Keep stove sequences together. Fit other dishes into a wait only if their
  // hands-on work, return actions, burner and cooking vessels are all free.
  function place(block,deadline,preferred){
    const tasks=block.map(s=>({...s})),slots=[],actions=[]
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
    // A block stays with one person, including setup and returns. Prefer the
    // same person for adjacent prep, then the lightest workload on ties.
    const pin=assignments[tasks[0].r.id]
    const candidates=crew.includes(pin)?[pin]:
      crew.slice().sort((a,b)=>(b===preferred)-(a===preferred)||load[a]-load[b])
    const resource=(key,c,b)=>key==='burner'?b:key==='cook'?'cook'+c:key
    let start=-Infinity,station=0,cook
    const count=tasks.some(s=>s.burner)?burners:1
    for(const c of candidates)for(let b=1;b<=count;b++){
      let at=deadline-length
      while(at>start){
        let next=at
        for(const [key,lo,hi] of slots){
          const ranges=busy.get(resource(key,c,b))
          if(!ranges)continue
          for(const [a,z] of ranges)if(at+lo<z&&at+hi>a)next=Math.min(next,a-hi)
        }
        if(next===at){start=at;station=b;cook=c;break}
        at=next
      }
    }
    for(const [key,lo,hi] of slots){
      const k=resource(key,cook,station)
      if(!busy.has(k))busy.set(k,[])
      busy.get(k).push([start+lo,start+hi])
      if(key==='cook'&&cook!==pin)load[cook]+=hi-lo
    }
    for(const s of [...tasks,...actions]){
      s.start+=start
      s.end+=start
      s.cook=cook
      if(s.burner&&s.phase!=='setup')s.station=station
    }
    steps.push(...tasks)
    events.push(...actions)
    return {deadline:start,owner:cook}
  }
  // Reserve the most time-sensitive finishes first, working backwards from dinner.
  const pending=jobs.map(j=>({...place(j.hot,0),prep:j.prep.slice()})).filter(j=>j.prep.length)
  while(pending.length){
    pending.sort((a,b)=>a.deadline-b.deadline)
    const job=pending.pop()
    Object.assign(job,place(job.prep.pop(),job.deadline,job.owner))
    if(job.prep.length)pending.push(job)
  }
  steps.sort((a,b)=>a.start-b.start)
  events.sort((a,b)=>a.start-b.start)
  return {steps,events,start:events[0]?.start||0}
}
