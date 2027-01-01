const siteTitle = document.title
const $ = selector => document.querySelector(selector)
const icon = (name, n = 19) => `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`
const esc = s => String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const categories = [
  ['全部','All'], ['肉类','Meat'], ['禽类','Poultry'],
  ['水产','Seafood'], ['蔬菜','Vegetables'], ['豆腐与蛋','Tofu & Eggs'],
  ['主食','Staples'], ['汤羹','Soups'], ['甜点与饮品','Sweets & Drinks'], ['其他','Other']
]
const levels = {
  guide:['精编食谱','Detailed guide'], edited:['分步做法','Step-by-step method'],
  chapters:['分段视频','Video chapters'], captions:['字幕整理做法','From timed captions'],
  tips:['技巧摘记','Partial notes'], video:['原片索引','Source only']
}
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem('lfg.'+key)) ?? fallback } catch { return fallback }
}
function save(key,value) {
  try { localStorage.setItem('lfg.'+key, JSON.stringify(value)) } catch { notify(t('浏览器无法保存更改','Storage unavailable in this browser')) }
}
let lang = load('lang','en')==='zh'?'zh':'en'
const t = (zh,en) => lang === 'zh' ? zh : en
function pair([z,e],cl='') {
  return `<span class="pair ${cl}"><span lang="${t('zh-Hans','en')}">${esc(t(z,e))}</span></span>`
}
const byId = new Map(RECIPES.map(r => [r.id,r]))
for(const r of RECIPES)if(!r.other){
  r.rating=complexity(r)
  r.chef=chefsByEdition[r.id]
}
mealInit()
for(const family of VERSIONS){
  for(const [id,z,e,bSeconds] of family.editions){
    const r=byId.get(id)
    r.variant=[z,e]
    if(bSeconds)r.bSeconds=bSeconds
    r.families??=[]
    r.families.push(family)
  }
}
const photos = ['chicken','noodles','tofu','eggs','vegetables','sweetpork','pancakes','cabbage','pork']
const order = ['guide','edited','captions','chapters','tips','video']
const entries = RECIPES.filter(r=>!r.other).sort((a,b) =>
  order.indexOf(a.level)-order.indexOf(b.level) || photos.indexOf(a.pic)-photos.indexOf(b.pic))
const heroes = ['pork','tofu','noodles','pancakes'].map(pic=>entries.find(r=>r.pic===pic))
const saved = new Set(load('saved',[]))
function familyMatches(f,q){
  return searchText([...f.name,f.aliases].join(' ')).includes(q)
}
const searchText = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\s’'&·-]/g,'')
const index = new Map(RECIPES.map(r=>[r.id,searchText([r.z,r.e,...r.i.map(p=>p.slice(0,2).join(' ')),...(r.tech||[]),r.alias||'',
  ...(r.families||[]).flatMap(f=>[...f.name,f.aliases]),...(r.chef||[]),...(r.variant||[]),r.d].join(' '))]))
let page, selected, slide=0, query='', group=0, level='', sort='', source='all', limit=24, scrollYBefore=0
let checked=[], current=0, timer=load('timer',null), toastJob
const filterDialog=$('#filters'), cook=$('#cook'), versionDialog=$('#versions')
const label = (key, text) => `data-action="${key}" aria-label="${esc(text)}" title="${esc(text)}"`
const action = (key, text, cl='') => `<button class="${cl}" data-action="${key}">${text}</button>`
function bookmark(r,cl='') {
  const on=saved.has(r.id), txt=on?t('取消收藏','Remove from saved'):t('收藏','Save recipe')
  return `<button class="mark ${cl}" ${label('save',txt+' · '+editionTitle(r))} data-id="${r.id}" aria-pressed="${on}">${icon('Bookmark',20)}</button>`
}
function notify(text) {
  clearTimeout(toastJob)
  $('#toast').textContent=text
  $('#toast').classList.add('on')
  toastJob=setTimeout(()=>$('#toast').classList.remove('on'),2000)
}
function header() {
  const section=page==='saved'?'recipes':page
  document.documentElement.lang=lang==='zh'?'zh-Hans':'en'
  $('.skip').textContent=t('跳至正文','Skip to content')
  $('#mast').innerHTML=`
    <a href="#recipes" class="brand" lang="en">${siteTitle}</a>
    <nav>${[['recipes','食谱','Recipe'],['meal','做菜','Let’s Cook',meal.ids.length]].map(([id,zh,en,n])=>
      `<a href="#${id}" ${section===id?'aria-current="page"':''}>${t(zh,en)}${n?`<small>${n}</small>`:''}</a>`).join('')}</nav>
    <div class="switch" role="group" aria-label="${t('语言','Language')}">${[['en','EN'],['zh','中文']].map(([id,n])=>`<button data-lang="${id}" lang="${id}" aria-pressed="${lang===id}">${n}</button>`).join('')}</div>`
  const home=page==='recipes'
  $('#room-tools').innerHTML=`
    ${!selected&&section==='recipes'?`<div class="recipe-tabs" role="navigation" aria-label="${t('食谱','Recipe')}">
      <a href="#recipes" ${home?'aria-current="page"':''}>${t('全部食谱','All recipes')}</a>
      <a href="#saved" ${home?'':'aria-current="page"'}>${icon('Bookmark',16)}${t('收藏','Saved')}<small id="saved-count">${saved.size||''}</small></a>
    </div>`:''}
    ${!selected&&page==='meal'?`<a href="#recipes" class="add-dishes">${icon('Plus',16)}${t('选菜','Add dishes')}</a>`:''}
    ${roomActions()}`
  $('#foot').innerHTML=`<span>${siteTitle}</span><a href="#sources">${t('非官方整理 · 资料来源','Independent collection · Sources')} ${icon('ArrowUpRight',15)}</a>`
}
function hero() {
  const r=heroes[slide]
  const control=$('#feature :focus')?.dataset.action
  $('#feature').innerHTML=`
    <a class="feature-art" href="#dish/${r.id}" tabindex="-1">
      <img class="banner" src="${stillSrc('feature-'+r.pic)}" fetchpriority="high" alt="${esc(t(r.z+' · AI 成品图',r.e+' · AI dish illustration'))}">
      <small>${t('AI 成品图','AI illustration')}</small>
    </a>
    ${bookmark(r,'hero-save')}
    <div class="lead" aria-live="polite">
      <div class="kicker"><i></i>${t('精选食谱','Featured recipe')}</div>
      <h1>${pair([r.z,r.e])}</h1>
      <div class="stats">${t(...r.tech)} <i></i> ${countSteps(r)} <i></i> ${t('难度','Complexity')} ${r.rating.score}/5</div>
      <div class="actions"><a class="primary" href="#dish/${r.id}">${t('查看食谱','View recipe')} ${icon('ArrowRight',18)}</a>${compareButton(r)}</div>
    </div>
    <div class="slider">
      <button ${label('prevSlide',t('上一道','Previous recipe'))}>${icon('ArrowLeft',19)}</button>
      <span>0${slide+1}</span><i style="--progress:${100*(slide+1)/heroes.length}%"></i>0${heroes.length}
      <button ${label('nextSlide',t('下一道','Next recipe'))}>${icon('ArrowRight',19)}</button>
    </div>`
  if(control)$(`#feature [data-action="${control}"]`).focus({preventScroll:true})
}

