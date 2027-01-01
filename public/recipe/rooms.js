// Only the plan is shared. Recipe browsing, preferences outside the meal,
// timers, saved recipes and the private shopping list stay on this device.
const roomEndpoint='https://sibozhou-cook-rooms.cook-room-service.workers.dev'
let kitchen=null
// The first header renders before DOMContentLoaded restores this tab's room.
let pendingRoom
try{
  pendingRoom=JSON.parse(sessionStorage.getItem('lfg.room'))
  if(pendingRoom&&pendingRoom.expires<=Date.now()){
    sessionStorage.removeItem('lfg.room')
    pendingRoom=null
  }
}catch{}
const roomName=()=>kitchen?.name||''
const sameRoomData=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function sharedMeal(){
  const {ids,adults,kids,burners,cooks,serve}=meal
  // A new room only imports active cooks. Inside it, temporarily hidden slots stay reserved.
  const slots=kitchen?Math.max(cooks,meal.cookNames.length,meal.cookRoles.length):cooks
  const result={ids,adults,kids,burners,cooks,serve,folded:!!meal.folded,
    dinnerDate:meal.dinnerDate||clockDate(new Date()),
    cookNames:Array.from({length:slots},(_,i)=>meal.cookNames[i]||''),
    cookRoles:Array.from({length:slots},(_,i)=>meal.cookRoles[i]||[])}
  for(const k of ['servings','edits','yield','extra','leads','owners'])
    result[k]=Object.fromEntries(Object.entries(meal[k]).filter(([id])=>ids.includes(id)))
  result.checks={}
  for(const row of shoppingList())if(shoppingClaim(row))result.checks[row.key]=meal.checks[row.key]
  result.doneDate=result.dinnerDate
  result.done=meal.doneDate===result.dinnerDate?
    Object.fromEntries(Object.entries(meal.done).filter(([key])=>ids.includes(key.split('/')[0]))):{}
  // Keep optional settings in wire order. Omission preserves legacy rooms, 0 or 1 resets.
  for(const k of ['asapStart','woks','pots','pans'])if(meal[k]!==undefined)result[k]=meal[k]
  return structuredClone(result)
}
// Rebase just this browser's pending edits on top of the latest room.
// Shopping claims and individual checks are atomic, even on a stale tab.
function mergeRoom(old,local,remote){
  const next=structuredClone(remote)
  for(const k of Object.keys(local)){
    if(sameRoomData(local[k],old[k]))continue
    if(k==='ids'){
      next.ids=remote.ids.filter(id=>!old.ids.includes(id)||local.ids.includes(id))
      for(const id of local.ids)if(!old.ids.includes(id)&&!next.ids.includes(id))next.ids.push(id)
    }else if(typeof local[k]==='object'){
      for(const id of new Set([...Object.keys(old[k]),...Object.keys(local[k])])){
        if(sameRoomData(old[k][id],local[k][id]))continue
        if((k==='checks'||k==='done')&&!sameRoomData(old[k][id],remote[k][id]))continue
        if(Object.hasOwn(local[k],id))next[k][id]=local[k][id]
        else delete next[k][id]
      }
    }else next[k]=local[k]
  }
  return next
}
function replaceMeal(value){
  for(const k of Object.keys(meal))delete meal[k]
  Object.assign(meal,structuredClone(value))
  if(cookFilter!=='all'&&cookFilter>=meal.cooks) cookFilter='all'
}
async function roomRequest(action,data){
  const res=await fetch(roomEndpoint+'/'+action,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data),signal:AbortSignal.timeout(15000),credentials:'omit',cache:'no-store'})
  if(!res.ok&&res.status!==409)throw new Error(String(res.status))
  const value=await res.json()
  if(value.meal.ids.some(id=>!byId.has(id)||byId.get(id).other))throw new Error('edition')
  return {...value,conflict:res.status===409}
}
function roomError(e){
  if(e.message==='410')return t('房间号无效或已过期。','Room not found or expired.')
  if(e.message==='429')return t('操作频繁，请稍后再试。','Too many attempts. Try again in a minute.')
  if(e.message==='edition')return t('菜谱版本不一致，请刷新网页。','This room uses a different recipe version. Refresh the page.')
  if(['413','422'].includes(e.message))return t('请检查份量和菜单大小。','Check your portions and menu size.')
  return t('暂时无法连接，请重试。','Cannot connect. Please try again.')
}
function roomStatus(){
  const el=$('#room-state')
  if(el&&kitchen){
    const {error,busy,socket}=kitchen
    el.textContent=error|| (busy?t('同步中','Syncing'):socket?.readyState===1?t('已连接','Live'):t('正在重连','Reconnecting'))
    el.dataset.live=!error&&socket?.readyState===1
  }
}
function roomActions(){
  if(kitchen||pendingRoom)return ''
  return `<div class="room-actions">
    <button data-room="create">${icon('Plus',16)}${t('创建房间','Create room')}</button>
    <button data-room="join">${t('加入房间','Join room')}${icon('ArrowRight',15)}</button>
  </div>`
}
function roomBar(){
  if(!kitchen)return ''
  const {name,code,expires}=kitchen
  const until=new Date(expires).toLocaleString(t('zh-CN','en-US'),{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})
  return `<div class="room-bar connected">
    <button data-room="copy" title="${t('复制房间号','Copy code')}">${t('房间','Room')} <b>${code}</b> <small>${t('复制','Copy')}</small></button>
    <span><button data-room="name" title="${t('更改姓名','Change name')}">${esc(name)}</button> · <span id="room-state" role="status"></span></span>
    <span>${t('到期时间 ','Expires ')}${until}</span>
    <button data-room="leave">${t('退出','Leave')}</button>
  </div>`
}
function refreshRoomChecks(){
  refreshShopping()
  const date=$('#dinner-date')?.value
  if(!date)return
  const inputs=[...document.querySelectorAll('[data-task]')]
  for(const el of inputs){
    const by=meal.doneDate===date&&meal.done[el.dataset.task]
    el.checked=!!by
    let label=el.closest('[data-row]').querySelector('[data-done-by]')
    if(typeof by==='string'){
      if(!label){
        label=document.createElement('span')
        label.dataset.doneBy=''
        el.closest('[data-row]').querySelector('.card-top,.task-head').append(label)
      }
      label.textContent='✓ '+by
    }else label?.remove()
  }
  if(meal.cooks>1){
    refreshTeam()
    const dlg=$('#task-detail[open]')
    if(dlg)dlg.querySelector('[data-toggle-task]').innerHTML=icon('Check',18)+
      (meal.doneDate===date&&meal.done[dlg.dataset.key]?t('取消勾选','Mark incomplete'):t('完成这项任务','Mark done'))
  }else if(inputs.length){
    const n=inputs.filter(el=>el.checked).length
    $('#task-progress').value=n
    $('#tasks-done').textContent=n+' / '+inputs.length
    $('.next-task').disabled=n===inputs.length
  }
}
function drawRoom(){
  header()
  if(selected){
    if(selected.i.length)ingredients()
    for(const label of document.querySelectorAll('.directions [data-allowance]'))
      label.querySelector('span').textContent=stepAllowance(selected,Number(label.dataset.allowance))
  }else if(page==='meal'){
    const opened=$('.team-settings')?.open
    const old=$('.team-board')
    const expanded=new Set([...document.querySelectorAll('[data-item][open]')].map(el=>el.dataset.item))
    const key=$('#task-detail[open]')?.dataset.key
    const pos=[old?.scrollLeft||0,old?.scrollTop||0]
    renderPlan()
    for(const el of document.querySelectorAll('[data-item]'))el.open=expanded.has(el.dataset.item)
    if(opened&&$('.team-settings'))$('.team-settings').open=true
    $('.team-board')?.scrollTo(...pos)
    if(key&&$('#task-detail')&&team.events.some(e=>taskKey(e)===key))openTask(key)
  }
  for(const el of document.querySelectorAll('[data-meal]'))
    el.outerHTML=mealButton(byId.get(el.dataset.meal),el.classList.contains('mini'))
}
function showRoomUpdates(){
  const r=kitchen
  if(!r||!r.redraw)return
  const active=document.activeElement
  // A count is committed on change, even while its dropdown keeps focus.
  const count=active.matches('.kitchen-counts select')&&active.id
  if($('#quantity-editor').open||$('#viewer').open||!count&&active.matches('input:not([type="checkbox"]),select'))return
  r.redraw=false
  drawRoom()
  if(count)$('#'+count)?.focus({preventScroll:true})
}
function applyRoomState(r,next){
  const changed=Object.keys({...meal,...next}).filter(key=>!sameRoomData(meal[key],next[key]))
  if(!changed.length)return
  replaceMeal(next)
  if(changed.every(key=>['done','checks','doneDate'].includes(key)))refreshRoomChecks()
  else {r.redraw=true;showRoomUpdates()}
}
function disconnectRoom(r){
  clearTimeout(r.expiry)
  clearTimeout(r.retry)
  clearTimeout(r.reconnect)
  r.socket?.close()
}
function leaveRoom(expired=false){
  const r=kitchen
  if(!r)return
  kitchen=null
  try{sessionStorage.removeItem('lfg.room')}catch{}
  disconnectRoom(r)
  cookFilter='all'
  replaceMeal(r.personal)
  $('#room-dialog')?.close()
  $('#quantity-editor').close()
  if($('#viewer').open)$('#viewer').close()
  drawRoom()
  if(expired)notify(t('房间已到期，已恢复个人菜单','Room expired. Your own menu is back.'))
}
async function syncKitchen(read=false){
  const r=kitchen
  if(!r)return
  if(read)r.read=true
  if(r.busy)return
  clearTimeout(r.retry)
  r.busy=true
  roomStatus()
  try{
    while(r===kitchen){
      const before=r.confirmed
      const sent=sharedMeal()
      const write=!sameRoomData(before,sent)
      if(!write&&!r.read)break
      r.read=false
      const data={code:r.code,token:r.token,revision:r.revision}
      if(write)data.meal=sent
      const result=await roomRequest(write?'write':'read',data)
      if(kitchen!==r)return
      r.confirmed=result.meal
      r.revision=result.revision
      r.error=''
      if(!write||result.conflict){
        const merged=mergeRoom(before,sharedMeal(),result.meal)
        applyRoomState(r,merged)
      }
    }
  }catch(e){
    if(r!==kitchen)return
    if(e.message==='410')return leaveRoom(true)
    r.error=roomError(e)
    if(['413','422'].includes(e.message))applyRoomState(r,r.confirmed)
    else r.retry=setTimeout(()=>syncKitchen(true),e.message==='429'?60000:5000)
  }finally{
    r.busy=false
    roomStatus()
  }
}
function watchKitchen(r){
  if(kitchen!==r)return
  const ws=new WebSocket(roomEndpoint.replace('https:','wss:')+'/live',['kitchen',r.code,r.token])
  r.socket=ws
  ws.onopen=()=>{r.backoff=1000;roomStatus()}
  ws.onmessage=e=>{if(kitchen===r&&Number(e.data)>r.revision)syncKitchen(true)}
  ws.onclose=e=>{
    if(kitchen!==r)return
    if(e.code===4001)return leaveRoom(true)
    roomStatus()
    r.reconnect=setTimeout(()=>{
      if(kitchen===r){syncKitchen(true);watchKitchen(r)}
    },r.backoff)
    r.backoff=Math.min(r.backoff*2,15000)
  }
}
function rememberCook(){
  const {code,token,expires,name}=kitchen
  const slot=meal.cookNames.indexOf(name)
  save('roomName',name)
  try{sessionStorage.setItem('lfg.room',JSON.stringify({code,token,expires,name,slot}))}catch{}
}
function renameCook(name){
  kitchen.name=name
  rememberCook()
  $('[data-room=name]').textContent=name
}
function enterRoom(data,name,code){
  const {token,revision,expires}=data
  const session={code:code||data.code,token,name,expires}
  const personal=structuredClone(meal)
  const r=kitchen={...session,revision,confirmed:data.meal,personal,backoff:1000}
  replaceMeal(data.meal)
  rememberCook()
  cookFilter='all'
  r.expiry=setTimeout(()=>{if(kitchen===r)leaveRoom(true)},Math.max(0,expires-Date.now()))
  drawRoom()
  watchKitchen(r)
}
function roomDialog(mode){
  if((mode==='create'||mode==='join')&&(kitchen||pendingRoom))return
  const dlg=$('#room-dialog'),joining=mode==='join',leaving=mode==='leave',rename=mode==='name'
  const title=rename?t('更改姓名','Change name'):joining?t('加入房间','Join room'):leaving?t('退出房间','Leave room'):t('创建房间','Create room')
  const name=roomName()||load('roomName','')
  dlg.innerHTML=`<form>
    <div class="row"><h2 id="room-title">${title}</h2>
      <button type="button" data-room="cancel" aria-label="${t('关闭','Close')}">${icon('X',22)}</button></div>
    <p>${rename?t('此设备会记住你的名字。','This device will remember your name.'):leaving?t('退出后会恢复个人菜单，其他人仍可继续。','Your own menu will return. Others can keep working in the room.'):
      joining?t('输入六位房间号，查看共享菜单、采购单和时间表。','Enter the six-digit code to open the shared menu, shopping list and timeline.'):
      t('共享当前菜单、采购单和时间表。房间将在创建 72 小时后自动删除。','Share your current menu, shopping list and timeline. The room is automatically deleted 72 hours after creation.')}</p>
    ${leaving?'':`<label>${t('你的名字','Your name')}<input name="nickname" maxlength="24" autocomplete="nickname" required value="${esc(name)}" ${name&&joining?'':'autofocus'}></label>`}
    ${joining?`<label>${t('房间号','Room code')}<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="000000" required ${name?'autofocus':''}></label>`:''}
    <div role="alert"></div>
    <button type="submit" class="primary">${title}${icon('ArrowRight',16)}</button></form>`
  dlg.showModal()
  dlg.querySelector('form').onsubmit=async e=>{
    e.preventDefault()
    if(leaving)return leaveRoom()
    const form=e.currentTarget
    const name=form.elements.nickname.value.trim()
    if(!name)return form.elements.nickname.focus()
    if(rename){
      const slot=meal.cookNames.indexOf(kitchen.name)
      if(name!==kitchen.name&&meal.cookNames.includes(name)){
        form.querySelector('[role=alert]').textContent=t('该名字已占用，请换一个。','That name is taken. Choose another.')
        return
      }
      if(slot>=0)meal.cookNames[slot]=name
      renameCook(name)
      dlg.close()
      if(slot>=0){persistMeal();drawRoom()}
      return
    }
    const submit=form.querySelector('[type=submit]')
    const code=form.elements.code?.value
    submit.disabled=true
    try{
      const data=await roomRequest(mode,joining?{code,name}:{meal:sharedMeal(),name})
      if(!dlg.open||!form.isConnected)return
      dlg.close()
      enterRoom(data,name,code)
      if(selected||page!=='meal')location.hash='meal'
      else window.scrollTo(0,0)
    }catch(err){
      form.querySelector('[role=alert]').textContent=roomError(err)
      submit.disabled=false
    }
  }
}
document.addEventListener('click',async e=>{
  const action=e.target.closest('[data-room]')?.dataset.room
  if(!action)return
  if(location.protocol==='file:'&&(action==='join'||action==='create')){
    window.open('https://sibozhou.com/recipe/#meal/'+action,'_blank','noopener')
    return
  }
  if(action==='cancel')return $('#room-dialog').close()
  if(action==='copy'){
    try{await navigator.clipboard.writeText(kitchen.code);notify(t('房间号已复制','Room code copied'))}
    catch{notify(kitchen.code)}
  }else roomDialog(action)
})
document.addEventListener('focusout',()=>setTimeout(showRoomUpdates,0))
document.addEventListener('close',showRoomUpdates,true)
document.addEventListener('visibilitychange',()=>{
  if(!kitchen||document.hidden)return
  if(Date.now()>=kitchen.expires)return leaveRoom(true)
  syncKitchen(true)
})
window.addEventListener('online',()=>syncKitchen(true))
window.addEventListener('DOMContentLoaded',async()=>{
  const entry=pendingRoom
  if(!entry)return
  const dlg=$('#room-dialog')
  dlg.innerHTML=`<h2 id="room-title">${t('正在连接房间','Connecting to room')}</h2>`
  dlg.showModal()
  try{
    // Claim a slot once for sessions opened before automatic assignment.
    const data=await roomRequest('read',{code:entry.code,token:entry.token,name:entry.slot===undefined?entry.name:undefined})
    if(dlg.open)enterRoom(data,entry.name,entry.code)
  }catch(e){
    if(e.message==='410')sessionStorage.removeItem('lfg.room')
    notify(roomError(e))
  }finally{
    pendingRoom=null
    dlg.close()
    if(!kitchen)header()
  }
})
