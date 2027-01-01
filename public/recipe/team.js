// The team board and the personal list share one schedule and one check per action.
let team, cookFilter='all'
const cookName=n=>meal.cookNames[n]||t('厨师','Cook ')+(n+1)
const cookLabel=n=>esc(cookName(n))
const displayName=n=>`<span data-display-name="${n}">${cookLabel(n)}</span>`
const onDuty=s=>cookFilter==='all'||s.cook===cookFilter
const nextTeamTask=()=>team.events.find(s=>onDuty(s)&&!taskDone(s,team.date))
function clockRange(s,at){
  const start=at(s.start),end=at(s.end)
  return clockTime(start)+'–'+(clockDate(start)!==clockDate(end)?dayLabel(end)+' ':'')+clockTime(end)
}

// Trace actual transfers, including setup and post-wait returns. Consecutive
// actions need not have consecutive recipe numbers.
function markHandoffs(events){
  const last=new Map(),completed=new Map()
  for(const s of events){
    s.handoffs=new Map()
    if(s.phase==='serve')continue
    if(s.phase==='start'){
      for(const i of s.needs){
        const prior=completed.get(s.r.id+'/'+i)
        if(prior.cook!==s.cook)s.handoffs.set(prior,null)
      }
    }
    if(s.phase!=='setup')completed.set(s.r.id+'/'+s.i,s)
    const take=key=>{
      const unit=s.vessels?.[key]?key+s.vessels[key]:key
      const prior=last.get(unit)
      if(prior&&prior.cook!==s.cook){
        if(!s.handoffs.has(prior))s.handoffs.set(prior,[key])
        else if(burnerTools.includes(key))s.handoffs.get(prior)?.push(key)
      }
      last.set(unit,s)
    }
    if(s.phase!=='start'||!s.heatAfterWait)
      for(const k of s.resources)take(k)
    if(s.station)take(s.station)
  }
}
function vesselList(keys,s){
  return keys.map(k=>{
    const name=gearName(k,s)
    return s.vessels?.[k]?name:t(name,'the '+name.toLowerCase())
  }).join(t('、',' and '))
}
function handoffLinks(s){
  const partner=s.partner===undefined?'':`<div class="plate-with">${s.phase==='serve'?t('接菜 · ','Stove · '):t('协助装盘 · ','Plating · ')}${displayName(s.partner)} · ${clockTime(team.at(s.end))}</div>`
  return partner+[...s.handoffs].map(([prior,keys])=>{
    const name=displayName(prior.cook)
    const ready=prior.end+(prior.phase==='start'&&!prior.heatBeforeWait?prior.wait:0)
    const time=clockTime(team.at(ready))
    let text
    if(!keys)text=t('接续'+name+'的','After '+name+' · ')+taskHeading(prior.phase,prior.i)+' · '+time
    else{
      const vessels=vesselList(keys.filter(k=>burnerTools.includes(k)),s)
      if(vessels)text=t(time+' 起可从'+name+'那里取'+vessels,time+' · Get '+vessels+' from '+name)
      else{
        const tool=typeof keys[0]==='number'?t('炉头 ','Burner ')+keys[0]:gearName(keys[0],s)
        text=t(name+'预计 '+time+' 用完'+tool,time+' · '+name+' finishes with '+tool)
      }
    }
    return `<button class="handoff" data-from-task="${taskKey(prior)}" data-checked="${!!taskDone(prior,team.date)}">${icon('ArrowUpRight',14)}<span>${text}</span>${icon('Check',14)}</button>`
  }).join('')
}
function teamSettings(dishes,steps,at,date){
  const names=team.lanes.map((lane,n)=>{
    const roles=meal.cookRoles[n]||[]
    const work=lane.reduce((sum,e)=>sum+e.end-e.start,0)
    return `<div class="cook-roles" data-cook="${n}">
      <label>${t('厨师','Cook ')}${n+1}
        <input data-cook-name="${n}" maxlength="24" autocomplete="off" value="${esc(meal.cookNames[n])}" placeholder="${t('姓名','Name')}"></label>
      <div class="role-options" role="group" aria-label="${cookLabel(n)}">
        ${Object.entries(kitchenRoles).map(([role,label])=>`<button data-role="${role}" aria-pressed="${roles.includes(role)}">${roles.includes(role)?icon('Check',14):''}${t(...label)}</button>`).join('')}
      </div><span>${work?durationLabel(work):t('暂无任务','No tasks')}</span>
    </div>`
  }).join('')
  return `<details class="team-settings"><summary>${icon('SlidersHorizontal',16)}${t('分工偏好与主厨安排','Cook roles & dish leads')}${icon('ChevronDown',15)}</summary>
    <p>${t('每人可多选偏好的工作，留空则自动分配。备料包括腌制、上浆和兑汁。','Pick any roles each cook prefers. Leave blank for flexibility. Prep includes marinating, coating and mixing seasonings.')}</p>
    <div class="cook-names">${names}</div>
    <p>${t('主厨负责关键烹饪步骤，其他人可协助切配、备料和装盘。勾选「独立完成」即可一人包办。','The lead handles the main cooking. Others can help with prep and plating. Choose Solo for one person to do everything.')}</p>
    ${dishes.map(r=>{
      const tasks=steps.filter(s=>s.r===r)
      if(!tasks.length)return ''
      const finish=at(Math.max(...tasks.map(s=>s.end)))
      const lead=tasks.findLast(s=>s.main).cook
      const assigned=meal.owners[r.id]??meal.leads[r.id]
      const helpers=[...new Set(team.events.filter(s=>s.r===r&&s.cook!==lead).map(s=>s.cook))]
      return `<div class="dish-owner">${gearTitle(r)}<time>${clockDate(finish)!==date?dayLabel(finish)+' · ':''}${clockTime(finish)}</time>
        <div class="lead-choice">
          <label>${t('主厨','Lead cook')}
            <select data-lead="${r.id}" data-current="${lead}" aria-label="${esc(t('主厨','Lead cook')+' · '+editionTitle(r))}">
              <option value="">${t('自动','Auto')} · ${cookLabel(lead)}</option>
              ${team.lanes.map((_,n)=>`<option value="${n}" ${assigned===n?'selected':''}>${cookLabel(n)}</option>`).join('')}
            </select>
          </label>
          <label><input type="checkbox" data-solo="${r.id}" ${meal.owners[r.id]!==undefined?'checked':''}
            aria-label="${esc(t('独立完成','Solo')+' · '+editionTitle(r))}">${t('独立完成','Solo')}</label>
          ${helpers.length?`<small>${t('协助','Helping')} · ${helpers.map(displayName).join(' / ')}</small>`:''}
        </div></div>`
    }).join('')}
  </details>`
}
const inProgress=s=>team.at(s.start)<=Date.now()&&Date.now()<team.at(s.end)
function laneStatus(lane){
  const pending=lane.filter(s=>!taskDone(s,team.date))
  const active=pending.find(inProgress)
  const next=active||pending[0]
  if(!next)return lane.length?t('已完成','Done'):t('暂无任务','No tasks')
  return (active?t('进行中','Now'):t('下一项 ','Next ')+clockTime(team.at(next.start)))+' · '+esc(t(next.r.z,next.r.e))
}
// Photo captions describe one frame. Use the directions for this edition and phase.
function cardActions(s,guide){
  let text=t(...(taskSummaries[taskKey(s)]||guide.text))
  if(s.phase==='setup'){
    const tools=vesselList(s.resources,s)
    text=t('清理台面，备好'+tools+'。','Clear the counter and prepare '+tools+'.')
  }
  if(s.phase==='serve')text=t('备好干净盛器，接菜装盘上桌。','Set out a clean dish. Help plate and serve as the food comes off the heat.')
  const lines=[]
  for(const sentence of text.split(/(?<=[。！？；])|(?<=[.!?;])\s+/)){
    if(!sentence)continue
    // Break long directions at a new action, keeping lists and conditions together.
    const clauses=sentence.split(/(?<=[，,])(?=再|另起|接着|最后|然后|倒入|加入|放入|大火|中火|小火|转小火|捞出|锅中|锅里|出锅|装盘|淋入|撒上|盖上)/)
    let line=clauses.shift()
    for(const part of clauses){
      if(sentence.length>22&&line.length>=10&&!/[后时至][，,]$/.test(line)){
        lines.push(line.slice(0,-1)+'。')
        line=part
      }else line+=part
    }
    lines.push(line)
  }
  const timing=/\d+(?:\.\d+)?(?:\s*(?:–|-|至|到|to)\s*\d+(?:\.\d+)?)?\s*(?:分钟|小时|秒|°C|minutes?\b|min\b|hours?\b|hr\b|seconds?\b|sec\b)/gi
  return lines.map(line=>`<span>${esc(line).replace(timing,'<strong>$&</strong>')}</span>`).join(' ')
}
function teamCard(s,col,row,end){
  const {r,i,phase}=s,{at,date}=team
  const key=taskKey(s),guide=taskGuide(r,i,phase)
  const heading=taskHeading(phase,i),dish=t(r.z,r.e)
  const vessels=phase==='setup'?'':gearNames(s.tools.filter(k=>s.vessels?.[k]),s)
  const image=guide.rows[0]
  const until=at(s.end+s.wait)
  const waitTime=(clockDate(until)===clockDate(at(s.start))?'':dayLabel(until)+' ')+clockTime(until)
  return `<article class="team-card ${phase}" data-row="${key}" data-cook="${s.cook}" data-now="${inProgress(s)}" style="grid-area:${row}/${col}/${end}/span 1">
    <div class="card-top"><label><input type="checkbox" data-task="${key}" ${taskDone(s,date)?'checked':''} aria-label="${esc(cookName(s.cook)+' · '+dish+' · '+heading)}"><time>${clockRange(s,at)}</time></label>
      <small>${t('现在','Now')}</small></div>
    <button class="open-task" data-open-task="${key}" aria-haspopup="dialog">
      <span class="card-image">${renderArt(image,stepArt(r,i,image[0]))}<small>AI${guide.rows.length>1?' · '+guide.rows.length:''}</small></span>
      <span class="card-heading">${esc(team.repeated.has(dish)?editionTitle(r):dish)}${icon('ChevronRight',16)}</span>
      <span class="card-step">${heading}${phase==='setup'||phase==='serve'?'':' · '+t(...kitchenRoles[s.role])}${s.station?' · '+t('炉头 ','Burner ')+s.station:''}${vessels?' · '+vessels:''}</span>
      <span class="card-guide">${cardActions(s,guide)}</span>
    </button>
    ${phase==='start'&&s.wait?`<div class="card-wait">${icon('Clock3',14)}${s.finish?t('回来处理 ','Return '):t('等到 ','Wait until ')}${waitTime}</div>`:''}
    ${handoffLinks(s)}
  </article>`
}
function teamBoard(){
  const {events,at,lanes}=team
  // Use shared start and end boundaries. A one-minute stir-fry still has room
  // for its photo, and an overnight wait doesn't require hours of blank space.
  const times=[...new Set(events.flatMap(s=>[s.start,s.end]))].sort((a,b)=>a-b)
  const row=new Map(times.map((time,n)=>[time,n+2]))
  let lastDay=''
  const starts=new Set()
  return `<div class="team-board" data-size="${lanes.length}" style="--lanes:${lanes.length}">
    <div class="time-axis">${t('时间','Time')}</div>
    ${lanes.map((lane,n)=>{
      const work=lane.reduce((a,s)=>a+s.end-s.start,0)
      const done=lane.filter(s=>taskDone(s,team.date)).length
      return `<button class="cook-column" data-cook="${n}" data-lane="${n}" style="grid-column:${n+2}" ${done===lane.length?'disabled':''}>
        <strong data-display-name="${n}">${cookLabel(n)}</strong><span><b>${done}/${lane.length}</b>${work?' · '+durationLabel(work):''}</span><small>${laneStatus(lane)}</small></button>`
    }).join('')}
    ${events.map(s=>{
      const line=row.get(s.start)
      let tick=''
      if(!starts.has(line)){
        const d=at(s.start),day=clockDate(d)
        tick=`<div class="time-tick" style="grid-row:${line}">${day!==lastDay?`<small>${dayLabel(d)}</small>`:''}<time>${clockTime(d)}</time></div>`
        starts.add(line)
        lastDay=day
      }
      return tick+teamCard(s,s.cook+2,line,row.get(s.end))
    }).join('')}
  </div>`
}
function personalList(){
  const {at,date,lanes,number}=team
  let day=''
  return lanes[cookFilter].map(s=>{
    const d=at(s.start)
    const header=clockDate(d)===day?'':`<h3 class="date-rule">${dayLabel(d)} · ${displayName(cookFilter)}</h3>`
    day=clockDate(d)
    return header+timeRow(s,at,number(s.r),date)
  }).join('')||`<p class="muted">${t('没有分配给这位厨师的任务。','No tasks assigned to this cook.')}</p>`
}
function teamTimeline(plan,dishes,at,date,notices){
  const {events,steps,start,savedMinutes}=plan
  const cutting=events.filter(s=>s.role==='knife')
  const extraBoard=cutting.some((s,i)=>i&&s.start<cutting[i-1].end)
  const lanes=Array.from({length:meal.cooks},(_,n)=>events.filter(s=>s.cook===n))
  const complete=events.filter(s=>taskDone(s,date)).length
  const first=at(start),finish=at(0)
  const finishLabel=(clockDate(first)!==clockDate(finish)?dayLabel(finish)+' · ':'')+clockTime(finish)
  const names=dishes.map(r=>t(r.z,r.e))
  const repeated=new Set(names.filter((name,n)=>names.indexOf(name)!==n))
  team={events,at,date,lanes,repeated,number:r=>dishes.indexOf(r)+1}
  markHandoffs(events)
  return `<section class="team run-sheet">
    <div class="team-summary">
      <div><div class="kicker"><i></i>${t('预计开始','Start cooking')}</div>
        <div class="start-time">${clockDate(first)===clockDate(finish)?'':dayLabel(first)+' · '}${clockTime(first)} ${icon('ArrowRight',22)} ${finishLabel}</div>
        ${savedMinutes?`<div class="time-saved">${t('预计比一人做节省 '+durationLabel(savedMinutes),'Est. '+durationLabel(savedMinutes)+' saved vs. one cook')}</div>`:''}
      </div>
      <div class="team-stats"><div class="row"><span>${durationLabel(-start)} · ${t(meal.cooks+' 人协作',meal.cooks+' cooks')}</span><span id="tasks-done" aria-live="polite">${complete} / ${events.length}</span></div>
        <progress id="task-progress" value="${complete}" max="${events.length}"></progress></div>
      <button class="next-task primary" ${nextTeamTask()?'':'disabled'}>${t('下一项待办','Next unchecked task')}${icon('ArrowRight',16)}</button>
    </div>
    ${teamSettings(dishes,steps,at,clockDate(finish))}${notices}
    ${extraBoard?`<p class="board-note">${t('有同时切配的任务，请每人备一套刀和砧板。','For simultaneous cutting, each cook needs a separate knife and board.')}</p>`:''}
    <div class="team-nav"><h2>${t('烹饪时间表','Cooking timeline')}</h2>
      <div class="cook-filter">${['all',...lanes.keys()].map(n=>`<button data-filter-cook="${n}" aria-pressed="${cookFilter===n}">${n==='all'?t('全部','Everyone'):displayName(n)}</button>`).join('')}</div>
    </div>
    <p class="board-note">${cookFilter==='all'?t('点任务看做法，点列头跳到待办。空档已压缩。','Tap a task for directions or a column heading for the next action. Gaps are compressed.') :t('点交接提示查看前一项任务。','Select a handoff to see the preceding task.')}${cookFilter==='all'&&lanes.length>2?` <span class="pan-hint">${t('左右滑动查看更多人。','Swipe across for more cooks.')}</span>`:''}</p>
    ${cookFilter==='all'?teamBoard():personalList()}
    <div class="service"><time>${finishLabel}</time>${meal.asapStart?t('全部完成','All dishes ready'):t('上菜','Serve the meal')}</div>
    <button id="reset-tasks" class="reset">${icon('RotateCcw',14)}${t('清空时间表勾选','Clear timeline checks')}</button>
    <dialog id="task-detail" aria-labelledby="task-title"></dialog>
  </section>`
}

