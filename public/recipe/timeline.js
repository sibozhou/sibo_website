function mealTabs(view=''){
  return `<div class="meal-tabs">${[['','采购与份量','Shopping','ClipboardList'],['timeline','烹饪时间表','Timeline','Clock3'],['tools','厨具','Cookware','CookingPot']].map(([key,z,e,ic])=>
    `<a href="#meal${key?'/'+key:''}" ${view===key?'aria-current="page"':''}>${icon(ic,17)}${t(z,e)}</a>`).join('')}</div>`
}
function gearName(k,s){
  const n=s.vessels?.[k]
  const [zh,en]=kitchenTools[k]
  return n?t(n+'号'+zh,(k==='pot'?'Soup pot':en)+' '+n):t(zh,en)
}
function gearNames(keys,s){
  return keys.map(k=>gearName(k,s)).join(' · ')
}
function allTools(r){
  return [...new Set(cookwareFor(r).flatMap(s=>s.tools))].sort((a,b)=>heatTools.has(b)-heatTools.has(a))
}
function dishTools(r,compact=false){
  const list=allTools(r)
  const title=t('建议厨具','Suggested cookware')
  const body=list.length?`<ul>${list.map(key=>`<li>${pair(kitchenTools[key])}</li>`).join('')}</ul>`:''
  const note=r.gap||!list.length?t('仅按已知步骤推测，请核对原片。','Limited directions. Check the original episode.'):t('根据本版做法推测，可按实际厨具调整。','Inferred from this edition’s steps. Adapt to your kitchen.')
  return `<details class="dish-tools" ${compact?'':'open'}><summary>${title} · ${list.length}</summary>${body}<p class="muted">${note}</p></details>`
}
function gearTitle(r,thumbnail=false){
  return `<a class="gear-dish" href="#dish/${r.id}">${thumbnail?picture(r):''}<span>${pair([r.z,r.e])}${mealByline(r)}</span></a>`
}
function equipmentList(dishes){
  const kits=dishes.map(r=>({r,keys:allTools(r)}))
  const union=[...new Set(kits.flatMap(k=>k.keys))]
  return `<div class="meal-layout equipment"><aside><h2>${t('整餐厨具','For the whole meal')}</h2>
    <p class="muted">${t('按本版步骤推测，重复项合并。小碗、盛盘等请按实际用量准备。','Suggested from the selected steps. Shared tools appear once. Allow extra bowls and serving dishes as needed.')}</p>
    ${[true,false].map(heat=>{
      const tools=union.filter(k=>heatTools.has(k)===heat)
      return tools.length?`<h3>${heat?t('锅具与电器','Pans & appliances'):t('其他用具','Other tools')}</h3>
      ${tools.map(k=>`<details><summary>${pair(kitchenTools[k])}${icon('ChevronDown',15)}</summary>
        ${kits.filter(d=>d.keys.includes(k)).map(({r})=>`<a href="#dish/${r.id}">${esc(editionTitle(r))}</a>`).join('')}</details>`).join('')}`:''
    }).join('')}
    </aside><section class="shop"><h2>${t('每道菜的厨具','Cookware by dish')}</h2>
      ${dishes.map(r=>`<div class="gear-entry">${gearTitle(r,true)}${dishTools(r)}</div>`).join('')}</section></div>`
}
const clockPad=n=>String(n).padStart(2,'0')
const clockTime=d=>clockPad(d.getHours())+':'+clockPad(d.getMinutes())
const clockDate=d=>[d.getFullYear(),clockPad(d.getMonth()+1),clockPad(d.getDate())].join('-')
const dayLabel=d=>d.toLocaleDateString(t('zh-CN','en-US'),{month:'short',day:'numeric',weekday:'short'})
const durationLabel=n=>[n>=60?Math.floor(n/60)+t('小时','h'):'',n%60?n%60+t('分钟',' min'):''].filter(Boolean).join(' ')
function planControls(steps,start,date){
  const used=new Set(steps.flatMap(s=>s.resources))
  const asap=!!meal.asapStart
  const count=(id,zh,en,max=6)=>`<label>${t(zh,en)}<select id="${id}">${Array.from({length:max},(_,i)=>`<option ${i+1===(meal[id]??1)?'selected':''}>${i+1}</option>`).join('')}</select></label>`
  return `<div class="plan-controls">
    <div class="timing-mode" role="group" aria-label="${t('排程方式','Cooking schedule')}">
      <button data-timing="asap" aria-pressed="${asap}">${icon('Play',15)}${t('立即开做','ASAP')}</button>
      <button data-timing="together" aria-pressed="${!asap}">${icon('Clock3',16)}${t('一起上桌','Ready together')}</button>
    </div>
    ${asap?`<input type="hidden" id="dinner-date" value="${date}">`:`
    <label>${t('用餐日期','Dinner date')}<input type="date" id="dinner-date" value="${date}" required></label>
    <label>${t('上菜时间','Serve at')}<input type="time" id="serve-at" value="${meal.serve}" required></label>`}
    <div class="kitchen-counts">
      ${count('cooks','做饭人数','Cooks')}${steps.some(s=>s.burner)?count('burners','炉头数','Burners',4):''}
      ${used.has('wok')?count('woks','炒锅数','Woks'):''}
      ${used.has('pot')?count('pots','汤锅数','Soup pots'):''}
      ${used.has('pan')?count('pans','平底锅数','Pans'):''}
    </div>
    ${steps.some(s=>s.r.id==='T7qONDNQ7WQ')?`<label>${t('葱油饼做法','Pancake style')}<select id="folded"><option value="0">${t('葱油卷饼','Scallion oil roll')}</option><option value="1" ${meal.folded?'selected':''}>${t('黄油叠饼','Butter folds')}</option></select></label>`:''}
    ${start&&asap?`<button class="line" data-start-now>${icon('RotateCcw',15)}${t('从现在重新排程','Restart from now')}</button>`:''}
    <p class="timing-note">${asap?t('能同时做的任务立即开始，做好一道上一道。','Start independent tasks now and serve each dish as it’s ready.'):t('按上菜时间倒排，让各道菜尽量同时出锅。','Work back from serving time so dishes finish as close together as possible.')}</p>
  </div>`
}
function planNotes(plan){
  const reminders=plan.steps.filter(s=>s.advance)
  return `${plan.excluded.length?`<div class="gap"><strong>${t('未排入时间表','Not scheduled')}</strong>
    ${plan.excluded.map(r=>`<p><a href="#dish/${r.id}">${esc(editionTitle(r))}</a> · ${referenceOnly(r)?t('仅供技法参考，查看安全提示','Reference only. See safety guidance.'):t('做法不全，请对照原片单独安排','Incomplete method. Check the episode and time separately.')}</p>`).join('')}</div>`:''}
    ${reminders.length?`<div class="gap"><strong>${t('提前准备 · 未计入起始时间','Prepare ahead · outside the clock estimate')}</strong>
      ${reminders.map(s=>`<details open><summary>${meal.cooks>1?esc(cookName(s.cook))+' · ':''}${esc(editionTitle(s.r))} · ${t('步骤 ','Step ')}${s.i+1}</summary>${pair(s.r.s[s.i])}${taskLinks(s.r,s.i)}${taskImages(taskGuide(s.r,s.i,'advance'))}</details>`).join('')}</div>`:''}`
}
// Keep both languages on the same action, even when punctuation differs.
function splitWait([zh,en],after){
  if(after){
    const a=zh.indexOf(after[0]),b=en.indexOf(after[1])
    if(a>0&&b>0)return [
      [zh.slice(0,a).replace(/(分钟|小时)后$/,'$1').replace(/[，。]?$/,'。'),en.slice(0,b).replace(/[.,]? (?:and |then )?$/,'.')],
      [zh.slice(a),en[b].toUpperCase()+en.slice(b+1)]
    ]
  }
  const a=zh.match(/^(.+(?:分钟|小时)[^。]*。)(.+)$/)
  const b=en.match(/^(.+(?:minutes?|hours?)[^.]*\.)\s+(.+)$/i)
  if(a&&b&&!/分钟|小时|同时|期间/.test(a[2])&&!/meanwhile|minutes?|hours?/i.test(b[2]))return [[a[1],b[1]],[a[2],b[2]]]
}
const setupText=['清理操作台，洗净并备好这道菜的锅具。','Clear the work surface and set out clean cookware.']
function taskHeading(phase,i){
  const label=t('步骤 ','Step ')+(i+1)
  if(phase==='advance')return t('提前准备','Prepare ahead')+' · '+label
  if(phase==='setup')return t('准备锅具','Set up')
  if(phase==='serve')return t('协助装盘','Help plate')
  return phase==='return'?t('回到','Return to ')+label:label
}
function taskGuide(r,i,phase){
  if(phase==='setup'){
    const tools=cookwareFor(r)[i].tools.filter(k=>heatTools.has(k))
    const rows=tools.map(k=>['tool-'+k,null,...kitchenTools[k]])
    return {r,i,rows,phase,text:setupText}
  }
  const timing=timedImages[r.id+'/'+i]
  const overview=!timing?.return&&(phase==='return'||phase==='start'&&!!timing?.after)
  const choice=overview?timing?.start:timing?.[phase]
  const items=findVisuals(r,i)
  if(phase==='serve')return {r,i,phase,rows:items.slice(-1),text:[
    '备好干净的盛器，在掌勺人出锅时接菜，协助装盘上桌。',
    'Set out a clean serving dish. Receive the food from the stove cook as it comes off the heat and help plate and serve it.'
  ]}
  let rows=items
  if(choice)rows=choice.map(k=>typeof k==='number'?items[k]:techniqueByKey.get(k))
  else if(phase==='advance'&&!recipePhotos(r,i)&&/泡(?!打粉)|浸/.test(r.s[i][0]))rows=[techniqueByKey.get('soak')]
  const parts=phase!=='advance'&&(timing?.return||timing?.after)&&splitWait(r.s[i],timing.after)
  return {r,i,rows,phase,text:parts?parts[phase==='start'?0:1]:r.s[i],split:!!parts,overview}
}
function taskImages({r,i,phase,rows,overview}){
  return `<div class="visuals" data-for-step="${i}" data-recipe="${r.id}" data-phase="${phase}">
    ${overview?`<small class="muted">${t('整步图解','Whole step overview')}</small>`:''}
    ${rows.map((row,n)=>visualTile(row,n,r,i,rows.length)).join('')}</div>`
}
function taskLinks(r,i,phase='advance'){
  // A preparation detail may precede the photo with the phase's video cue.
  const photos=recipePhotos(r,i)
  const panel=timedImages[r.id+'/'+i]?.[phase]?.find(n=>photos?.[n]?.[4])
  const key=photos?.[panel]?.[4]
  return filmButton(r,i,key,false)
}
const taskKey=s=>s.r.id+'/'+s.i+'/'+s.phase
const taskDone=(s,date)=>meal.doneDate===date&&meal.done[taskKey(s)]
function timeRow(s,at,number,date){
  const name=t(s.r.z,s.r.e)
  const heading=taskHeading(s.phase,s.i)
  return `<div class="time-row ${s.phase}" data-row="${taskKey(s)}">
    <label><input type="checkbox" data-task="${taskKey(s)}" aria-label="${esc(name+' · '+heading)}" ${taskDone(s,date)?'checked':''}></label>
    <div class="slot"><time>${clockTime(at(s.start))}</time><small>${durationLabel(s.end-s.start)}</small></div>
    ${taskWork(s,at,number)}
  </div>`
}
function taskWork(s,at,number){
  const {r,i,phase,wait}=s
  const setup=phase==='setup',begin=phase==='start'
  const name=t(r.z,r.e)
  const heading=taskHeading(phase,i)+(s.handoffs&&phase!=='setup'&&phase!=='serve'?' · '+t(...kitchenRoles[s.role]):'')
  const when=at(s.end+wait)
  const guide=taskGuide(r,i,phase)
  const focus=!guide.split&&(phase==='return'||begin&&(s.advance||s.finish))&&taskSummaries[taskKey(s)]
  const step=focus?`${pair(focus)}<details class="full-step"><summary>${t('完整步骤','Full step')}</summary>${pair(r.s[i])}</details>`:pair(guide.text)
  const station=s.station?t('炉头 '+s.station,'Burner '+s.station):''
  return `<div class="work">
      <div class="task-head"><a href="#dish/${r.id}/${i+1}"><b>${number}</b> ${esc(name)}</a><span>${heading}</span></div>
      ${s.handoffs?handoffLinks(s):''}
      <div class="task-body">
        <div>
          ${setup||phase==='serve'?`<p>${step}</p>`:step}
          ${begin&&wait?`<div class="waiting">${icon('Clock3',15)}<span>${t('预计等候','Wait')} ${durationLabel(wait)} · ${clockTime(at(s.end))} – ${clockDate(when)===clockDate(at(s.start))?'':dayLabel(when)+' '}${clockTime(when)}${s.finish?t(' 回来处理',' · return then'):''}</span></div>`:''}
          ${setup||phase==='serve'?'':taskLinks(r,i,phase)}
          <div class="task-meta"><span>${[station,gearNames(setup?s.resources:s.tools,s)].filter(Boolean).join(' · ')}</span>
            ${begin?`<details><summary>${s.added?'+'+durationLabel(s.added):t('增加时间','Add time')}</summary>
              <label>${t('额外操作时间（分钟）','Extra hands-on minutes')}<input type="number" min="0" max="1440" step="1" value="${s.added}" data-extra="${i}" data-id="${r.id}"></label></details>`:''}
          </div>
        </div>
        ${taskImages(guide)}
      </div>
    </div>`
}
const prepPortions=r=>baseServings(r)*portionFactor(r)
function timeline(dishes){
  const asap=!!meal.asapStart
  const plan=dinnerPlan(dishes,meal.burners,meal.extra,meal.folded,prepPortions,meal.cooks,meal.owners,meal.cookRoles,meal.leads,asap,meal)
  const {start,steps,events}=plan
  const now=new Date(),date=meal.dinnerDate||clockDate(now)
  const serve=asap?new Date(meal.asapStart-start*60000):new Date(date+'T'+meal.serve)
  const at=m=>new Date(serve.getTime()+m*60000)
  const controls=planControls(steps,start,date)
  const notices=planNotes(plan)
  if(!dishes.length)return controls+`<div class="empty">${icon('ChefHat',40)}<h3>${t('先选几道菜','Choose dishes to schedule')}</h3><p>${t('选好菜后，时间表会按做饭人数和炉头数分配任务。','The timeline will divide the work among your cooks and available burners.')}</p><a class="primary" href="#recipes">${t('选菜','Add dishes')}${icon('Plus')}</a></div>`
  if(!events.length)return controls+notices
  if(meal.cooks>1)return controls+teamTimeline(plan,dishes,at,date,notices)
  const day=d=>clockDate(d)===clockDate(serve)?'':dayLabel(d)+' · '
  const dishNo=r=>dishes.indexOf(r)+1
  const complete=meal.doneDate===date?events.filter(s=>taskDone(s,date)).length:0
  let prior=''
  return controls+`<div class="meal-layout dinner">
    <aside><div class="kicker"><i></i>${t('预计开始','Start cooking')}</div>
      <div class="start-time">${day(at(start))}${clockTime(at(start))}</div>
      <div class="duration">${durationLabel(-start)} · ${t('家庭厨房 · 一人操作','One home cook')} · ${t('预计','Estimate')}</div>
      ${plan.excluded.length||steps.some(s=>s.advance)?`<button data-jump=".run-sheet" class="late">${t('先查看提前准备或未排程的菜品','Review advance prep or unscheduled dishes')} ↓</button>`:''}
      <button class="next-task primary" ${complete===events.length?'disabled':''}>${t('下一项待办','Next unchecked task')}${icon('ArrowRight',16)}</button>
      ${!asap&&at(start)<now-60000?`<p class="late">${t('计划开始时间已过，可调整上菜时间或选择「立即开做」。','The planned start has passed. Change the serving time or choose ASAP.')}</p>`:''}
      <h3>${t('预计完成','Ready by dish')}</h3>
      ${dishes.map(r=>{
        const last=steps.filter(s=>s.r===r).at(-1)
        return last?`<div class="ready"><b>${dishNo(r)}</b>${gearTitle(r)}<time>${day(at(last.end))}${clockTime(at(last.end))}</time></div>`:''
      }).join('')}
      <details class="method"><summary>${t('如何排程','How timing works')}</summary>
        <p>${t('按一人在家做饭的速度估算，计入取料、称量和刀工。按所选锅具数量安排，其他主要锅具各算一件。每次备锅留 '+setupMinutes+' 分钟。','The estimate includes gathering, measuring and cutting for one home cook. It uses your cookware counts, one of each other main vessel and '+setupMinutes+' minutes per cookware setup.')}</p>
        <p>${t('切配、擀皮和包馅按份量调整。原方的火候和计时保持不变。等待时穿插其他任务，前后各留 1 分钟。','Cutting, rolling and filling adjust to portions. Recipe heat and timers stay the same. Other tasks can fit into waits with a minute to switch at either end.')}</p>
      </details>
    </aside>
    <section class="run-sheet">${notices}
      <div class="row"><h2>${t('烹饪时间表','Cooking timeline')}</h2><span class="counter" id="tasks-done">${complete} / ${events.length}</span></div>
      <progress id="task-progress" value="${complete}" max="${events.length}"></progress>
      <p class="muted">${t('时间格为预计操作时段。按原步骤掌握实际火候和时长，留在厨房照看炉灶。','Times are estimates. Follow the recipe’s cooking times and stay with the stove.')}</p>
      ${events.map(s=>{
        const d=at(s.start)
        const heading=clockDate(d)!==prior?`<h3 class="date-rule">${dayLabel(d)}</h3>`:''
        prior=clockDate(d)
        return heading+timeRow(s,at,dishNo(s.r),date)
      }).join('')}
      <div class="service"><time>${prior===clockDate(serve)?'':dayLabel(serve)+' · '}${clockTime(serve)}</time>${asap?t('全部完成','All dishes ready'):t('上菜','Serve the meal')}</div>
      <button id="reset-tasks" class="reset">${icon('RotateCcw',14)}${t('清空时间表勾选','Clear timeline checks')}</button>
    </section>
  </div>`
}