function countSteps(r) {
  if(r.reading)return r.level==='chapters'?t(r.s.length+' 章',r.s.length+' chapters'):t(r.s.length+' 条字幕',r.s.length+' cues')
  return t(r.s.length+' 步',r.s.length+(r.s.length===1?' step':' steps'))
}
function picture(r) {
  const id=dishArt(r)
  if(!id)return ''
  return `<div class="picture${id.startsWith('dish-')?' square-dish':''}"><img src="${stillSrc(id)}" class="${id==='pork'?'pork':''}" loading="lazy" alt="${esc(t(r.z+' · 本版 AI 成品图',r.e+' · AI illustration for this edition'))}"><small>${t('AI 成品图','AI dish')}</small></div>`
}
function card(r) {
  const cover=picture(r)
  return `<article${cover?'':' class="text-card"'}><a href="#dish/${r.id}">
    ${cover}
    <div class="name">
      <div class="meta">${r.families?editionDate(r):t(...categories[r.c])}<i></i>${hasPhotoGuide(r)?t(r.s.length+' 步配图',r.s.length+' illustrated steps'):t(...levels[r.level])}</div>
      <h3>${pair([r.z,r.e])}</h3>
      ${chefLine(r)}
      ${!cover&&r.i.length?`<p>${esc(r.i.slice(0,4).map(([z,e])=>t(z,e)).join(' · '))}</p>`:''}
    </div>
    ${scoreLine(r,true)}
    </a><div class="card-actions">${compareButton(r,true)}${mealButton(r,true)}${bookmark(r)}</div></article>`
}
let layout=load('layout','grid')
function viewSwitch(){
  return `<div class="view" role="group" aria-label="${t('显示方式','View')}">
    ${[['grid','网格','Grid view',icon('Grid2X2',18)],['list','列表','List view','<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.5"><path d="M1 4h3m3 0h12M1 10h3m3 0h12M1 16h3m3 0h12"/></svg>']].map(([key,zh,en,svg])=>
      `<button data-layout="${key}" aria-label="${t(zh,en)}" title="${t(zh,en)}" aria-pressed="${layout===key}">${svg}</button>`).join('')}
    </div>`
}
function filterSummary(){
  if(!sort&&!level)return ''
  const name=(opts,value)=>value&&opts().find(([key])=>key===value)[1]
  const summary=[name(levelOptions,level),name(sortOptions,sort)].filter(Boolean).join(' · ')
  return `<div class="applied">${summary} ${action('resetFilters',t('重置','Reset')+icon('X',14))}</div>`
}
function collection() {
  if(page==='meal')return renderPlan()
  const home=page==='recipes',src=page==='sources'
  $('#main').innerHTML=`
    ${home?'<section id="feature" aria-label="Featured recipes"></section>':''}
    ${src?sourceIntro():''}
    <section id="library">
    <div class="tools">
      <h2>${src?t('来源索引','Source index'):home?t('食谱索引','Recipe index'):t('我的收藏','Saved recipes')} <span id="total" aria-live="polite"></span></h2>
      <div class="find">
        <label class="search">${icon('Search')}<input id="q" type="search" value="${esc(query)}" aria-label="${t('搜索','Search')}" placeholder="${src?t('搜索来源','Search sources'):t('菜名、主厨、拼音或食材','Dish, chef or ingredient')}"></label>
        ${src?'':`<button class="line${sort||level?' active':''}" ${label('filters',t('筛选与排序','Filter and sort'))}>${icon('SlidersHorizontal',17)}<span>${t('筛选','Filters')}</span></button>${viewSwitch()}`}
      </div>
    </div>
    <div id="chips" class="chips"></div>
    ${filterSummary()}
    <div id="results"></div></section>`
  if(home)hero()
  $('#q').oninput=e=>{query=e.target.value;limit=24;results()}
  chips()
  results()
}
function chips(){
  $('#chips').innerHTML=page==='sources'?
  [['all',t('全部','All')],['y','YouTube'],['b','Bilibili'],['w','Weibo'],['other',t('其他节目','Other videos')]].map(([v,n])=>`<button data-source="${v}" aria-pressed="${source===v}">${n}</button>`).join(''):
  categories.map(([zh,en],v)=>`<button data-group="${v}" aria-pressed="${group===v}">${t(zh,en)}</button>`).join('')
}
function results() {
  const q=searchText(query.trim()), savedPage=page==='saved', src=page==='sources'
  const matched=r=>!q||index.get(r.id).includes(q)
  let list
  if(src) {
    list=source==='w'?WEIBO.filter(w=>searchText(w.title+w.en).includes(q)):
    RECIPES.filter(r=>matched(r)&&(source==='all'||(source==='other'?r.other:r[source])))
  } else {
    list=entries.filter(r=>(!savedPage||saved.has(r.id))&&(!group||r.c===group)&&(!level||r.level===level||level==='photos'&&dishArt(r)||level==='gallery'&&hasPhotoGuide(r)||level==='methods'&&r.rating.score!==null||level==='versions'&&r.families||level==='missing'&&r.rating.score===null)&&matched(r))
    if(scoreOrders[sort])orderByScore(list,sort)
    if(q&&!sort){
      const score=r=>[r.z,r.e].some(x=>searchText(x)===q)?0:searchText(r.z+r.e+r.alias).includes(q)||r.families?.some(f=>familyMatches(f,q))?1:2
      list.sort((a,b)=>score(a)-score(b))
    }
    if(sort==='az')list.sort((a,b)=>t(a.z,a.e).localeCompare(t(b.z,b.e),t('zh-CN','en')))
    if(sort==='recent')list.sort((a,b)=>b.d.localeCompare(a.d))
    if(sort==='old')list.sort((a,b)=>(a.d||'z').localeCompare(b.d||'z'))
  }
  const count=list.length
  $('#total').textContent=count.toLocaleString('en-US')
  $('#results').innerHTML=count?
    `<div class="${src?'source-list':layout}">${list.slice(0,limit).map(src?sourceRow:card).join('')}</div>`+
    (limit<count?action('more',t('显示更多','Show more')+icon('ChevronDown',16),'line more'):''):
    `<div class="empty">${icon(savedPage&&!saved.size?'Bookmark':'Search',34)}<h3>${savedPage&&!saved.size?t('还没有收藏','No saved recipes yet'):t('未找到相关结果','No results found')}</h3>
    ${savedPage&&!saved.size?`<a href="#recipes" class="line">${t('浏览食谱','Browse recipes')}</a>`:action('clear',t('清除筛选','Clear filters'),'line')}</div>`
  if(page==='recipes'){
    const filtered=!!(q||group||level||sort)
    if($('#feature').hidden!==filtered){
      $('#feature').hidden=filtered
      if(document.activeElement===$('#q'))$('#library').scrollIntoView()
    }
  }
}
const levelOptions=()=>[['',t('全部','All entries')],['versions',t('有多个版本的菜','Dishes with multiple versions')],['gallery',t('每步有本版配图','Photos for every step')],['photos',t('有本版成品图','With a dish photo')],['methods',t('可按步骤烹饪','Scored step-by-step recipes')],['missing',t('资料待补','Missing details')],...Object.entries(levels).map(([k,v])=>[k,t(...v)])]
const sortOptions=()=>[['',t('推荐','Recommended')],...Object.entries(scoreOrders).map(([k,v])=>[k,t(...v)]),['recent',t('最新发布','Newest first')],['old',t('最早发布','Oldest first')],['az',t('按名称','A to Z')]]
function filters(){
  filterDialog.innerHTML=`<form method="dialog">
    <div class="row"><h2>${t('筛选','Filters')}</h2><button value="cancel" aria-label="${t('关闭','Close')}">${icon('X')}</button></div>
    ${[[t('内容','Content'),'level',levelOptions(),level],
    [t('排序','Order'),'sort',sortOptions(),sort]].map(([title,key,opts,val])=>
      `<label>${title}<select name="${key}">${opts.map(([v,n])=>`<option value="${v}" ${v===val?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}
    <div class="row"><button value="clear">${t('重置','Reset')}</button><button class="primary" value="apply">${t('应用筛选','Apply filters')}</button></div>
    </form>`
  filterDialog.returnValue='cancel'
  filterDialog.showModal()
}
filterDialog.onclose=()=>{
  if(filterDialog.returnValue==='cancel')return
  const form=new FormData(filterDialog.querySelector('form'))
  sort=filterDialog.returnValue==='clear'?'':form.get('sort')
  level=filterDialog.returnValue==='clear'?'':form.get('level')
  limit=24;collection();$('#library').scrollIntoView()
}
function external(url,text) {
  return `<a href="${esc(url)}" class="outside" target="_blank" rel="noopener noreferrer">${esc(text)}${icon('ArrowUpRight',15)}</a>`
}
const youtube=(id,sec)=>'https://www.youtube.com/watch?v='+id+(sec===undefined?'':'&t='+Math.floor(sec)+'s')
function links(r) {
  const duration=sec=>(r.families||r.bSeconds)&&sec?' '+timestamp(sec):''
  const cut=r.bTitle?' · '+t(...r.bTitle):''
  return [r.y&&external(youtube(r.y),'YouTube'+duration(r.sec)),
    ...(r.b||[]).map((b,i)=>external('https://www.bilibili.com/video/'+b+'/', 'Bilibili'+(i?' '+(i+1):'')+duration(r.bSeconds||r.sec)+cut)),
    r.w&&external(r.w,r.y||r.b?t('微博同名菜','Weibo · same dish'):'Weibo'),
    !r.y&&r.credit&&external(r.credit,t('字幕档案','Caption archive')),
    r.url&&external(r.url,r.draft?t('字幕草稿','Subtitle draft'):t('补充来源','Reference'))].filter(Boolean).join('')
}
function editionDate(r){
  if(r.d)return r.d
  if(r.b)return 'Bilibili '+timestamp(r.bSeconds||r.sec)
  return r.w?'Weibo':t('字幕档案','Caption archive')
}
function chefLine(r,showUnknown=false){
  if(!r.chef)return showUnknown?pair(['主厨待核实','Chef unconfirmed'],'variant muted'):''
  const [zh,en,alias]=r.chef
  const joint=zh.includes('、')
  const nickname=alias&&!joint&&!r.z.includes(alias)?'（'+alias+'）':''
  return pair(['主厨 · '+zh+nickname,(joint?'Chefs ':'Chef ')+en],'variant')
}
function editionLabel(r){
  return [r.chef&&t(...r.chef),r.families&&editionDate(r)].filter(Boolean).join(' · ')
}
function editionTitle(r){
  return [t(r.z,r.e),editionLabel(r)].filter(Boolean).join(' · ')
}
function mealByline(r){
  const label=editionLabel(r)
  return label?`<span class="variant">${esc(label)}</span>`:''
}
function compareButton(r,compact=false){
  if(!r.families)return ''
  const n=r.families[0].editions.length
  const count=r.families.length>1?t('不同版本','Versions'):t(n+' 个版本',n+' versions')
  return `<button class="compare" data-action="versions" data-id="${r.id}" aria-haspopup="dialog">${compact?count:t('对比','Compare ')+count}${icon('ChevronRight',15)}</button>`
}
function compare(r,tab=Math.max(0,r.families.findIndex(f=>familyMatches(f,searchText(query)))),rank=''){
  const f=r.families[tab]
  const rows=f.editions.map(([id])=>byId.get(id))
  rows.unshift(...rows.splice(rows.indexOf(r),1))
  if(rank)orderByScore(rows,rank)
  versionDialog.innerHTML=`
    <div class="version-head">
      <div class="row"><div class="kicker"><i></i>${t(rows.length+' 个版本',rows.length+' versions')}</div>
      <button ${label('closeVersions',t('关闭','Close'))}>${icon('X',22)}</button></div>
      <h2 id="version-title">${pair(f.name)}</h2>
      ${r.families.length>1?`<div class="chips">${r.families.map((family,i)=>
        `<button data-action="versions" data-id="${r.id}" data-tab="${i}" aria-pressed="${tab===i}">${esc(t(...family.name))}</button>`).join('')}</div>`:''}
      <p>${t('按节目或帖子分列。已匹配的跨平台链接放在一起，短版可能沿用同一做法。','One episode or post per row. Short edits may repeat the same method.')}</p>
      <label class="rank">${t('怎么选','Choose by')}<select id="rank">
        <option value="">${t('所选版本优先','Selected version first')}</option>
        ${Object.entries(scoreOrders).map(([key,name])=>`<option value="${key}" ${key===rank?'selected':''}>${t(...name)}</option>`).join('')}
      </select></label>
      ${rank?`<p>${t(...{
        score:['日常做菜，先看技法和备料都较轻松的版本。','For everyday meals, start with a balance of simpler cooking and fewer ingredients.'],
        tech:['第一次做这道菜，优先选择容易掌握的技法。','For a first attempt, start with the easiest technique.'],
        count:['想少买几样食材，先看清单较短的版本。','For a smaller shopping trip, start with the shortest list.'],
        challenge:['想练习技法，先看操作要求较高的版本。','To practice a skill, start with the most demanding technique.']
      }[rank])}</p>`:''}
      ${scoreHelp()}
    </div>
    <div class="choices">${rows.map(d=>`
      <div class="edition" ${r===d?'aria-current="true"':''}>
        <a href="#dish/${d.id}">
          <div class="edition-summary">
            <span class="meta">${r===d?`<b>${icon('Check',14)}${selected?.id===d.id?t('当前版本','Current'):t('已选版本','Selected')}</b>`:''}${editionDate(d)} · ${t(...levels[d.level])}</span>
            ${d.z!==f.name[0]?pair([d.z,d.e],'edition-name'):''}
            ${chefLine(d,true)}
            ${pair(d.variant,'edition-note')}
            ${hasPhotoGuide(d)?`<small class="with-photos">${t('本版每步配图','Photos for every step')}</small>`:''}
          </div>
          ${scoreLine(d)}
          ${selected?.id===d.id?'':icon('ChevronRight',19)}
        </a>
        <div class="links">${links(d)}</div>
      </div>`).join('')}</div>`
  $('#rank').onchange=e=>compare(r,tab,e.target.value)
  if(!versionDialog.open)versionDialog.showModal()
  else (rank?$('#rank'):versionDialog.querySelector('[aria-pressed=true]')||$('#rank')).focus()
}
function sourceIntro() {
  const num=level=>entries.filter(r=>level.includes(r.level)).length
  const modes=entries.filter(r=>r.rating.score!==null).length
  return `<div class="intro"><div class="kicker"><i></i> ${t('资料来源','Sources')}</div>
  <h1>${t('关于这本食谱','About this cookbook')}</h1>
  <p>${t('这本非官方双语食谱根据老饭骨公开的视频说明、字幕和社交平台索引整理。不同年份和做法分别列出。2026年12月31日整理。','An independent bilingual collection based on Lao Fan Gu’s public episode notes, subtitles and social posts. Versions are listed separately. Compiled December 31, 2026.')}</p>
  <div class="figures">${[[modes,'已评分做法','Scored methods'],[entries.length-modes-num(['video']),'待补步骤','Partial methods'],[num(['video']),'仅有来源','Source only'],[num(['captions']),'附双语字幕','With captions']].map(([n,a,b])=>`<div><strong>${n}</strong>${t(a,b)}</div>`).join('')}</div>
  <details><summary>${t('范围、翻译与署名','Coverage, translation & credits')}</summary>
  <p>${t('索引收录了 YouTube 的 1,109 期上传和 1 场直播，以及哔哩哔哩公开列表中可读取的 1,267 条内容。另有 27 个位置无法读取。微博菜谱集共列有233条链接。字幕库另收录4期本次未能打开的节目。相近标题和片长用于匹配不同平台，剪辑可能不同。微博索引保留原有重复和可能的错链。','Indexed 1,109 YouTube uploads, one livestream and 1,267 accessible Bilibili entries. Another 27 Bilibili slots were unavailable. The Weibo list contains 233 links. Four extra episodes survive here as caption archives without accessible videos. Cross-platform matches use titles, dates where available and runtimes. Edits can differ. The Weibo index includes duplicate labels and possible link errors.')}</p>
  <p>${external('https://www.youtube.com/channel/UCBJmYv3Vf_tKcQr5_qmayXg/videos','YouTube')} &nbsp; ${external('https://www.bilibili.com/list/419872064','Bilibili')} &nbsp; ${external('https://www.weibo.com/ttarticle/p/show?id=2309404598070171009833','Weibo')}</p>
  <p>${t('依据各集说明、字幕或可核实的画面整理，未逐帧校对全部原片。资料不全的条目标明缺漏，不借用其他版本的做法。中英文步骤对照整理，部分说明只涵盖某个环节。勾选清单由文字提取，可能遗漏或误识。剂量以中文步骤和原片为准。AI 成品图和步骤图按对应版本绘制，部分画面已对照原片抽查。技法参考图以示例食材演示操作，可能与本版用料不同。食材数量与刀工尺寸请以文字为准。用餐人数和标有“估算”的用量仅供备餐参考。','Steps draw on the available notes, captions or footage for that episode. Gaps are flagged individually. Some videos are restricted and the full collection has not been reviewed frame by frame. Some descriptions cover just one part of a dish. Extracted checklists can miss or misidentify ingredients. Check Chinese directions and the original video for quantities. AI illustrations are specific to the selected edition. Selected scenes were checked against the original videos. AI technique references may show sample ingredients that differ from those in the recipe. Use the written method for exact sizes and quantities. Serving yields and quantities marked as estimates are for meal planning.')}</p>
  <p>老饭骨 · YouTube 野生字幕组 / ${external('https://github.com/immoonancient/YTSubtitles/tree/b737ee8637005b80f6915793ce9bf1f0ca009b58/subtitles/lao-fan-gu','immoonancient/YTSubtitles')} · ${external('https://creativecommons.org/licenses/by-nc-sa/4.0/','CC BY-NC-SA 4.0')}</p>
  <p>${t('字幕经筛选、断句合并、时间校准，个别译文已订正。改编字幕沿用原许可，仅限非商业用途。原片版权归原作者。','Selected captions have been reformatted, some lines merged or omitted, timings adjusted and some translations corrected. These adapted captions are shared under the same noncommercial license. Videos remain with their creators.')}</p>
  </details></div>`
}
function sourceRow(r) {
  if(!r.id){
    const note=r.shared?t('原索引两道菜共用此链接，内容待核实。','The source index uses this link for two dishes. Destination unconfirmed.'):
      r.url.includes('/7455253905/')?t('原索引链接指向另一账号，内容待核实。','This indexed link points to another account. Destination unconfirmed.'):''
    return `<div class="row"><div>${pair([r.title,r.en])}${note?`<small>${note}</small>`:''}</div>${external(r.url,'Weibo')}</div>`
  }
  const name=pair([r.z,r.e])+chefLine(r)
  return `<div class="row"><div>${r.other?name:`<a href="#dish/${r.id}">${name}</a>`}<small>${[r.d,r.other?t('其他节目','Other video'):t(...levels[r.level])].filter(Boolean).join(' · ')}</small></div><div class="links">${links(r)}</div></div>`
}
function timestamp(s) {
  const total=Math.max(0,Math.floor(s))
  const hours=Math.floor(total/3600)
  const minutes=Math.floor(total/60)%60
  const pad=n=>String(n).padStart(2,'0')
  return (hours?hours+':'+pad(minutes):minutes)+':'+pad(total%60)
}
function times(zh){
  const found=new Set()
  const digits={半:0.5,一:1,两:2,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9}
  const normalized=zh.replace(/，合计[1一]小时/g,'').replace(/一刻钟/g,'15分钟').replace(/几十(?=分钟|秒)/g,'几')
    .replace(/([一二三四五六七八九]?)十([一二三四五六七八九]?)(?=分钟|秒)/g,(_,a,b)=>(digits[a]||1)*10+(digits[b]||0))
    .replace(/([一两二三四五六七八九])(?=个?半?(?:小时|[-到至])|分[半钟]|秒)/g,a=>digits[a])
    .replace(/(\d+)个半(?=[-到至])/g,(_,n)=>Number(n)+0.5)
    .replace(/(\d+)、(?=\d+分钟)/g,'$1–')
    .replace(/(\d+)分(?:钟)?(\d+)秒/g,(_,m,s)=>(Number(m)*60+Number(s))+'秒')
    .replace(/(\d+)个半小时/g, (_,n)=>(Number(n)+0.5)+'小时')
    .replace(/(\d+)分半/g, (_,n)=>(Number(n)+0.5)+'分钟')
    .replace(/(\d+)(?:个)?小时(\d+)分钟/g, (_,h,m)=>(Number(h)*60+Number(m))+'分钟')
  for(const [,lo,hi,unit,half] of normalized.matchAll(/(?:(\d+(?:\.\d+)?)[-–—~至到])?(半|\d+(?:\.\d+)?)\s*个?(小时|分钟|秒)(半)?/g)){
    const factor={小时:3600,分钟:60,秒:1}[unit]
    if(lo)found.add(Number(lo)*factor)
    found.add(((hi==='半'?0.5:Number(hi))+(half?0.5:0))*factor)
  }
  return [...found].filter(n=>n>0&&n<=86400).map(Math.round)
}
function stepTimer(s){
  return (selected.gap?[]:times(s[0])).map(n=>`<button class="time" data-time="${n}" aria-label="${t('计时','Start timer')} ${timestamp(n)}">${icon('Timer',16)} ${timestamp(n)}</button>`).join('')
}
function stepAllowance(r,i){
  const {minutes,wait,advance}=stepTiming(r,i,prepPortions(r))
  const total=durationLabel(minutes+(meal.extra[r.id]?.[i]||0))
  return [t('预留 '+total,'Allow '+total),wait?t('含等待 '+durationLabel(wait),'includes '+durationLabel(wait)+' waiting'):'',
    advance?t('提前准备另计','plus advance prep'):''].filter(Boolean).join(' · ')
}
function allowanceLabel(r,i){
  if(r.gap||referenceOnly(r))return ''
  return `<small class="step-allowance" data-allowance="${i}">${icon('Clock3',14)}<span>${stepAllowance(r,i)}</span></small>`
}
function step(r,i){
  const s=r.s[i]
  return `<li><span class="num">${String(i+1).padStart(2,'0')}</span><div>${pair(s)}${allowanceLabel(r,i)}${stepTimer(s)}${filmButton(r,i)}${visuals(r,i)}</div></li>`
}
function ingredients() {
  const r=selected
  $('#ingredients').innerHTML=`<div class="row"><h2>${t('食材','Ingredients')}</h2><span class="counter">${checked.length} / ${r.i.length}</span></div>
    <progress max="${r.i.length}" value="${checked.length}"></progress>
    ${portionPanel(r)}
    ${ingredientRows(r)}
    ${checked.length?action('reset',icon('RotateCcw',14)+t('清空勾选','Clear checks'),'reset'):''}`
}
function readChecks(r){
  const names=load('ingredients.'+r.id,null)
  if(names){
    const marked=new Set(names.map(name=>name==='快乐油'||name==='欢乐油'?'香油':name))
    if(r.id==='nnbAuEKvxSM'&&marked.has('全蛋'))marked.add('鸡蛋')
    return r.i.flatMap(([name],i)=>marked.has(name)?[i]:[])
  }
  // Earlier copies saved positions. Map those to the corrected list once it changes.
  const indices=load('checked.'+r.id,[]).map(i=>r.originalChecks?r.originalChecks[i]:i)
  return [...new Set(indices)].filter(i=>i>=0&&i<r.i.length)
}
function storeChecks(){
  save('ingredients.'+selected.id,checked.map(i=>selected.i[i][0]))
  ingredients()
}
function dish(){
  const r=selected
  const hasSteps=!r.gap&&r.s.length>0&&!r.reading
  const caption=r.level==='captions', chapters=r.level==='chapters'
  const progress=load('step.'+r.id,0)
  checked=readChecks(r)
  current=progress<r.s.length?progress:0
  document.title=editionTitle(r)+' · '+siteTitle
  $('#main').innerHTML=`
    <div class="back">${action('back',icon('ArrowLeft',17)+t('返回','Back'))}${bookmark(r)}</div>
    <div class="detail-top">
      ${picture(r)}
      <section>
        <div class="edition-tools"><div class="kicker"><i></i>${t(...levels[r.level])}</div>${compareButton(r)}</div>
        <h1>${pair([r.z,r.e])}</h1>
        ${chefLine(r,true)}
        <div>${scoreLine(r)}${scoreHelp()}</div>
        <div class="meta">${[r.families?editionDate(r):r.d,r.sec&&!r.families&&!r.bSeconds?t('视频 '+timestamp(r.sec),'Video '+timestamp(r.sec)):'',r.s.length?countSteps(r):''].filter(Boolean).join(' &nbsp; · &nbsp; ')}</div>
        <div class="links">${links(r)}</div>
        ${r.y&&Math.abs(r.bSeconds-r.sec)>60?`<p class="muted">${t('两平台片长相差超过一分钟，请按平台核对时间点。','Runtimes differ by over a minute. Use the timestamps for your platform.')}</p>`:''}
        ${r.i.length?`<div class="cook-options">${hasSteps?`${action('cook',icon('ChefHat',21)+(current?t('继续烹饪','Resume cooking'):t('开始烹饪','Start cooking')),'primary')}
          ${mealButton(r)}${r.y||r.b&&!r.bTitle?action('openGuide',icon('SquarePlay',18)+t('原片导览','Video guide'),'line'):''}`:mealButton(r)}</div>`:''}
      </section>
    </div>
    ${r.s.length&&referenceOnly(r)?`<div class="tip warning">${icon('CircleAlert')}${pair(['本期含生食或腌制水产。仅供了解技法，腌制不能可靠杀灭寄生虫。请彻底煮熟后食用。','This episode discusses raw or cured seafood. Curing does not reliably kill parasites. Treat the demonstration as reference only and cook seafood thoroughly.'])}</div>`:''}
    ${r.i.length&&r.s.length?`<div class="jump">
      <button data-jump="#ingredients">${t('食材','Ingredients')}</button>
      <button data-jump=".directions">${t('步骤','Steps')}</button>
      ${hasSteps?action('jumpCook',icon('ChefHat',17)+t('烹饪','Cook')):''}
    </div>`:''}
    <div class="body ${r.i.length?'':'solo'}">
      ${r.i.length?`<aside><div id="ingredients"></div>${dishTools(byId.get(r.id))}</aside>`:''}
      <section class="directions">
        <h2>${r.reading?countSteps(r):hasSteps?t('做法','Instructions'):r.s.length?t('已核实的部分','Documented steps'):t(...levels[r.level])}</h2>
        ${chapters&&!r.reading?`<p class="notice">${t('只按本集章节核实了操作顺序，未提供的细节见下方。','Only the sequence is confirmed by this episode’s chapter list. Missing details are listed below.')}</p>`:''}
        ${r.cues?action('transcript',r.reading?t('返回分步做法','Back to instructions'):chapters?t('查看原片章节','View video chapters'):t('查看时间轴字幕','View timed captions'),'line'):''}
        ${caption?`<p class="notice">${r.y?t('按本集字幕整理。时间码对应原片。','Adapted from this episode’s timed captions by '):t('仅有字幕档案，原片无法核实。','Archive only. The original video could not be verified. ')} ${external(r.credit,'老饭骨 · YTSubtitles')} · ${external('https://creativecommons.org/licenses/by-nc-sa/4.0/','CC BY-NC-SA 4.0')}</p>`:''}
        ${r.gap?`<div class="gap"><strong>${t('待核实','Missing details')}</strong>${pair(r.gap)}</div>`:''}
        ${r.reading?chapters?'<div id="cues"></div>':`
          <label class="search cue-find">${icon('Search')}<input type="search" id="cue-query" placeholder="${t('搜索字幕…','Search captions…')}"></label><div id="cues"></div>`:
          r.s.length?`<ol>${r.s.map((s,i)=>step(r,i)).join('')}</ol>`:
          `<p>${t('这期暂未找到可核实的书面做法，点击来源观看老饭骨的演示。','No reliable written method was found for this edition. Open the source above for Lao Fan Gu’s demonstration.')}</p>`}
      </section>
    </div>
    <section id="related"></section>`
  if(r.i.length)ingredients()
  if(r.reading){
    const cues=()=>{
      const q=searchText($('#cue-query')?.value||'')
      $('#cues').innerHTML=r.s.map(([z,e,sec],i)=>!searchText(z+e).includes(q)?'':
        `<div class="cue">${r.y?(canEmbedYT?filmButton(r,i):external(youtube(r.y,sec),timestamp(sec))):'<small>'+timestamp(sec)+'</small>'}<div>${pair([z,e])}${visuals(r,i)}</div></div>`).join('')||t('未找到字幕','No matching captions')
    }
    if(caption)$('#cue-query').oninput=cues
    cues()
  }
  const others=entries.filter(d=>d.id!==r.id&&d.s.length&&!d.families?.some(f=>r.families?.includes(f))&&(d.z.includes(r.z)||r.z.includes(d.z))&&Math.min(d.z.length,r.z.length)>=3)
  if(others.length)$('#related').innerHTML=`<h2>${t('相关菜品','Related dishes')}</h2><div class="grid">${others.slice(0,4).map(card).join('')}</div>`
}
function cooking() {
  const r=selected, s=r.s[current], last=current===r.s.length-1
  save('step.'+r.id,current)
  cook.innerHTML=`<div class="row cook-head"><strong>${esc(editionTitle(r))}</strong><button ${label('exit',t('退出','Close'))}>${icon('X',24)}</button></div>
    <progress value="${current+1}" max="${r.s.length}"></progress>
    <div class="kicker">${t('步骤','Step')} ${current+1} / ${r.s.length}</div>
    <details class="cook-amounts"><summary>${t('调整后用量','Adjusted ingredients')} · ${portionLine(r)}</summary>
      ${r.i.map(([z,e],i)=>{const p=ingredientPart(r,i);return `<div class="row">${pair([z,e])}<span>${amountText(scaledAmounts([p]))}<small>${amountTag(p)}</small></span></div>`}).join('')}</details>
    <div class="instruction" tabindex="-1" aria-live="polite">${pair(s)}</div>
    ${allowanceLabel(r,current)}
    <div>${stepTimer(s)}</div>
    ${filmButton(r,current)}
    ${visuals(r,current)}
    <div class="row controls"><button class="line" data-action="previous" ${current===0?'disabled':''}>${icon('ArrowLeft')}${t('上一步','Back')}</button>
    ${action(last?'finish':'next',last?t('完成','Finish')+icon('Check'):t('下一步','Next')+icon('ArrowRight'),'primary')}</div>`
  cook.append(timerNode)
  if(!cook.open) cook.showModal()
  else $('#cook .instruction').focus({preventScroll:true})
  cook.scrollTop=0
  showTimer()
}
const timerNode=$('#timer')
function remaining() {return timer.end?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.left}
function showTimer() {
  if(!timer){timerNode.innerHTML='';return}
  const left=remaining()
  const running=!!timer.end
  timerNode.innerHTML=`${icon('Timer')}<strong>${left?timestamp(left):t('时间到','Time’s up')}</strong>
    ${left?`<button ${label('pause',running?t('暂停','Pause'):t('继续','Resume'))}>${icon(running?'Pause':'Play',17)}</button>`:''}
    <button ${label('stop',t('取消计时','Dismiss timer'))}>${icon('X',17)}</button>`
}
function setTimer(next) {
  timer=next;save('timer',timer);showTimer()
}
setInterval(()=>{
  if(timer?.end && !timer.done) {
    if(remaining()===0){timer.done=true;save('timer',timer);showTimer()}
    else timerNode.querySelector('strong').textContent=timestamp(remaining())
  }
},500)
cook.onclose=()=>{
  document.body.append(timerNode)
  if(selected)dish()
}
function previousView(){
  try {return sessionStorage.getItem('lfg.back')||'recipes'} catch {return 'recipes'}
}
let mealReturn='meal'
function route(){
  const [route,id,stepNumber]=location.hash.slice(1).split('/')
  const roomAction=route==='meal'&&(id==='create'||id==='join')
  if(roomAction)history.replaceState(null,'','#meal')
  const returning=selected&&route===page&&(page!=='meal'||mealReturn===location.hash.slice(1))
  if(route==='meal')mealReturn=location.hash.slice(1)
  if($('#quantity-editor').open)$('#quantity-editor').close()
  if(viewer.open)viewer.close()
  if(cook.open)cook.close()
  if(versionDialog.open)versionDialog.close()
  const prior=!!selected
  selected=route==='dish'?byId.get(id):null
  if(selected?.other)selected=null
  const target=selected?(page||previousView()):['sources','saved','meal'].includes(route)?route:'recipes'
  if(!prior && selected) {
    scrollYBefore=window.scrollY
    try { sessionStorage.setItem('lfg.back',target) } catch {}
  }
  if(!selected && (!prior||page!==target)) {
    query=level=sort='';group=0;slide=0;limit=24;source='all'
  }
  page=target
  document.title=siteTitle
  header()
  if(selected)dish()
  else collection()
  if(roomAction)roomDialog(id)
  window.scrollTo(0,returning?scrollYBefore:0)
  if(selected&&stepNumber)document.querySelectorAll('.directions ol li')[Number(stepNumber)-1]?.scrollIntoView()
}
document.addEventListener('change',e=>{
  const input=e.target
  if(input.hasAttribute('data-ing')){
    const i=Number(input.dataset.ing)
    checked=input.checked?[...checked,i]:checked.filter(x=>x!==i)
    storeChecks()
    $(`[data-ing="${i}"]`).focus({preventScroll:true})
  }
})
document.addEventListener('click',e=>{
  if(e.target.closest('#versions a[href^="#dish/"]'))versionDialog.close()
  const button=e.target.closest('button')
  if(!button)return
  const d=button.dataset
  if(d.film!==undefined)showFootage(+d.film,Number(d.shot||0))
  if(d.visual!==undefined){
    if(viewer.open){
      showVisual(+viewer.dataset.step,+d.visual,true)
      viewer.querySelector('#visual-title').scrollIntoView()
    }
    else{
      const {forStep,recipe,phase}=button.closest('[data-for-step]').dataset
      if(recipe)taskView=taskGuide(byId.get(recipe),+forStep,phase)
      showVisual(+forStep,+d.visual)
    }
  }
  if(d.direction)turnVisual(+d.direction)
  if(d.lang) {
    lang=d.lang;save('lang',lang);header()
    selected?dish():collection()
    showTimer()
  }
  if(d.group||d.source){
    if(d.group)group=Number(d.group)
    else source=d.source
    limit=24
    for(const chip of $('#chips').children)chip.setAttribute('aria-pressed',chip===button)
    results()
    button.scrollIntoView({inline:'nearest',block:'nearest'})
  }
  if(d.layout){
    layout=d.layout
    save('layout',layout)
    for(const el of document.querySelectorAll('[data-layout]'))el.setAttribute('aria-pressed',el===button)
    const items=$('#results>div:not(.empty)')
    if(items)items.className=layout
  }
  if(d.action==='skip')($('#q')||$('#main')).focus()
  if(d.jump)$(d.jump).scrollIntoView({block:'start'})
  if(d.time){
    if(timer&&remaining()&&!confirm(t('替换当前计时？','Replace the running timer?')))return
    setTimer({end:Date.now()+Number(d.time)*1000})
  }
  switch(d.action){
    case 'transcript':{
      const r=byId.get(selected.id)
      selected=selected.reading?r:{...r,reading:true,s:r.cues}
      dish()
      $('.directions').scrollIntoView()
      break
    }
    case 'openGuide':showFootage(0);break
    case 'diagrams':showVisual(+viewer.dataset.step,0);break
    case 'closeVisual':viewer.close();break
    case 'compareCuts':{
      const i=+viewer.dataset.step, n=+viewer.dataset.item, row=visualRows(i)[n]
      viewer.dataset.from=n
      showVisual(i,Math.max(0,knifeBoard.indexOf(row)),true)
      break
    }
    case 'backToStep':showVisual(+viewer.dataset.step,+viewer.dataset.from);break
    case 'versions':compare(byId.get(d.id),d.tab&&Number(d.tab));break
    case 'closeVersions':versionDialog.close();break
    case 'prevSlide':case 'nextSlide':
      slide=(slide+heroes.length+(d.action==='prevSlide'?-1:1))%heroes.length;hero();break
    case 'save':{
      if(saved.has(d.id))saved.delete(d.id)
      else saved.add(d.id)
      save('saved',[...saved])
      if($('#saved-count'))$('#saved-count').textContent=saved.size||''
      for(const mark of document.querySelectorAll('.mark'))if(mark.dataset.id===d.id)mark.outerHTML=bookmark(byId.get(d.id),mark.className.replace('mark',''))
      if(!selected&&page==='saved')results()
      notify(saved.has(d.id)?t('已收藏','Recipe saved'):t('已移除','Removed from saved'))
      break
    }
    case 'more':limit+=24;results();break
    case 'filters':filters();break
    case 'resetFilters':level=sort='';limit=24;collection();$('#library').scrollIntoView();break
    case 'clear':query=level=sort='';group=0;source='all';collection();break
    case 'back':location.hash=page==='meal'?mealReturn:page;break
    case 'reset':checked=[];storeChecks();break
    case 'cook':case 'jumpCook':cooking();break
    case 'exit':cook.close();break
    case 'next':current++;cooking();break
    case 'previous':current--;cooking();break
    case 'finish':save('step.'+selected.id,0);cook.close();notify(t('完成！趁热享用。','Enjoy your meal!'));break
    case 'pause':setTimer(timer.end?{left:remaining()}:{end:Date.now()+timer.left*1000});break
    case 'stop':setTimer(null);break
  }
})
window.addEventListener('hashchange',route)
history.scrollRestoration='manual'
route()
showTimer()