function refreshTeam(){
  if(!$('.team-nav'))return
  const {date,events,lanes}=team
  const done=events.filter(s=>taskDone(s,date)).length
  $('#tasks-done').textContent=done+' / '+events.length
  $('#task-progress').value=done
  $('.next-task').disabled=!nextTeamTask()
  for(const heading of document.querySelectorAll('[data-lane]')){
    const lane=lanes[heading.dataset.lane]
    const count=lane.filter(s=>taskDone(s,date)).length
    heading.querySelector('b').textContent=count+'/'+lane.length
    heading.disabled=count===lane.length
    heading.querySelector('small').innerHTML=laneStatus(lane)
  }
  for(const btn of document.querySelectorAll('[data-from-task]'))
    btn.dataset.checked=!!(meal.doneDate===date&&meal.done[btn.dataset.fromTask])
  for(const s of events){
    const card=$(`.team-card[data-row="${taskKey(s)}"]`)
    if(card)card.dataset.now=inProgress(s)
  }
}
function focusTask(s){
  if(!s)return
  if(!onDuty(s)){cookFilter='all';updateMeal()}
  const row=$(`[data-row="${taskKey(s)}"]`)
  row.scrollIntoView({block:'center',inline:'center'})
  row.querySelector('[data-task]').focus({preventScroll:true})
}
function openTask(key){
  const {events,at,date,number}=team
  const s=events.find(e=>taskKey(e)===key)
  const dlg=$('#task-detail')
  dlg.dataset.key=key
  dlg.innerHTML=`<div class="row"><h2 id="task-title">${cookLabel(s.cook)} · ${clockRange(s,at)}</h2>
      <button data-close-task aria-label="${t('关闭','Close')}">${icon('X',22)}</button></div>
    ${taskWork(s,at,number(s.r))}
    <button class="primary" data-toggle-task>${icon('Check',18)}${taskDone(s,date)?t('取消勾选','Mark incomplete'):t('完成这项任务','Mark done')}</button>`
  dlg.showModal()
  dlg.scrollTop=0
}
function updateRoles(selector){
  updateMeal()
  $('.team-settings').open=true
  $(selector).focus({preventScroll:true})
}
document.addEventListener('change',e=>{
  const el=e.target,{cookName:n,lead,solo}=el.dataset
  if(n!==undefined){
    const previous=meal.cookNames[n]
    meal.cookNames[n]=el.value.trim()
    if(previous&&previous===roomName()&&meal.cookNames[n])renameCook(meal.cookNames[n])
    // Keep the form mounted so the first tap after typing reaches its button.
    persistMeal()
    for(const label of document.querySelectorAll(`[data-display-name="${n}"]`))label.textContent=cookName(n)
    for(const select of document.querySelectorAll('[data-lead]')){
      select.options[+n+1].textContent=cookName(n)
      select.options[0].textContent=t('自动','Auto')+' · '+cookName(+select.dataset.current)
    }
    el.closest('.cook-roles').querySelector('.role-options').setAttribute('aria-label',cookName(n))
    return
  }
  if(lead){
    if(el.value===''){
      delete meal.leads[lead]
      delete meal.owners[lead]
    }else if(meal.owners[lead]!==undefined)meal.owners[lead]=Number(el.value)
    else meal.leads[lead]=Number(el.value)
    updateRoles(`[data-lead="${lead}"]`)
  }
  if(solo){
    const current=Number($(`[data-lead="${solo}"]`).dataset.current)
    if(el.checked){meal.owners[solo]=current;delete meal.leads[solo]}
    else{meal.leads[solo]=current;delete meal.owners[solo]}
    updateRoles(`[data-solo="${solo}"]`)
  }
})
document.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button)return
  const d=button.dataset
  if(d.role){
    const n=button.closest('.cook-roles').dataset.cook
    const roles=new Set(meal.cookRoles[n])
    if(roles.has(d.role))roles.delete(d.role)
    else roles.add(d.role)
    meal.cookRoles[n]=[...roles]
    updateRoles(`.cook-roles[data-cook="${n}"] [data-role="${d.role}"]`)
  }
  if(d.filterCook!==undefined){
    const y=$('.team-nav').getBoundingClientRect().top
    cookFilter=d.filterCook==='all'?'all':Number(d.filterCook)
    updateMeal()
    window.scrollBy(0,$('.team-nav').getBoundingClientRect().top-y)
    $(`[data-filter-cook="${cookFilter}"]`).focus({preventScroll:true})
  }
  if(d.lane!==undefined){
    const pending=team.lanes[d.lane].filter(s=>!taskDone(s,team.date))
    focusTask(pending.find(inProgress)||pending[0])
  }
  if(d.fromTask){
    $('#task-detail').close()
    focusTask(team.events.find(s=>taskKey(s)===d.fromTask))
  }
  if(d.openTask)openTask(d.openTask)
  if(d.closeTask!==undefined||d.toggleTask!==undefined){
    const dlg=$('#task-detail')
    dlg.close()
    if(d.toggleTask!==undefined)$(`[data-task="${dlg.dataset.key}"]`).click()
  }
})
document.addEventListener('DOMContentLoaded',()=>setInterval(refreshTeam,30000))
