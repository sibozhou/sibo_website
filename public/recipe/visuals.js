const spiceVisuals=[
  ['star',/八角|大料(?!包)/,'八角','Star anise','深褐色果瓣呈小船状，围绕中心排列。','Look for a star of dark, boat-shaped pods.'],
  ['cassia',/桂皮|肉桂(?!粉)/,'桂皮','Cassia bark','厚树皮卷成弧形，内侧较平滑。','Thick, curved strips with a smoother inner surface.'],
  ['bay',/香叶|月桂叶/,'香叶','Bay leaf','椭圆形，叶尖窄，中脉明显。','An oval leaf with a pointed tip and a prominent midrib.'],
  ['peppercorn',/(?<!青|绿)花椒(?!油|粉|面|盐|水|酱|酒)/,'花椒','Sichuan pepper','小果皮常开裂呈杯形。图示为红花椒。','Look for split, cup-shaped husks. This example is red Sichuan pepper.'],
  ['chile',/干辣椒(?!粉|面)/,'干辣椒','Dried chile','干燥的外皮有褶皱。品种不同，长短也不同。','Dried pods have wrinkled skins. Their length varies by variety.'],
  ['clove',/丁香(?!鱼)/,'丁香','Cloves','一头膨大，另一端是细短的梗。','Look for nail-shaped buds with rounded heads and narrow stems.'],
  ['fennel',/小茴香|茴香籽/,'小茴香','Fennel seeds','浅绿色的细籽，微弯，表面有纵向条纹。','The pale green seeds curve slightly and have fine lengthwise ridges.'],
  ['tsaoko',/草果/,'草果','Tsaoko','深褐色椭圆形果壳有纵棱，里面是成团的籽。','A dark oval pod with lengthwise ridges encloses a cluster of seeds.'],
  ['nutmeg',/肉[蔻寇]|肉豆蔻/,'肉蔻','Nutmeg','浅棕色卵形种子。切开后能看到深浅相间的纹路。','The tan oval seeds have a marbled interior when cut.'],
]
// Selected sequences for the detailed guides and unusual step wording, by episode and zero-based step.
const visualSelections={
  "AoTH20041HA":{6:'cubes spread bake'},
  "T_ppT-Iw6Fc":{2:'diamond fry'},
  "dfH8Z27zFPg":{1:'chunks'},
  "YjJEl27rHGc":{3:'slices fry drain'},
  "QHQB-GNjcLA":{0:'rollUp'},
  "w_Ae-V8AyEw":{0:'chunks marinate'},
  "Zx2FEc-URE0":{2:'segments wrapLeaf'},
  "r2B5tU8dzo4":{0:'chunks stirFry toasted'},
  "_3EODpdDKQE":{3:'seed segments cold marinate'},
  "I3ZJqH4l0Tw":{6:'segments drizzle'},
  "8yf1r6eVAhw":{0:'segments blanch'},
  "-qKD5ouiE4s":{1:'patty freeze'},
  "aj2g92zwPK8":{1:'mince bind'},
  "VwdacN0z6l8":{0:'trimBall'},
  "OYamy9LDgDE":{2:'velvet'},
  "wQ0TBkdNodU":{0:'julienne'},
  "RToKejePRJ8":{1:'julienne'},
  "mi0a-o9W2QU":{1:'mince'},
  "P_SvFoGYb3E":{0:'slices marinate'},
  "GqhXxzdwzTU":{1:'velvet',2:'fry refry'},
  "vX5ipa94TBI":{4:'portions rollOut fillWrapper bun steam serve'},
  "j2d0ZWCTGoI":{0:'mix caramel',1:'fry golden dice velvet'},
  "_BhvZmu_WAw":{2:'slices'},
  "K996hCJHkJY":{6:'julienne mince'},
  "T7qONDNQ7WQ":{0:'mince mix',1:'doughMix knead restDough',2:'pale strain portions rollOut',3:'spread coneRoll seal rollOut',4:'foldDough doubleCoil patty rollOut',5:'lowFlame sear spread chunks serve'},
  "qXuAO6Jes_0":{0:'dice chop',1:'mix',2:'star rendered addLiquid',3:'boil lowFlame redOil',4:'redOil stirFry',5:'julienne mince blanch',6:'boil drain drizzle mix layer'},
  "dQqQBkt6DGQ":{0:'chunks tile',1:'mince slices segments',2:'mix soak',3:'heatOil scent',4:'stirFry',5:'mix stirFry serve'},
  "l-aTFrsIVOA":{0:'toast groundSpice',1:'dice bias mince chop',2:'cubes soak blanch',3:'heatOil stirFry',4:'scent stirFry',5:'lowFlame cubes',6:'sauceCoat garnish'},
  "c6WRS8xSA-4":{0:'debone dice',1:'mix velvet',2:'mix',3:'lowFlame fry drain',4:'prep scent stirFry',5:'stirFry sauceCoat',6:'mix serve'},
  "mJzFaN2Zb8o":{0:'roll lowFlame fry drain',1:'roll flourCoat triangle',2:'fry refry drain',3:'cool mix',4:'scent mix sauceCoat'},
  "dSu3RcS_EmI":{0:'mince slices score strips',1:'marinate mixBatter',2:'mix coat',3:'fry refry drain',4:'scent mix thicken',5:'sauceCoat serve'},
  "6mm-RuknFIY":{0:'chunks mince scallion beat',1:'heatOil eggCurds',2:'scent stirFry',3:'stirFry thinGlaze',4:'stirFry sauceCoat garnish'},
  "SP4ikIjmJM4":{0:'dice skimFoam drain',1:'smash scallionKnot scent',2:'highFlame stirFry boil',3:'braise skimFat',4:'braise skimFat',5:'braise pickOut',6:'reduce sauceCoat'},
  "lDhEmxBrdgY":{0:'chunks boil lowFlame',1:'scent stirFry',2:'ladle',3:'mix',4:'sideDishes'},
  "7cC48VVxKRg":{0:'shell devein shrimpBack',1:'julienne blanch slices segments',2:'dry velvet',3:'shrimpLoop',4:'blanch',5:'mix'},
  "PGBH-yDsTR8":{1:'season'},
  "RBppdnJsdKQ":{3:'season'},
  "bVzZgpeE1K8":{1:'season',0:'mix'},
  "QP7np4FjlT4":{3:'season'},
  "qLXKIyJqUVA":{4:'season'},
  "xW-j7Nedev0":{5:'season'},
  "1HWv9EfTYP4":{3:'season'},
  "Dolz4HoIMMg":{4:'season'},
  "QFl6TCQstEI":{2:'season'},
  "qIxQSAYlv6U":{0:'season'},
  "HD3s_AyY7Ug":{0:'season'},
  "aAb5mhGWH6I":{1:'boil'},
  "wTkljA5JyA8":{1:'boil'},
  "oH445dqlyr4":{6:'boil'},
  "d4vzmqyX8Bg":{0:'boil'},
  "6jI-aaPaR1w":{0:'boil'},
  "Ik1ASY8R7Mg":{1:'boil'},
  "e4zWjY_Gx88":{4:'boil'},
  "AhXUsVBc_uo":{1:'boil'},
  "_jVzrTLbYVo":{1:'dry'},
  "vPgUWvmjCRM":{0:'dry'},
  "8YRl53ZEszY":{2:'dry',0:'slices soak'},
  "La11ztQA-y8":{0:'dry'},
  "VMWr-GkiamM":{1:'dry'},
  "hIOHFSY0Ycw":{4:'layer'},
  "vzYCRzVt7ds":{4:'layer'},
  "6M0b7zLQl8Q":{7:'layer'},
  "Qh2sfmVheaA":{7:'layer',0:'bird'},
  "8ZyFbQDmLG8":{5:'flourCoat'},
  "u9lNKakkD84":{2:'flourCoat'},
  "BZhdXheAO_4":{4:'flourCoat'},
  "5tzUxrh5cDw":{0:'tuck'},
  "aT-5iomrlK8":{5:'loose'},
  "ZwfjbZHtCW0":{7:'prep',8:'prep'},
  "oi2w5d5pKd4":{0:'prep'},
  "_nHoMdiAl90":{0:'prep'},
  "4EF-Jps57pI":{0:'prep'},
  "i_hOO2G-apc":{0:'mince'},
  "xSrx6KRGTtc":{0:'prep'},
  "0AYDTzSvnls":{0:'prep',3:'debone'},
  "TG8ZNB6YKPg":{1:'slices prep',0:'prune'},
  "Ra1omTs-IS4":{1:'prep',0:'bird'},
  "tyMSCLHukm4":{1:'prep'},
  "xBfHOOU7RiI":{0:'prep'},
  "J9RDr5biw-g":{0:'prep'},
  "iMqlVJc-dhY":{0:'prep'},
  "248xwUT6QEg":{0:'prep'},
  "M6y8HFjSIy0":{0:'prep'},
  "CZjyHCgLQco":{0:'prep'},
  "Z8Rb3j2QJuA":{5:'stirFry'},
  "zVNcfdTI7Ek":{4:'stirFry'},
  "ijJF4M0Es88":{3:'stirFry',0:'stirFry groundSpice segments'},
  "Y7KolMqdsZQ":{1:'stirFry',0:'boil stirFry'},
  "108YqrjQ17I":{0:'stirFry'},
  "VlFDKEE1hwc":{0:'stirFry'},
  "ppNAToBhR_I":{0:'soak dry'},
  "3qMZaKicH5o":{3:'mix'},
  "RTLN8KKt1Pk":{4:'cool',1:'thickBeef soak'},
  "-_l5awqsk4E":{2:'strain mix',6:'addLiquid'},
  "AhmhPQpmZ7o":{4:'addLiquid'},
  "jmAz5FWez7U":{3:'serve'},
  "D4_u2qDXAqM":{6:'serve'},
  "-i-IgFbicTM":{5:'stuff'},
  "p_YLBE065Xw":{3:'bake'},
  "EYtvyIf5an4":{1:'bake'},
  "lRG9WBTZNHU":{0:'fillet'},
  "fDHyq0eD3PI":{3:'fillet'},
  "Pxq4hBIyyL4":{6:'drizzle'},
  "9-eHZs2VTjI":{4:'drizzle'},
  "AxUpJ47lcLY":{2:'drizzle'},
  "PwTNrOUOol8":{3:'braise'},
  "ji9H45GbJC8":{1:'braise'},
  "g4xlpf8IS2o":{0:'braise'},
  "otv6E4gQojA":{0:'prune'},
  "yh5RYzxMozk":{0:'prune'},
  "WKrtpatmQhw":{1:'mash'},
  "uuw0eT1fkSE":{2:'pickOut'},
  "NypR05ltjW8":{4:'pickOut'},
  "7pug9s6Dia8":{2:'proof'},
  "Vdl6BY-Eh20":{2:'pressure'},
  "6p4kwOoKGSs":{1:'soak'},
  "K-3zi0JuBpQ":{2:'soak'},
  "gUev9OWTE-4":{1:'smash'},
  "uhmjrheSIwQ":{0:'debone chunks'},
  "kKtPtnsQt0w":{2:'ball'},
  "be5Ln2tfYMU":{0:'ball'},
  "Dz1VF664Ogo":{0:'ball'},
  "4WUAPRoorcI":{0:'ball'},
  "5WyF0onJEfs":{5:'blanch'},
  "GpQvYkGVgcU":{4:'blanch'},
  "Ubn8MVjnF_M":{2:'restDough'},
  "b_mSBsXBJto":{2:'score'},
  "pZM4asunpFM":{0:'devein'},
  "F_4A-tuLJWU":{6:'bun'},
  "A0xah7f-Quc":{0:'grain',2:'grain'},
  "Nu4bz77rI4E":{0:'grain'},
  "s6CMSTQcrmw":{0:'toast'},
  "gI-JRGfUjZs":{0:'clam'},
  "W_xEzF6MdyY":{2:'julienne'},
  "cWOaGoVBIWA":{0:'shrimpBack'},
  "CxVeSP1r840":{0:'clean'},
  "W4NT46UVeSo":{0:'crossFish'},
  "7RFE5eQFgo0":{1:'spiceBag'},
  "lVq8-9W7WhU":{2:'fermentNote'},
  "CBobkCtVtKU":{0:'bind'},
  "aBjVXeOUO4Y":{0:'marinate'},
}
const fishVisuals=[
  [['fishCuts',null,'带鱼切段','Hairtail portions','看带鱼横切后的宽面和切口。原说明没有规定段长。','Notice the broad silver skin and crosswise cuts. The notes give no length.','segments'],
   ['fishDice',null,'葱姜蒜切丁','Dice the aromatics','看葱、姜、蒜的小方丁，和鱼段大小明显不同。','Compare the small dice of scallion, ginger and garlic with the larger fish sections.','dice']],
  [['fishBlanch',null,'沸水烫鱼','Scald the fish','水和黄酒先煮开，鱼下锅略烫，后面还要焖。','Bring the water and huangjiu to a boil first. The fish gets a brief scald before braising.','blanch']],
  [['fishGold',null,'炸香小料','Fry the aromatics','小料炸到金黄再下鱼。','Fry the aromatics until golden before adding the fish.','golden']],
  [['fishBraise',null,'加开水焖鱼','Covered braise','加开水后盖上锅盖焖15–20分钟，原说明未注明水量。','Add boiling water, cover and braise for 15–20 minutes. The notes give no water volume.','braise']],
  [['fishSauce',null,'汤汁变稠','Thickened sauce','小火炖稠，最后淋葱油。汤汁应能薄薄挂在勺上。','Simmer over low heat until thick, then finish with scallion oil. The sauce should lightly coat the spoon.','thick']]
]
const illustrationRules=[...garnishVisuals,...cutVisuals,...shapeVisuals,...textureVisuals,...methodVisuals]
const techniqueByKey=new Map([...illustrationRules,...spiceVisuals].map(row=>[row[0],row]))
const knifeBoard='julienne strips dice slices bias roll mince scallion segments cubes diamond triangle'.split(' ').map(k=>techniqueByKey.get(k))
function findVisuals(r,i){
  if(r.id==='GUmZznK7eZQ')return fishVisuals[i]
  const selection=visualSelections[r.id]?.[i]
  if(selection)return selection.split(' ').map(k=>techniqueByKey.get(k))
  const z=r.s[i][0]
  if(r.level==='chapters'||r.level==='captions'){
    if(/不|别|没|无需|避免|切忌|还是|为什么|如果|吗|？/.test(z))return []
    return cutVisuals.filter(([key,re])=>knifeBoard.includes(techniqueByKey.get(key))&&re.test(z))
  }
  const matches=illustrationRules.filter(([,re])=>re.test(z))
  const keys=new Set(matches.map(row=>row[0]))
  if(keys.has('airFry'))keys.delete('bake')
  if(keys.has('proof'))keys.delete('restDough')
  const spices=spiceVisuals.filter(([,re])=>re.test(z))
  // Give the named shape or texture priority over general actions in the same line.
  if(keys.has('roll')||keys.has('cubes'))keys.delete('chunks')
  if(keys.has('refry'))keys.delete('fry')
  if(keys.has('crossFish'))keys.delete('segments')
  if(keys.has('eggSet')&&z.includes('不打散'))keys.delete('beat')
  if(keys.has('bind'))keys.delete('whipFilling')
  if(keys.has('blanch')||keys.has('rolling')||keys.has('simmer'))keys.delete('boil')
  if(r.z==='爆肚十三吃'&&/度|水温/.test(z))return [techniqueByKey.get('blanch')]
  if(spices.length&&(!keys.size||matches.every(([k])=>['spiceBag','season','prep','smash','addLiquid'].includes(k))))return [...matches.filter(([k])=>k==='spiceBag'||k==='smash'),...spices]
  for(const k of ['prep','season','addLiquid','heatOil','serve','lowFlame','highFlame','drain','mix'])
    if(keys.size>1)keys.delete(k)
  const position=row=>{const m=row[1].exec(z);return m.index+m[0].length}
  return matches.filter(([k])=>keys.has(k)).sort((a,b)=>position(a)-position(b))
}
function renderArt(row,frame){
  const [key,,z,e,,,body]=row
  if(frame?.sheet){
    const {sheet,x,y,rows}=frame
    return `<span role="img" aria-label="${esc(t(z,e))}" class="panel-photo" style="background-image:url('${stillSrc(sheet)}');background-size:300% ${rows*100}%;background-position:${x}% ${y}%"></span>`
  }
  if(frame)return `<img class="example" alt="${esc(t(z,e))}" src="${stillSrc(frame.id)}">`
  const svg=key==='fishCuts'?techniqueByKey.get('crossFish')[6]:techniqueByKey.get(body)?.[6]||body
  return `<svg aria-hidden="true" class="diagram" viewBox="0 0 240 150" fill="none" stroke="#513b2c" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>`
}
function visualTile(row,n,r,i){
  const [key,,z,e]=row
  const frame=stepArt(r,i,key)
  return `<button class="visual-tile" data-visual="${n}" aria-haspopup="dialog">
    <span class="visual-art">${renderArt(row,frame)}${frame?`<small>${frame.dish?t('AI 成品','AI dish'):frame.step?t('AI 本步','AI step'):t('AI 技法','AI example')}</small>`:''}<b aria-hidden="true">${icon('Search',13)}</b></span>
    ${pair([z,e])}</button>`
}
function visuals(r,i){
  const items=findVisuals(r,i)
  if(!items.length)return ''
  if(r.s[i][2]!==undefined)return `<span class="cue-cuts" data-for-step="${i}">${items.map((row,n)=>`<button data-visual="${n}" aria-haspopup="dialog">${icon('Search',14)}${esc(t(row[2],row[3]))}</button>`).join('')}</span>`
  return `<div class="visuals" data-for-step="${i}">${items.map((row,n)=>visualTile(row,n,r,i)).join('')}</div>${lessons(r,i,items)}`
}
function visualNotice(){
  return `<p class="notice visual-notice">${icon('Search',15)}${t('点图放大。“AI 本步”按本菜做法绘制，“AI 技法”可能用其他食材举例。数量和尺寸以文字为准。','Tap to enlarge. AI step images illustrate this recipe. AI examples may use other ingredients to show the technique. Follow the written quantities and dimensions.')}</p>`
}
const viewer=document.querySelector('#viewer')
function showVisual(i,n,board=false){
  const rows=board?knifeBoard:findVisuals(selected,i)
  const row=rows[n], [key,,z,e,zh,en]=row
  const frame=stepArt(selected,board?-1:i,key)
  const sec=selected.s[i][2]
  const where=sec!==undefined?timestamp(sec):(selected.level==='tips'?t('笔记','Note'):t('步骤','Step'))+' '+(i+1)
  const count=rows.length
  const sequence=!board&&!cook.open&&sec===undefined
  const nav=count>1||(sequence&&selected.s.length>1)
  viewer.dataset.step=i
  viewer.dataset.item=n
  viewer.dataset.count=count
  viewer.dataset.sequence=Number(sequence)
  viewer.dataset.board=Number(board)
  viewer.innerHTML=`<div class="row">
    <span class="kicker">${board?t('刀工对照','Compare cuts'):where}${sequence?' / '+selected.s.length:''}${count>1?' · '+t('图 ','Fig. ')+(n+1)+' / '+count:''}</span>
    <div class="visual-arrows">
      ${nav?`<button data-direction="-1" aria-label="${t('上一图','Previous illustration')}">${icon('ChevronLeft')}</button><button data-direction="1" aria-label="${t('下一图','Next illustration')}">${icon('ChevronRight')}</button>`:''}
      <button ${label('closeVisual',t('关闭','Close'))}>${icon('X',22)}</button>
    </div></div>
    ${board?`<div class="cut-grid">${rows.map((row,n)=>visualTile(row,n,selected,-1)).join('')}</div>`: ''}
    <h2 id="visual-title">${pair([z,e])}</h2>
    ${board?'':filmButton(selected,i,key)}
    <div class="art-pair">${renderArt(row,frame)}</div>
    ${frame?`<div class="frame-credit">${frame.step?t('AI 步骤示意 · 数量和尺寸以食谱为准','AI step illustration · Follow the written quantities and dimensions'):frame.dish?t('AI 成品示意 · 不同版本的摆盘可能不同','AI dish illustration · Plating can vary by edition'):t('AI 技法示意 · 食材和尺寸请参照文字','AI technique illustration · Follow the text for ingredients and dimensions')}</div>`:''}
    <p>${pair([zh,en])}</p>
    ${key==='jig'?external('https://www.wenxuecity.com/book/?act=view&bookID=60521827&chapterID=6665078',t('传统刀工参考','Traditional knife-cut reference')):''}
    ${frame&&row[6]?`<details class="frame-diagram"><summary>${t('查看技法图解（不按比例）','Show technique diagram (not to scale)')}</summary>${renderArt(row)}</details>`:''}
    ${frame?'':`<small>${t('技法示意图 · 不按比例','Technique diagram · Not to scale')}</small>`}
    ${lessons(selected,i,[row],true)}
    ${!board&&knifeBoard.some(c=>c===row||c[0]===row[6])?action('compareCuts',icon('Grid2X2',16)+t('对照常见刀工','Compare cuts'),'compare'):''}
    ${board?action('backToStep',icon('ArrowLeft',16)+t('返回本步图解','Back to this step'),'compare'):`<div class="visual-source"><strong>${where} · ${esc(t(selected.z,selected.e))}</strong>${pair(selected.s[i])}</div>`}`
  if(!viewer.open)viewer.showModal()
  if(board)viewer.querySelectorAll('.cut-grid button')[n].setAttribute('aria-pressed','true')
  viewer.scrollTop=0
}
function turnVisual(delta){
  const d=viewer.dataset, count=Number(d.count)
  let i=Number(d.step), n=Number(d.item)+delta
  if(d.sequence==='1'&&(n<0||n>=count)){
    i=(i+delta+selected.s.length)%selected.s.length
    n=delta>0?0:findVisuals(selected,i).length-1
  }else n=(n+count)%count
  showVisual(i,n,d.board==='1')
  viewer.querySelector(`[data-direction="${delta}"]`)?.focus({preventScroll:true})
}
viewer.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault()
    if(viewer.querySelector('[data-direction]'))turnVisual(event.key==='ArrowLeft'?-1:1)
    else viewer.querySelector(event.key==='ArrowLeft'?'.film-prev':'.film-next')?.click()
  }
})
