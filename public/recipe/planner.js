function mealButton(r,compact=false){
  if(!r.i.length)return ''
  const added=meal.ids.includes(r.id)
  const text=added?t('移出菜单','Remove from meal'):t('加入菜单','Add to meal')
  return `<button class="meal-add ${compact?'mini':'line'}" data-meal="${r.id}" aria-pressed="${added}" aria-label="${esc(text+' · '+editionTitle(r))}" title="${esc(text)}">${icon(added?'Check':'Plus',17)}${compact?`<span>${added?t('已加入','In meal'):text}</span>`:text}</button>`
}
function adultCounter(key,n,name){
  return `<div class="adult-count"><button data-adjust="-1" aria-label="${t('减少','Decrease')} ${esc(name)}" ${n===1?'disabled':''}>${icon('Minus',16)}</button>
    <input type="number" inputmode="numeric" data-count="${key}" aria-label="${esc(name)}" min="1" step="1" value="${n}">
    <button data-adjust="1" aria-label="${t('增加','Increase')} ${esc(name)}">${icon('Plus',16)}</button></div>`
}
function yieldOf(r){return meal.yield[r.id] || baseServings(r)}
function portionLine(r){
  const n=yieldOf(r)
  const factor=portionFactor(r)
  const share=meal.ids.includes(r.id)&&meal.shared&&meal.ids.length>1?t('均分 · ','Shared · '):''
  return share+t((meal.yield[r.id]?'原方':'原方估计')+n+'人份',(meal.yield[r.id]?'Batch serves ':'Est. batch serves ')+n)+' · ×'+Number(factor.toPrecision(3))
}
function portionPanel(r){
  return `<div class="portion-panel">
    <div class="row"><b>${t('用餐人数','Adults')}</b>${adultCounter(r.id,portionCount(r),t('用餐人数','Adults'))}</div>
    <details><summary>${portionLine(r)}</summary>
      <div class="row"><span>${t('原方人数','Original yield')}</span>${adultCounter('base-'+r.id,yieldOf(r),t('原方人数','Original yield'))}</div>
      <p>${t('原方人数为备餐估算，可按实际出品修改。常用成人主菜参考量为每人去骨肉约150–200克，带骨肉约250–300克。','Yields are estimates. For a main dish, a typical planning portion is about 150–200 g of boneless meat or 250–300 g bone-in per adult. Adjust the yield to fit your batch.')}</p>
      ${r.id==='BV1T5411W74R'?t('本期原方出12小碗，默认每位成人一碗。西瓜按带皮重量采购。','The episode yields 12 small bowls. Allow one per adult by default. Buy the watermelon by weight with the rind.'):''}
      ${r.id==='qXuAO6Jes_0'?t('本锅按每碗50克生猪肉、50克酱估算，面条按鲜面。','This batch assumes 50 g raw pork and 50 g pastes per bowl. The noodle estimate is for fresh noodles.'):''}
      <button data-revert-count="${r.id}">${t('恢复默认份量','Reset portions')}</button>
    </details>
    ${meal.ids.includes(r.id)?`<a href="#meal">${t('查看合并采购单','View combined list')}${icon('ArrowRight',15)}</a>
      <a href="#meal/timeline">${t('安排烹饪时间','Plan cooking times')}${icon('Clock3',15)}</a>`:''}
  </div>`
}
function amountText(amount){
  return amount[0]===amount[1]?esc(amount[0]):pair(amount)
}
function amountTag(part){
  if(part.origin==='estimate')return t('估算','Estimate')
  if(part.origin==='custom')return t('自定','Custom')
  if(part.origin==='unknown')return t('填写用量','Set amount')
  return ''
}
function ingredientRows(r){
  return r.i.map(([z,e],i)=>{
    const part=ingredientPart(r,i),amount=scaledAmounts([part])
    const info=amountTag(part)||(amount[2]?(amount[0]===part.a?t('原文未换算','Unscaled note'):t('另有未计用量','Partial total')):'')
    return `<div class="ingredient-line"><label class="ingredient"><input type="checkbox" data-ing="${i}" ${checked.includes(i)?'checked':''}>${pair([z,e])}</label>
      <button class="amt" data-amount="${i}" data-recipe="${r.id}" aria-label="${esc(t('修改用量','Edit quantity')+' · '+t(z,e)+' · '+t(...amount))}">
      ${part.origin==='unknown'?'':amountText(amount)}${info?`<small>${info}</small>`:''}</button></div>`
  }).join('')
}
function scaledNote(r){
  return `<p class="notice scaled-note">${t('以下保留原方用量。备料请看调整后的清单，时间、火候和刀工尺寸不随人数倍增。','Directions keep the original amounts. Use your adjusted ingredient list for quantities. Keep times, heat and cut sizes independent of the serving multiplier.')}</p>`
}
function shoppingRow(row,i){
  const {key,z,e,amount,parts}=row
  const purchased=meal.checks[key]===row.check
  const notes=[parts.some(p=>p.origin==='estimate')?t('含估算','Estimated'):'',amount[2]?t('需核对','Check amounts'):''].filter(Boolean)
  return `<div class="shopping-row">
    <label><input data-shop="${i}" type="checkbox" aria-label="${esc(t(z,e))}" ${purchased?'checked':''}></label>
    <details data-item="${esc(key)}"><summary><span>${pair([z,e])}<small>${t(parts.length+' 项',parts.length===1?'1 entry':parts.length+' entries')}</small></span>
      <strong>${amountText(amount)}${notes.length?`<small>${notes.join(' · ')}</small>`:''}</strong>${icon('ChevronDown',16)}</summary>
      ${parts.map(part=>`<div class="breakdown"><a href="#dish/${part.r.id}">${esc(editionTitle(part.r))}<small>${esc(t(...part.r.i[part.i]))}</small></a><button class="amt" data-amount="${part.i}" data-recipe="${part.r.id}">${amountText(scaledAmounts([part]))}<small>${amountTag(part)||t('编辑','Edit')}</small></button></div>`).join('')}
    </details></div>`
}
function renderPlan(){
  const view=location.hash.split('/')[1]
  const heading=`<section class="intro plan-heading"><div class="kicker"><i></i>${t('备餐','Meal planner')}</div>
    <div class="row"><h1>${t('我的菜单','My meal')}</h1><a href="#recipes" class="line">${icon('Plus',16)}${t('选菜','Add dishes')}</a></div>
    ${meal.ids.length?mealTabs(view):''}</section>`
  document.title=t('我的菜单','My meal')+' · '+siteTitle
  if(meal.ids.length&&(view==='timeline'||view==='tools')){
    const dishes=meal.ids.map(id=>byId.get(id))
    $('#main').innerHTML=heading+(view==='timeline'?timeline(dishes):equipmentList(dishes))
    return
  }
  const rows=shoppingList()
  const bought=rows.filter(r=>meal.checks[r.key]===r.check).length
  $('#main').innerHTML=heading+`
    <div class="meal-layout"><aside>
      <div class="row"><h2>${t('成人','Adults')}</h2>${adultCounter('all',meal.adults,t('全部菜品用餐人数','Adults for all dishes'))}</div>
      <p class="muted">${t('修改后统一设置所有菜的人数。','Changing this applies the count to every dish.')}</p>
      <div class="serving-mode">${[t('每道足量','Full portions'),t('一起分食','Share equally')].map((label,i)=>`<button data-mode="${i}" aria-pressed="${meal.shared===!!i}">${label}</button>`).join('')}</div>
      <p class="muted">${meal.shared&&meal.ids.length>1?t('一餐按菜数均分，每道做所选人数的 1/'+meal.ids.length+'。','Divide one meal equally. Each dish makes 1/'+meal.ids.length+' of its selected portions.'):t('每道菜都按所选人数做足份量。','Make a full portion of each dish for each adult.')}</p>
      ${meal.ids.map(id=>{
        const r=byId.get(id)
        return `<div class="plan-dish">
          <div class="row"><a href="#dish/${id}">${picture(r)}<span>${pair([r.z,r.e])}${r.variant?pair(r.variant,'variant'):''}</span></a>
          <button data-meal="${id}" aria-label="${esc(t('移出菜单','Remove')+' · '+editionTitle(r))}">${icon('X')}</button></div>
          <div class="row"><small>${portionLine(r)}</small>${adultCounter(id,portionCount(r),editionTitle(r))}</div>
          ${dishTools(r,true)}
        </div>`
      }).join('')}
    </aside><section class="shop">
      <div class="row"><h2>${t('合并采购单','Shopping list')}</h2><span class="counter">${bought} / ${rows.length}</span></div>
      ${rows.length?`<progress value="${bought}" max="${rows.length}"></progress>
        <p class="muted">${t('展开食材可按菜品查看和修改用量。单位不能换算时分列。“需核对”表示有用量未计入合计。','Expand an ingredient to see or edit each dish’s share. Incompatible units are listed separately. “Check amounts” flags quantities excluded from the total.')}</p>
        ${meal.ids.some(id=>byId.get(id).rating.score===null)?`<p class="notice scaled-note">${t('菜单中有资料不全的版本，请对照原片补全食材。','Your meal includes incomplete versions. Check their episodes for missing ingredients.')}</p>`:''}
        ${rows.map(shoppingRow).join('')}
        ${bought?action('unshop',icon('RotateCcw',14)+t('清空勾选','Clear checks'),'reset'):''}`:
        `<div class="empty">${icon('ClipboardList',40)}<h3>${t('还没选菜','No dishes yet')}</h3><p>${t('点击菜品旁的加号，合并食材、查看厨具并安排烹饪时间。','Add dishes with the plus button to plan cooking times, cookware and shopping.')}</p><a class="primary" href="#recipes">${t('浏览食谱','Browse recipes')}${icon('ArrowRight')}</a></div>`}
    </section></div>`
}

