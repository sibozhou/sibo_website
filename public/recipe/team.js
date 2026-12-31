// The team board and the personal list share one schedule and one check per action.
let team, cookFilter='all'
const cookName=n=>meal.cookNames[n]||t('厨师 '+(n+1),'Cook '+(n+1))
const cookLabel=n=>esc(cookName(n))
const onDuty=s=>cookFilter==='all'||s.cook===cookFilter
const nextTeamTask=()=>team.events.find(s=>onDuty(s)&&!taskDone(s,team.date))
function clockRange(s,at){
  const start=at(s.start),end=at(s.end)
  return clockTime(start)+'–'+(clockDate(start)!==clockDate(end)?dayLabel(end)+' ':'')+clockTime(end)
}

// Trace actual transfers, including setup and post-wait returns. Consecutive
// actions need not have consecutive recipe numbers.
function markHandoffs(events){
  const last=new Map()
  for(const s of events){
    s.handoffs=new Map()
    const take=(key,label)=>{
      const prior=last.get(key)
      if(prior&&prior.cook!==s.cook&&!s.handoffs.has(prior))s.handoffs.set(prior,label)
      last.set(key,s)
    }
    take(s.r,null)
    if(s.phase!=='start'||!s.heatAfterWait)
      for(const k of s.resources)take(k,kitchenTools[k])
    if(s.station)take(s.station,['炉头 '+s.station,'Burner '+s.station])
  }
}
function handoffLinks(s){
  return [...s.handoffs].map(([prior,label])=>{
    const name=cookName(prior.cook)
    const handoff=label?t('向'+name+'接手'+label[0],label[1]+' from '+name):
      t('接续'+name+'的','After '+name+' · ')+taskHeading(prior.phase,prior.i)
    const ready=prior.end+(prior.phase==='start'?prior.wait:0)
    const text=handoff+' · '+clockTime(team.at(ready))
    return `<button class="handoff" data-from-task="${taskKey(prior)}" data-checked="${!!taskDone(prior,team.date)}">${icon('ArrowUpRight',14)}<span>${esc(text)}</span>${icon('Check',14)}</button>`
  }).join('')
}
function teamSettings(dishes,steps,at,date){
  const names=team.lanes.map((_,n)=>`<label>${t('厨师','Cook')} ${n+1}
    <input data-cook-name="${n}" maxlength="24" autocomplete="off" value="${esc(meal.cookNames[n])}" placeholder="${t('姓名','Name')}"></label>`).join('')
  return `<details class="team-settings"><summary>${icon('SlidersHorizontal',16)}${t('姓名、分工与出菜时间','Names, assignments & finish times')}${icon('ChevronDown',15)}</summary>
    <div class="cook-names">${names}</div>
    <p>${t('自动分工可由不同的人备菜和掌勺。选定一人后，整道菜由同一人负责。','Auto can share prep between cooks. Pick a name to assign the entire dish to one person.')}</p>
    ${dishes.map(r=>{
      const tasks=steps.filter(s=>s.r===r)
      if(!tasks.length)return ''
      const finish=at(tasks.at(-1).end)
      const cooks=[...new Set(tasks.map(s=>s.cook))].map(cookLabel).join(' / ')
      return `<div class="dish-owner">${gearTitle(r)}<time>${clockDate(finish)!==date?dayLabel(finish)+' · ':''}${clockTime(finish)}</time>
        <select data-owner="${r.id}" aria-label="${esc(t('负责','Assign')+' · '+editionTitle(r))}">
          <option value="">${t('自动','Auto')} · ${cooks}</option>
          ${team.lanes.map((_,n)=>`<option value="${n}" ${meal.owners[r.id]===n?'selected':''}>${cookLabel(n)}</option>`).join('')}
        </select></div>`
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
function teamCard(s,col,row,end){
  const {r,i,phase}=s,{at,date}=team
  const key=taskKey(s),guide=taskGuide(r,i,phase)
  const heading=taskHeading(phase,i),dish=t(r.z,r.e)
  const image=guide.rows[0]
  const until=at(s.end+s.wait)
  const waitTime=(clockDate(until)===clockDate(at(s.start))?'':dayLabel(until)+' ')+clockTime(until)
  return `<article class="team-card ${phase}" data-row="${key}" data-cook="${s.cook}" data-now="${inProgress(s)}" style="grid-area:${row}/${col}/${end}/span 1">
    <div class="card-top"><label><input type="checkbox" data-task="${key}" ${taskDone(s,date)?'checked':''} aria-label="${esc(cookName(s.cook)+' · '+dish+' · '+heading)}"><time>${clockRange(s,at)}</time></label>
      <small>${t('现在','Now')}</small></div>
    <button class="open-task" data-open-task="${key}" aria-haspopup="dialog">
      <span class="card-image">${renderArt(image,stepArt(r,i,image[0]))}<small>AI${guide.rows.length>1?' · '+guide.rows.length:''}</small></span>
      <span class="card-heading">${esc(team.repeated.has(dish)?editionTitle(r):dish)}${icon('ChevronRight',16)}</span>
      <span class="card-step">${heading}${s.station?' · '+t('炉头 ','Burner ')+s.station:''}</span>
      <span class="card-guide">${phase==='setup'?esc(gearNames(s.resources)):esc(t(image[2],image[3]))}</span>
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
        <strong>${cookLabel(n)}</strong><span><b>${done}/${lane.length}</b>${work?' · '+durationLabel(work):''}</span><small>${laneStatus(lane)}</small></button>`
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
    const header=clockDate(d)===day?'':`<h3 class="date-rule">${dayLabel(d)} · ${cookLabel(cookFilter)}</h3>`
    day=clockDate(d)
    return header+timeRow(s,at,number(s.r),date)
  }).join('')||`<p class="muted">${t('没有分配给这位厨师的任务。','No tasks assigned to this cook.')}</p>`
}
function teamTimeline(plan,dishes,at,date,notices){
  const {events,steps,start}=plan
  const lanes=Array.from({length:meal.cooks},(_,n)=>events.filter(s=>s.cook===n))
  const complete=events.filter(s=>taskDone(s,date)).length
  const first=at(start)
  const names=dishes.map(r=>t(r.z,r.e))
  const repeated=new Set(names.filter((name,n)=>names.indexOf(name)!==n))
  team={events,at,date,lanes,repeated,number:r=>dishes.indexOf(r)+1}
  markHandoffs(events)
  return `<section class="team run-sheet">
    <div class="team-summary">
      <div><div class="kicker"><i></i>${t('预计开始','Start cooking')}</div>
        <div class="start-time">${clockDate(first)===date?'':dayLabel(first)+' · '}${clockTime(first)} ${icon('ArrowRight',22)} ${meal.serve}</div>
      </div>
      <div class="team-stats"><div class="row"><span>${durationLabel(-start)} · ${t(meal.cooks+' 人协作',meal.cooks+' cooks')}</span><span id="tasks-done" aria-live="polite">${complete} / ${events.length}</span></div>
        <progress id="task-progress" value="${complete}" max="${events.length}"></progress></div>
      <button class="next-task primary" ${nextTeamTask()?'':'disabled'}>${t('下一项待办','Next unchecked task')}${icon('ArrowRight',16)}</button>
    </div>
    ${teamSettings(dishes,steps,at,date)}${notices}
    <div class="team-nav"><h2>${t('烹饪时间表','Cooking timeline')}</h2>
      <div class="cook-filter">${['all',...lanes.keys()].map(n=>`<button data-filter-cook="${n}" aria-pressed="${cookFilter===n}">${n==='all'?t('全部','Everyone'):cookLabel(n)}</button>`).join('')}</div>
    </div>
    <p class="board-note">${cookFilter==='all'?t('点任务看做法，点列头跳到待办。空档已压缩。','Tap a task for directions or a column heading for the next action. Gaps are compressed.') :t('点交接提示查看前一项任务。','Select a handoff to see the preceding task.')}${cookFilter==='all'&&lanes.length>2?` <span class="pan-hint">${t('左右滑动查看更多人。','Swipe across for more cooks.')}</span>`:''}</p>
    ${cookFilter==='all'?teamBoard():personalList()}
    <div class="service"><time>${meal.serve}</time>${t('上菜','Serve the meal')}</div>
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
document.addEventListener('change',e=>{
  const el=e.target,{cookName:n,owner}=el.dataset
  if(n===undefined&&!owner)return
  if(owner){
    if(el.value==='')delete meal.owners[owner]
    else meal.owners[owner]=Number(el.value)
  }else meal.cookNames[n]=el.value.trim()
  updateMeal()
  $('.team-settings').open=true
  if(owner)$(`[data-owner="${owner}"]`).focus({preventScroll:true})
})
document.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button)return
  const d=button.dataset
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
