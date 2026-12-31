function mealTabs(view=''){
  return `<div class="meal-tabs">${[['','采购与份量','Shopping','ClipboardList'],['timeline','烹饪时间表','Timeline','Clock3'],['tools','厨具','Cookware','CookingPot']].map(([key,z,e,ic])=>
    `<a href="#meal${key?'/'+key:''}" ${view===key?'aria-current="page"':''}>${icon(ic,17)}${t(z,e)}</a>`).join('')}</div>`
}
function gearNames(keys){
  return keys.map(k=>t(...kitchenTools[k])).join(' · ')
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
  return `<a class="gear-dish" href="#dish/${r.id}">${thumbnail?picture(r):''}<span>${pair([r.z,r.e])}${r.variant?pair(r.variant,'variant'):''}</span></a>`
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
function planControls(dishes,start,date){
  return `<div class="plan-controls">
    <label>${t('用餐日期','Dinner date')}<input type="date" id="dinner-date" value="${date}" required></label>
    <label>${t('上菜时间','Serve at')}<input type="time" id="serve-at" value="${meal.serve}" required></label>
    <label>${t('炉头数','Burners')}<select id="burners">${[1,2,3,4].map(n=>`<option ${n===meal.burners?'selected':''}>${n}</option>`).join('')}</select></label>
    ${dishes.some(r=>r.id==='T7qONDNQ7WQ')?`<label>${t('葱油饼做法','Pancake style')}<select id="folded"><option value="0">${t('葱油卷饼','Scallion oil roll')}</option><option value="1" ${meal.folded?'selected':''}>${t('黄油叠饼','Butter folds')}</option></select></label>`:''}
    ${start?`<button class="line" data-start-now="${-start}">${icon('Clock3',16)}${t('改为现在开始','Start now')}</button>`:''}
  </div>`
}
function planNotes(plan,dishes){
  const reminders=plan.steps.filter(s=>s.advance)
  const large=dishes.filter(r=>portionFactor(r)>1)
  return `${plan.excluded.length?`<div class="gap"><strong>${t('未排入时间表','Not scheduled')}</strong>
    ${plan.excluded.map(r=>`<p><a href="#dish/${r.id}">${esc(editionTitle(r))}</a> · ${referenceOnly(r)?t('仅供技法参考，查看安全提示','Reference only. See safety guidance.'):t('做法不全，请对照原片单独安排','Incomplete method. Check the episode and time separately.')}</p>`).join('')}</div>`:''}
    ${reminders.length?`<div class="gap"><strong>${t('提前准备 · 未计入起始时间','Prepare ahead · outside the clock estimate')}</strong>
      ${reminders.map(s=>`<details open><summary>${esc(editionTitle(s.r))} · ${t('步骤 ','Step ')}${s.i+1}</summary>${pair(s.r.s[s.i])}${taskImages(taskGuide(s.r,s.i,'advance'))}</details>`).join('')}</div>`:''}
    ${large.length?`<p class="notice scaled-note">${t('超过原方份量，若需分批请在对应步骤增加时间。','More than one original batch. Add time to affected steps if cooking in batches.')} ${large.map(r=>esc(t(r.z,r.e))).join(' · ')}</p>`:''}`
}
// Keep both languages on the same action, even when punctuation differs.
function splitWait([zh,en],after){
  if(after){
    const a=zh.indexOf(after[0]),b=en.indexOf(after[1])
    if(a>0&&b>0)return [
      [zh.slice(0,a).replace(/[，。]?$/,'。'),en.slice(0,b).replace(/[.,]? (?:and |then )?$/,'.')],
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
  return phase==='return'?t('回到','Return to ')+label:label
}
function taskGuide(r,i,phase){
  if(phase==='setup'){
    const tools=cookwareFor(r)[i].tools.filter(k=>heatTools.has(k))
    const rows=tools.map(k=>['tool-'+k,null,...kitchenTools[k],...setupText,vesselArt[k]])
    return {r,i,rows,phase,text:setupText}
  }
  const timing=timedImages[r.id+'/'+i]
  const overview=phase==='return'&&!timing?.return
  const choice=overview?timing?.start:timing?.[phase]
  const items=findVisuals(r,i)
  let rows=items
  if(choice)rows=choice.map(k=>typeof k==='number'?items[k]:techniqueByKey.get(k))
  else if(phase==='advance'&&/泡|浸/.test(r.s[i][0]))rows=[techniqueByKey.get('soak')]
  const parts=phase!=='advance'&&timing?.return&&splitWait(r.s[i],timing.after)
  return {r,i,rows,phase,text:parts?parts[phase==='start'?0:1]:r.s[i],split:!!parts,overview}
}
function taskImages({r,i,phase,rows,overview}){
  return `<div class="visuals" data-for-step="${i}" data-recipe="${r.id}" data-phase="${phase}">
    ${overview?`<small class="muted">${t('整步图解','Whole step overview')}</small>`:''}
    ${rows.map((row,n)=>visualTile(row,n,r,i)).join('')}</div>`
}
function timeRow(s,at,number,date){
  const {r,i,phase,wait}=s
  const setup=phase==='setup',begin=phase==='start'
  const key=r.id+'/'+i+'/'+phase
  const checked=meal.doneDate===date&&meal.done[key]
  const name=t(r.z,r.e)
  const heading=taskHeading(phase,i)
  const when=at(s.end+wait)
  const guide=taskGuide(r,i,phase)
  const step=pair(guide.text)
  const station=s.station?t('炉头 '+s.station,'Burner '+s.station):''
  return `<div class="time-row ${phase}" data-row="${key}">
    <label><input type="checkbox" data-task="${key}" aria-label="${esc(name+' · '+heading)}" ${checked?'checked':''}></label>
    <div class="slot"><time>${clockTime(at(s.start))}</time><small>${durationLabel(s.end-s.start)}</small></div>
    <div class="work">
      <div class="task-head"><a href="#dish/${r.id}/${i+1}"><b>${number}</b> ${esc(name)}</a><span>${heading}</span></div>
      <div class="task-body">
        <div>
          ${setup?`<p>${step}</p>`:begin?`${s.advance?`<strong>${t('完成提前准备后再做本步剩余操作。','Do only the work remaining after advance prep.')}</strong>`:''}${step}`:guide.split?step:
            `<details open><summary>${t('等候结束，完成本步后续操作','Wait over. Finish the remaining actions in this step.')}</summary>${step}</details>`}
          ${begin&&wait?`<div class="waiting">${icon('Clock3',15)}<span>${t('预计等候','Wait')} ${durationLabel(wait)} · ${clockTime(at(s.end))} – ${clockDate(when)===clockDate(at(s.start))?'':dayLabel(when)+' '}${clockTime(when)}${s.finish?t(' 回来处理',' · return then'):''}</span></div>`:''}
          <div class="task-meta"><span>${[station,gearNames(setup?s.resources:s.tools)].filter(Boolean).join(' · ')}</span>
            ${begin?`<details><summary>${s.added?'+'+durationLabel(s.added):t('增加时间','Add time')}</summary>
              <label>${t('额外操作时间（分钟）','Extra hands-on minutes')}<input type="number" min="0" max="1440" step="1" value="${s.added}" data-extra="${i}" data-id="${r.id}"></label></details>`:''}
          </div>
        </div>
        ${taskImages(guide)}
      </div>
    </div>
  </div>`
}
function timeline(dishes){
  const plan=dinnerPlan(dishes,meal.burners,meal.extra,meal.folded)
  const {start,steps,events}=plan
  const now=new Date(),date=meal.dinnerDate||clockDate(now)
  const serve=new Date(date+'T'+meal.serve)
  const at=m=>new Date(serve.getTime()+m*60000)
  const controls=planControls(dishes,start,date)
  const notices=planNotes(plan,dishes)
  if(!events.length)return controls+notices
  const day=d=>clockDate(d)===date?'':dayLabel(d)+' · '
  const dishNo=r=>dishes.indexOf(r)+1
  const complete=meal.doneDate===date?events.filter(s=>meal.done[s.r.id+'/'+s.i+'/'+s.phase]).length:0
  let prior=''
  return controls+`<div class="meal-layout dinner">
    <aside><div class="kicker"><i></i>${t('预计开始','Start cooking')}</div>
      <div class="start-time">${day(at(start))}${clockTime(at(start))}</div>
      <div class="duration">${durationLabel(-start)} · ${t('一人操作','One cook')} · ${t('预计','Estimate')}</div>
      ${plan.excluded.length||steps.some(s=>s.advance)?`<button data-jump=".run-sheet" class="late">${t('先查看提前准备或未排程的菜品','Review advance prep or unscheduled dishes')} ↓</button>`:''}
      <button class="next-task primary" ${complete===events.length?'disabled':''}>${t('下一项待办','Next unchecked task')}${icon('ArrowRight',16)}</button>
      ${at(start)<now-60000?`<p class="late">${t('计划开始时间已过。点“改为现在开始”可推算新的上菜时间。','The planned start has passed. Use Start now to shift dinner to the next available time.')}</p>`:''}
      <h3>${t('预计完成','Ready by dish')}</h3>
      ${dishes.map(r=>{
        const last=steps.filter(s=>s.r===r).at(-1)
        return last?`<div class="ready"><b>${dishNo(r)}</b>${gearTitle(r)}<time>${day(at(last.end))}${clockTime(at(last.end))}</time></div>`:''
      }).join('')}
      <p class="muted">${t('提前做好的热菜保持在60°C以上，冷菜保持在4°C以下。','Keep finished hot dishes at 60°C or above and cold dishes at 4°C or below.')} ${external('https://www.fda.gov/food/buy-store-serve-safe-food/serving-safe-buffets','FDA')}</p>
      <details class="method"><summary>${t('如何排程','How timing works')}</summary>
        <p>${t('用每道菜的本版步骤倒排。每种主要锅具按一件、每步按顺序用一个炉头估算。每道热菜留两分钟备锅。小工具和保温设备另备。','The plan counts backward from serving. It assumes one of each main vessel, one burner per stove step and two minutes for setup per heated sequence. Have extra utensils and holding equipment ready.')}</p>
        <p>${t('按明示时间和操作估算，只在部分等待期间穿插别的工作。遇到多种做法请核对排程所列锅具。用量变化不直接改变火候和时间。调整时间会重排整个菜单。','Time blocks include estimated work and stated durations. Other tasks can fit into selected waits. For alternatives, check which vessel is listed. Servings do not multiply cooking times. Adding time reschedules the meal.')}</p>
      </details>
    </aside>
    <section class="run-sheet">${notices}
      <div class="row"><h2>${t('烹饪时间表','Cooking timeline')}</h2><span class="counter" id="tasks-done">${complete} / ${events.length}</span></div>
      <progress id="task-progress" value="${complete}" max="${events.length}"></progress>
      <p class="muted">${t('时间格为预计操作时段。按原步骤掌握实际火候和时长，留在厨房照看炉灶。用量见各菜的调整清单。','Times are planning estimates. Follow the recipe for actual cooking durations, stay with the stove and use each dish’s adjusted quantities.')}</p>
      <p class="muted visual-notice">${icon('Search',15)}${t('点图放大。AI 步骤图对应所选版本，技法图解仅示意操作。','Tap to enlarge. AI images show the selected recipe. Diagrams illustrate technique.')}</p>
      ${events.map(s=>{
        const d=at(s.start)
        const heading=clockDate(d)!==prior?`<h3 class="date-rule">${dayLabel(d)}</h3>`:''
        prior=clockDate(d)
        return heading+timeRow(s,at,dishNo(s.r),date)
      }).join('')}
      <div class="service"><time>${prior===date?'':dayLabel(serve)+' · '}${meal.serve}</time>${t('上菜','Serve the meal')}</div>
      <button id="reset-tasks" class="reset">${icon('RotateCcw',14)}${t('清空时间表勾选','Clear timeline checks')}</button>
    </section>
  </div>`
}


document.addEventListener('change',event=>{
  const input=event.target,d=input.dataset
  if(d.task){
    const date=$('#dinner-date').value
    if(meal.doneDate!==date){meal.doneDate=date;meal.done={}}
    if(input.checked)meal.done[d.task]=true
    else delete meal.done[d.task]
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
    const row=input.closest('[data-row]')
    const y=row.getBoundingClientRect().top
    updateMeal()
    const target=$(`[data-row="${row.dataset.row}"]`)
    window.scrollBy(0,target.getBoundingClientRect().top-y)
    target.querySelector('summary').focus({preventScroll:true})
    return
  }
  if(!input.closest('.plan-controls'))return
  if(!input.checkValidity()){input.value=input.defaultValue;return}
  if(input.id==='serve-at')meal.serve=input.value
  if(input.id==='dinner-date')meal.dinnerDate=input.value
  if(input.id==='burners')meal.burners=Number(input.value)
  if(input.id==='folded')meal.folded=input.value==='1'
  updateMeal()
  $('#'+input.id).focus({preventScroll:true})
})
document.addEventListener('click',event=>{
  const btn=event.target.closest('button')
  if(!btn)return
  if(btn.classList.contains('next-task')){
    const task=$('[data-task]:not(:checked)')
    task.closest('.time-row').scrollIntoView({block:'start'})
    task.focus({preventScroll:true})
  }
  if(btn.dataset.startNow){
    const end=new Date((Math.ceil(Date.now()/60000)+Number(btn.dataset.startNow))*60000)
    meal.serve=clockTime(end)
    meal.dinnerDate=clockDate(end)
    updateMeal()
  }
  if(btn.id==='reset-tasks'){
    meal.done={}
    updateMeal()
  }
})
