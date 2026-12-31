function mealButton(r,compact=false){
  if(!r.i.length)return ''
  const added=meal.ids.includes(r.id)
  const text=added?t('移出菜单','Remove from meal'):t('加入菜单','Add to meal')
  return `<button class="meal-add ${compact?'mini':'line'}" data-meal="${r.id}" aria-pressed="${added}" aria-label="${esc(text+' · '+editionTitle(r))}" title="${esc(text)}">${icon(added?'Check':'Plus',17)}${compact?`<span>${added?t('已加入','In meal'):text}</span>`:text}</button>`
}
function portionCounter(key,n,name,min=1){
  return `<div class="portion-count"><button data-adjust="-1" aria-label="${t('减少','Decrease')} ${esc(name)}" ${n===min?'disabled':''}>${icon('Minus',16)}</button>
    <input type="number" inputmode="numeric" data-count="${key}" aria-label="${esc(name)}" min="${min}" step="1" value="${n}">
    <button data-adjust="1" aria-label="${t('增加','Increase')} ${esc(name)}">${icon('Plus',16)}</button></div>`
}
function dinerControls(r){
  const id=r?.id??'all',scope=r?editionTitle(r):t('全部菜品','All dishes')
  const counts=dinerCounts(id),{adults,kids}=counts
  const total=adultPortions(counts)
  return `<div class="diners">
    <div class="row"><b>${t('成人','Adults')}</b>${portionCounter(id,adults,t('成人','Adults')+' · '+scope,kids?0:1)}</div>
    <div class="row"><b>${t('儿童','Kids')} <small>${t('每人半份','½ each')}</small></b>${portionCounter('kids:'+id,kids,t('儿童','Kids')+' · '+scope,adults?0:1)}</div>
    ${kids?`<div class="portion-total">${t('约合 '+total+' 份成人餐量','≈ '+total+(total===1?' adult portion':' adult portions'))}</div>`:''}
  </div>`
}
function yieldOf(r){return meal.yield[r.id] || baseServings(r)}
function portionLine(r){
  const n=yieldOf(r)
  const factor=portionFactor(r)
  return t((meal.yield[r.id]?'原方':'原方估计')+n+'人份',(meal.yield[r.id]?'Batch serves ':'Est. batch serves ')+n)+' · ×'+Number(factor.toPrecision(3))
}
function portionPanel(r){
  return `<div class="portion-panel">
    ${dinerControls(r)}
    <details><summary>${portionLine(r)}</summary>
      <div class="row"><span>${t('原方成人份数','Original yield')}</span>${portionCounter('base-'+r.id,yieldOf(r),t('原方成人份数','Original adult portions'))}</div>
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
const shopLabels={buy:['我来买','Will buy'],have:['已有','Already have']}
function shoppingClaim(row){
  const entry=meal.checks[row.key]
  if(entry===row.check)return {status:'have'}
  if(entry?.check===row.check&&Object.hasOwn(shopLabels,entry.status))return entry
}
function shoppingByline(row,claim){
  if(claim?.by)return claim.by+' · '+t(...shopLabels[claim.status])
  const n=row.parts.length
  return t(n+' 项',n===1?'1 entry':n+' entries')
}
function shoppingTotals(rows){
  const claims=rows.map(shoppingClaim)
  const have=claims.filter(c=>c?.status==='have').length
  const buy=claims.filter(c=>c?.status==='buy').length
  const open=rows.length-have-buy
  return `<div class="row"><h2>${t('合并采购单','Shopping list')}</h2><span class="counter">${have} / ${rows.length}</span></div>
    ${rows.length?`<progress aria-label="${t('已有食材','Ingredients on hand')}" value="${have}" max="${rows.length}"></progress>
      <div class="shop-counts"><span>${t('已有','Already have')} · ${have}</span><span>${t('待购买','Will buy')} · ${buy}</span><span>${t('未认领','Unclaimed')} · ${open}</span></div>`:''}`
}
function shoppingRow(row,i){
  const {key,z,e,amount,parts}=row
  const claim=shoppingClaim(row)
  const notes=[parts.some(p=>p.origin==='estimate')?t('含估算','Estimated'):'',amount[2]?t('需核对','Check amounts'):''].filter(Boolean)
  return `<div class="shopping-row">
    <details data-item="${esc(key)}"><summary><span>${pair([z,e])}<small data-shop-by>${esc(shoppingByline(row,claim))}</small></span>
      <strong>${amountText(amount)}${notes.length?`<small>${notes.join(' · ')}</small>`:''}</strong>${icon('ChevronDown',16)}</summary>
      ${parts.map(part=>`<div class="breakdown"><a href="#dish/${part.r.id}">${esc(editionTitle(part.r))}<small>${esc(t(...part.r.i[part.i]))}</small></a><button class="amt" data-amount="${part.i}" data-recipe="${part.r.id}">${amountText(scaledAmounts([part]))}<small>${amountTag(part)||t('编辑','Edit')}</small></button></div>`).join('')}
    </details>
    <div class="shop-options" role="group" aria-label="${esc(t(z,e))}">
      ${Object.entries(shopLabels).map(([status,label])=>`<label><input data-shop="${i}" data-status="${status}" type="checkbox" aria-label="${esc(t(...label)+' · '+t(z,e))}" ${claim?.status===status?'checked':''}>${t(...label)}</label>`).join('')}
    </div></div>`
}
// Keep expanded amounts, focus and scroll positions intact on live updates.
function refreshShopping(){
  const totals=$('#shop-totals')
  if(!totals)return
  const rows=shoppingList()
  totals.innerHTML=shoppingTotals(rows)
  const byKey=new Map(rows.map(row=>[row.key,row]))
  for(const item of document.querySelectorAll('.shop [data-item]')){
    const row=byKey.get(item.dataset.item)
    if(!row)continue
    const claim=shoppingClaim(row)
    item.querySelector('[data-shop-by]').textContent=shoppingByline(row,claim)
    for(const input of item.parentElement.querySelectorAll('[data-shop]'))
      input.checked=claim?.status===input.dataset.status
  }
  const reset=$('.shop [data-action="unshop"]')
  if(reset)reset.hidden=!rows.some(shoppingClaim)
}
function renderPlan(){
  const view=location.hash.split('/')[1]
  const dishes=meal.ids.map(id=>byId.get(id))
  const heading=`<section class="intro plan-heading"><div class="kicker"><i></i>${t('备餐','Meal planner')}</div>
    <div class="row"><h1>${t('我的菜单','My meal')}</h1><a href="#recipes" class="line">${icon('Plus',16)}${t('选菜','Add dishes')}</a></div>
    ${dishes.length?`<ul class="menu-dishes" aria-label="${t('已选菜品','Selected dishes')}">
      ${dishes.map(r=>`<li>${gearTitle(r,true)}</li>`).join('')}
    </ul>`:''}
    ${roomBar()}
    ${dishes.length||view==='timeline'?mealTabs(view):''}</section>`
  document.title=t('我的菜单','My meal')+' · '+siteTitle
  if(view==='timeline'||dishes.length&&view==='tools'){
    $('#main').innerHTML=heading+(view==='timeline'?timeline(dishes):equipmentList(dishes))
    if(kitchen){roomStatus();refreshRoomChecks()}
    return
  }
  const rows=shoppingList()
  $('#main').innerHTML=heading+`
    <div class="meal-layout"><aside>
      <h2>${t('用餐人数','Servings')}</h2>
      ${dinerControls()}
      <p class="muted">${t('人数适用于每道菜，可按食量逐道调整。','Counts apply to each dish. Adjust individual dishes for appetite.')}</p>
      ${meal.ids.map(id=>{
        const r=byId.get(id)
        return `<div class="plan-dish">
          <div class="row"><a href="#dish/${id}">${picture(r)}<span>${pair([r.z,r.e])}${mealByline(r)}</span></a>
          <button data-meal="${id}" aria-label="${esc(t('移出菜单','Remove')+' · '+editionTitle(r))}">${icon('X')}</button></div>
          ${dinerControls(r)}
          <small>${portionLine(r)}</small>
          ${dishTools(r,true)}
        </div>`
      }).join('')}
    </aside><section class="shop">
      <div id="shop-totals" aria-live="polite">${shoppingTotals(rows)}</div>
      ${rows.length?`
        <p class="muted">${t('展开食材可按菜品查看和修改用量。单位不能换算时分列。“需核对”表示有用量未计入合计。','Expand an ingredient to see or edit each dish’s share. Incompatible units are listed separately. “Check amounts” flags quantities excluded from the total.')}</p>
        ${meal.ids.some(id=>byId.get(id).rating.score===null)?`<p class="notice scaled-note">${t('菜单中有资料不全的版本，请对照原片补全食材。','Your meal includes incomplete versions. Check their episodes for missing ingredients.')}</p>`:''}
        ${rows.map(shoppingRow).join('')}
        ${roomName()?'':`<button class="reset" data-action="unshop" ${rows.some(shoppingClaim)?'':'hidden'}>${icon('RotateCcw',14)}${t('清空勾选','Clear checks')}</button>`}`:
        `<div class="empty">${icon('ClipboardList',40)}<h3>${t('还没选菜','No dishes yet')}</h3><p>${t('点击菜品旁的加号，合并食材、查看厨具并安排烹饪时间。','Add dishes with the plus button to plan cooking times, cookware and shopping.')}</p><a class="primary" href="#recipes">${t('浏览食谱','Browse recipes')}${icon('ArrowRight')}</a></div>`}
    </section></div>`
  roomStatus()
}

function updateMeal(){
  persistMeal()
  if(selected){
    ingredients()
    for(const label of document.querySelectorAll('.directions [data-allowance]'))
      label.querySelector('span').textContent=stepAllowance(selected,Number(label.dataset.allowance))
  }else if(page==='meal'){
    const expanded=new Set([...document.querySelectorAll('[data-item][open]')].map(el=>el.dataset.item))
    renderPlan()
    for(const el of document.querySelectorAll('[data-item]'))el.open=expanded.has(el.dataset.item)
  }
}
function changeCount(input,n){
  if(!Number.isSafeInteger(n)||n<Number(input.min)){input.value=input.defaultValue;return}
  const k=input.dataset.count
  if(k.startsWith('base-'))meal.yield[k.slice(5)]=n
  else if(k.startsWith('kids:'))setDinerCount(k.slice(5),'kids',n)
  else setDinerCount(k,'adults',n)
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
  if(d.amount!==undefined)editAmount(byId.get(d.recipe),+d.amount)
  if(d.action==='unshop'&&!roomName()){meal.checks={};updateMeal()}
})
document.addEventListener('change',event=>{
  const input=event.target
  if(input.dataset.count)changeCount(input,input.valueAsNumber)
  if(input.dataset.shop!==undefined){
    const key=input.closest('.shopping-row').querySelector('[data-item]').dataset.item
    const row=shoppingList().find(r=>r.key===key)
    if(!row)return
    if(input.checked)meal.checks[key]={check:row.check,status:input.dataset.status,by:roomName()}
    else delete meal.checks[key]
    persistMeal()
    refreshShopping()
  }
})