document.addEventListener('change',event=>{
  const input=event.target,d=input.dataset
  if(d.task){
    const date=$('#dinner-date').value
    if(meal.doneDate!==date){meal.doneDate=date;meal.done={}}
    if(input.checked)meal.done[d.task]=roomName()||true
    else delete meal.done[d.task]
    if(kitchen){
      persistMeal()
      refreshRoomChecks()
      return
    }
    if(meal.cooks>1){
      persistMeal()
      refreshTeam()
      return
    }
    const progress=$('#task-progress')
    progress.value=document.querySelectorAll('[data-task]:checked').length
    $('#tasks-done').textContent=progress.value+' / '+progress.max
    $('.next-task').disabled=progress.value===progress.max
    persistMeal()
    return
  }
  if(d.extra!==undefined){
    const n=input.valueAsNumber
    if(!input.checkValidity()||!Number.isInteger(n)){input.value=input.defaultValue;return}
    meal.extra[d.id]??={}
    meal.extra[d.id][d.extra]=n
    const dialog=input.closest('#task-detail')
    const row=dialog?$(`[data-row="${dialog.dataset.key}"]`):input.closest('[data-row]')
    const y=row.getBoundingClientRect().top
    updateMeal()
    const selector=`[data-row="${row.dataset.row}"]`
    if(!$(selector)){cookFilter='all';updateMeal()}
    const target=$(selector)
    window.scrollBy(0,target.getBoundingClientRect().top-y)
    if(dialog)openTask(row.dataset.row)
    else target.querySelector('.task-meta summary').focus({preventScroll:true})
    return
  }
  if(!input.closest('.plan-controls'))return
  if(!input.checkValidity()){input.value=input.defaultValue;return}
  if(input.id==='serve-at')meal.serve=input.value
  if(input.id==='dinner-date')meal.dinnerDate=input.value
  if(input.id==='cooks'){
    meal.cooks=Number(input.value)
    cookFilter='all'
    for(const map of [meal.owners,meal.leads])
      for(const id of Object.keys(map))if(map[id]>=meal.cooks)delete map[id]
  }
  if(['burners','woks','pots','pans'].includes(input.id))meal[input.id]=Number(input.value)
  if(input.id==='folded')meal.folded=input.value==='1'
  updateMeal()
  if(input.id==='cooks'&&$('.team-settings'))$('.team-settings').open=true
  $('#'+input.id).focus({preventScroll:true})
})
document.addEventListener('click',event=>{
  const btn=event.target.closest('button')
  if(!btn)return
  if(btn.classList.contains('next-task')){
    if(meal.cooks>1)return focusTask(nextTeamTask())
    const task=$('[data-task]:not(:checked)')
    task.closest('.time-row').scrollIntoView({block:'start'})
    task.focus({preventScroll:true})
  }
  if(btn.dataset.timing||btn.hasAttribute('data-start-now')){
    if(btn.getAttribute('aria-pressed')==='true')return
    // Anchor once for the whole room. Replanning changes the finish, never the start.
    meal.asapStart=btn.dataset.timing==='together'?0:Math.floor(Date.now()/60000)*60000
    if(meal.asapStart&&!meal.dinnerDate)meal.dinnerDate=clockDate(new Date(meal.asapStart))
    updateMeal()
    $(btn.dataset.timing?`[data-timing="${btn.dataset.timing}"]`:'[data-start-now]')?.focus({preventScroll:true})
  }
  if(btn.id==='reset-tasks'){
    meal.done={}
    updateMeal()
  }
})