function updateMeal(){
  persistMeal()
  if(selected)ingredients()
  else if(page==='meal'){
    const expanded=new Set([...document.querySelectorAll('[data-item][open]')].map(el=>el.dataset.item))
    renderPlan()
    for(const el of document.querySelectorAll('[data-item]'))el.open=expanded.has(el.dataset.item)
  }
}
function changeCount(input,n){
  if(!Number.isSafeInteger(n)||n<1){input.value=input.defaultValue;return}
  const k=input.dataset.count
  if(k==='all'){
    meal.adults=n
    for(const id of meal.ids)delete meal.servings[id]
  }else if(k.startsWith('base-'))meal.yield[k.slice(5)]=n
  else meal.servings[k]=n
  updateMeal()
  const newInput=$(`[data-count="${k}"]`)
  if(k.startsWith('base-'))newInput.closest('details').open=true
  newInput.focus({preventScroll:true})
}
function editAmount(r,i){
  const dlg=$('#quantity-editor')
  const [z,e,a,b]=r.i[i],part=ingredientPart(r,i)
  const q=part.a&&readQuantity(part.a)
  const units=[...quantityUnits.keys()]
  const unit=q?.unit||'克'
  const number=q&&q.lo===q.hi?Number((q.lo*(part.origin==='estimate'?baseServings(r):1)).toPrecision(6)):''
  dlg.innerHTML=`<form>
    <div class="row"><h2 id="amount-title">${pair([z,e])}</h2><button type="button" data-cancel aria-label="${t('关闭','Close')}">${icon('X')}</button></div>
    <p class="muted">${esc(editionTitle(r))}</p>
    <p>${t('原方用量','Original amount')} · ${a?amountText([a,b||a]):t('未注明','Unspecified')}</p>
    <label>${t('自定原方用量（'+yieldOf(r)+'人份）','Your amount per original batch ('+yieldOf(r)+' adults)')}</label>
    <div class="row qty-entry"><input aria-label="${t('数量','Amount')}" type="number" name="qty" min="0" step="any" required value="${number}" placeholder="0">
      <select name="unit" aria-label="${t('单位','Unit')}">${units.map(u=>`<option value="${u}" ${unit===u?'selected':''}>${t(u,quantityUnits.get(u))}</option>`).join('')}</select></div>
    <p id="scaled-preview"></p>
    <div class="row"><button type="button" data-original>${t('恢复原用量','Restore default')}</button><button class="primary">${t('保存','Save')}</button></div>
  </form>`
  const form=dlg.querySelector('form')
  const change=value=>{
    meal.edits[r.id]??={}
    if(value)meal.edits[r.id][i]=value
    else delete meal.edits[r.id][i]
    dlg.close()
    updateMeal()
  }
  const amount=()=>({a:form.qty.value+form.unit.value,factor:portionFactor(r)})
  form.oninput=()=>{
    const num=form.qty.valueAsNumber
    form.qty.setCustomValidity(num<=0?t('请输入正数','Enter a positive amount'):'')
    $('#scaled-preview').innerHTML=num>0?t('本次用量','For this meal')+' · '+amountText(scaledAmounts([amount()])):''
  }
  form.oninput()
  form.onsubmit=e=>{e.preventDefault();change([amount().a,form.qty.value+' '+quantityUnits.get(form.unit.value)])}
  form.querySelector('[data-cancel]').onclick=()=>dlg.close()
  form.querySelector('[data-original]').onclick=()=>change()
  dlg.showModal()
}
document.addEventListener('click',event=>{
  const btn=event.target.closest('button')
  if(!btn)return
  const d=btn.dataset
  if(d.meal){
    const r=byId.get(d.meal),remove=meal.ids.includes(r.id)
    if(remove)meal.ids=meal.ids.filter(id=>id!==r.id)
    else meal.ids.push(r.id)
    header()
    updateMeal()
    if(page!=='meal'||selected)for(const el of document.querySelectorAll(`[data-meal="${r.id}"]`))el.outerHTML=mealButton(r,el.classList.contains('mini'))
    notify(remove?t('已移出菜单','Removed from meal'):t('已加入菜单','Added to meal'))
  }
  if(d.adjust){
    const input=btn.parentElement.querySelector('input')
    changeCount(input,input.valueAsNumber+Number(d.adjust))
  }
  if(d.revertCount){
    delete meal.servings[d.revertCount];delete meal.yield[d.revertCount];updateMeal()
  }
  if(d.mode!==undefined){meal.shared=!!Number(d.mode);updateMeal()}
  if(d.amount!==undefined)editAmount(byId.get(d.recipe),+d.amount)
  if(d.action==='unshop'){meal.checks={};updateMeal()}
})
document.addEventListener('change',event=>{
  const input=event.target
  if(input.dataset.count)changeCount(input,input.valueAsNumber)
  if(input.dataset.shop!==undefined){
    const row=shoppingList()[+input.dataset.shop]
    if(input.checked)meal.checks[row.key]=row.check
    else delete meal.checks[row.key]
    updateMeal()
    $(`[data-shop="${input.dataset.shop}"]`).focus({preventScroll:true})
  }
})
