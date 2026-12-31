// Bilibili and YouTube are separate edits. Each shot has seconds, two labels and an optional matching diagram key.
const biliMoments={
  BV1nU4y1e7ka:[
    [[28,'土豆滚刀块','Roll-cut potato pieces'],[56,'小火炸土豆','Frying the potatoes gently','fry']],
    [[76,'茄子滚刀块','Roll-cutting the eggplant'],[90,'青椒三角块','Cutting pepper triangles','triangle']],
    [[115,'茄子下锅','Frying the eggplant'],[163,'复炸','The second fry','refry']],
    [[189,'调碗芡','Mixing the sauce']],
    [[234,'挂汁','Checking the glaze']]
  ],
  BV1FBsG6AEGA:[
    [[115,'姜切丁','Dicing ginger'],[136,'带鱼改刀','Cutting hairtail'],[158,'带鱼段和鱿鱼圈','Hairtail sections and squid rings','fishCuts']],
    [[231,'开水烫鱼','Scalding the fish']],
    [[265,'炸香小料','Frying the aromatics']],
    [[270,'下鱼','Adding the fish'],[317,'加盖焖鱼','Covering the wok','fishBraise']],
    [[407,'汤汁收浓','Reducing the sauce'],[429,'成菜的浓度','Sauce on the plate','fishSauce']]
  ],
  BV1kEg6zZEfV:[
    [[100,'五花肉切丁','Dicing the pork belly'],[141,'切葱','Cutting the scallion','chop']],
    [[183,'澥开两种酱','Loosening the two pastes']],
    [[210,'八角入油','Frying the star anise'],[241,'下肉丁开始煸炒','Adding the pork to render its fat','rendered'],[287,'倒酱','Adding the paste','addLiquid']],
    [[304,'熬酱','Simmering the sauce'],[374,'反油','Oil rising to the surface','redOil']],
    [[383,'下葱花','Stirring in the scallion']],
    [[481,'切好的面码','Finished cuts on the noodles'],[489,'面码和青蒜','Toppings and green garlic']],
    [[459,'浇酱','Adding the sauce'],[465,'先拌面','Mixing the noodles','mix'],[481,'再加面码','Adding the toppings','layer']]
  ]
}
// Same subjects as above, found separately in the YouTube player.
const youtubeMoments={
  mJzFaN2Zb8o:[[27,54],[74,91],[115,159],[188],[234]],
  GUmZznK7eZQ:[[113,136,156],[231],[260],[269,314],[406,427]],
  qXuAO6Jes_0:[[123,154],[183],[215,241,285],[306,374],[383],[481,489],[456,465,481]]
}
// Relevant dialogue in each entry's linked YouTube subtitle draft, rounded down to seconds.
const draftCues={
  'Zs5QwiL0YOY':[41, 127, 207, 291],
  'BIxjLqBrH8A':[47, 157, 280, 298, 342],
  'lffLyvf2HsI':[22, 162, 211],
  'AhmhPQpmZ7o':[15, 253, 358, 411, 481],
  'ungR-Wwyf3M':[52, 11, 116, 180, 282],
  'uWMKzJ9rZr4':[8, 111, 135, 217],
  'klJObo8G_JE':[20, 85, 145, 178, 208],
  'ELlHNUTYOxE':[5, 33, 89, 117],
  'pOFaEChAzBM':[4, 81, 118],
  'CULo4nUgrP0':[20, 99, 152, 159, 300],
  'rUs2d_SKmgM':[12, 161, 258, 302],
  'kkDMedK6B1k':[37, 128, 148, 282],
  '44m3d8HeKqg':[18, 109, 223, 358],
  'TkgjiVqnwaw':[31, 140, 203, 297],
  'qSgmu7AdSjE':[12, 92, 176, 256],
  '2-bexVlEXxg':[10, 71, 114, 188],
  '0yU12JYTPY0':[9, 95, 121],
  'e2592QD24pg':[17, 55, 101],
  'E0yTmVx4j8o':[8, 93, 145, 223],
  'lVq8-9W7WhU':[15, 96, 113],
  'OtebqOG_BYk':[19, 28, 64, 147],
  '478_IKg9ISc':[24, 96, 181, 286],
  'p7CExuQQWiA':[16, 56, 114, 150],
  'GO-30usPuQU':[106, 265, 342],
  '4aCrwDtTlfo':[22, 81, 255, 388],
}

// Separate Lao Fan Gu examples. Each pair refers to a video and a zero-based caption or chapter.
const lessonCues={
  crosshatch:['jTImkHK-l3I',42],
  skinGrid:['PeIY_FTyhIA',46],
  cross:['OHAE8fGxonQ',6],
  shrimpBack:['7KL0DRKuKm8',6],
  shell:['GocGdeL2ahc',2],
  devein:['x64DnBAef0Y',25],
  roll:['fG9boBo9OQg',36],
  willow:['qJh0sMuZivs',0],
  bias:['kvLep5XDwcE',35],
  across:['p9rEI5ezxQQ',5],
  diamond:['qkNhxqsPWZ4',32],
  domino:['9jGg8lsGlfY',4],
  scallion:['S169ctV_Dvc',41],
  score:['jRSjhCewH3Y',19],
  fillet:['bZeeoBm5pPA',0],
  debone:['kYgkRNVqnxs',1],
  trim:['IKCLukES7-s',7],
  tenderize:['p9rEI5ezxQQ',6],
  peel:['XN1DGUjeRVc',9],
  grate:['DcpbK5BffQc',26],
  smash:['32Gf4DAnpJg',26],
  dice:['7Xf85_7exko',0],
  julienne:['rhVwKmnQHik',1],
  strips:['Rev4LJsvpfo',33],
  segments:['mysEwCOC5X4',28],
  cubes:['e5RWjsJP3Ng',48],
  puree:['gX5KsCIcloc',38],
  mash:['aXYJgE0dtNA',9],
  minceMeat:['-q4dKbHWbfw',90],
  mince:['QoluxOcb2lA',36],
  chop:['kpA7rFpNE7Q',28],
  slices:['bZeeoBm5pPA',4],
  halve:['P-N0x8sJ9Ig',44],
  star:['tev7R7qtpEk',54],
  cassia:['Mlcc3edREa0',46],
  bay:['G4CBtbGBy8Q',49],
  peppercorn:['bw4qFvc1eCU',2],
  chile:['bqKiCta9Yr0',77],
  clove:['tev7R7qtpEk',23],
  fennel:['Mlcc3edREa0',41],
  tsaoko:['tev7R7qtpEk',43],
  nutmeg:['Mlcc3edREa0',56],
  chunks:['Pn0PyUe5tx8',19],
  wedge:['Pn0PyUe5tx8',159],
  doubleCoil:['YrK7oHWjHD4',85],
  moonMold:['04C3ll-BaEw',111],
  pleat:['lBbFpfyAV7M',124],
  bun:['-q4dKbHWbfw',282],
  stuff:['uFizmfmLkaw',37],
  patty:['gWEh87L7T5M',84],
  ball:['7KL0DRKuKm8',65],
  foldDough:['085dZmraG4M',147],
  rollUp:['GNM98pBx_m0',54],
  seal:['085dZmraG4M',151],
  fillWrapper:['04C3ll-BaEw',97],
  crumbs:['pF0W66WuYFg',70],
  flourCoat:['NmG6KB5NQ4o',163],
  mixBatter:['bw4qFvc1eCU',3],
  velvet:['qJh0sMuZivs',1],
  doughRope:['gWEh87L7T5M',76],
  portions:['QoluxOcb2lA',110],
  rollOut:['7ScEUrKunjY',55],
  proof:['GNM98pBx_m0',104],
  knead:['8-p6cq6s8Ts',52],
  doughMix:['ngBCZxri3-s',10],
  restDough:['ngBCZxri3-s',95],
  pale:['xTlNLLaaKh4',88],
  golden:['d_FmTf3cv-k',24],
  toasted:['085dZmraG4M',170],
  auburn:['mysEwCOC5X4',192],
  caramel:['VqpRL_s-HEU',105],
  reduce:['GocGdeL2ahc',4],
  thinGlaze:['UvDvRipKsNA',142],
  thicken:['qkNhxqsPWZ4',94],
  thick:['9EEI9DWwlqs',94],
  simmer:['IKCLukES7-s',165],
  rolling:['VgXbZspMnd8',77],
  bubbling:['D6XF8uxwwJg',181],
  skimFoam:['l-SaXhhOTHc',1],
  skimFat:['Pn0PyUe5tx8',166],
  redOil:['j3djtbkLcHA',152],
  rendered:['VgXbZspMnd8',36],
  translucent:['-duq0FIfowk',33],
  bind:['hgN4RnKhH1E',133],
  eggSet:['RT9tmSnpziI',64],
  gel:['N2CtbhIhn_s',67],
  coat:['bw4qFvc1eCU',6],
  cool:['d_FmTf3cv-k',28],
  chill:['lBbFpfyAV7M',102],
  freeze:['kTrz1ByMTeU',62],
  groundSpice:['1ZQaWTyra2E',40],
  sauceCoat:['-duq0FIfowk',37],
  heatOil:['pF0W66WuYFg',79],
  lowFlame:['xTlNLLaaKh4',83],
  highFlame:['Tgf3OzLID2o',137],
  toast:['bw4qFvc1eCU',2],
  pickOut:['8cVmzTx_jeI',197],
  grain:['p9rEI5ezxQQ',5],
  bird:['nqHMWAbLldU',15],
  clean:['Tgf3OzLID2o',31],
  poke:['XIFhuncNUQk',10],
  prune:['GocGdeL2ahc',0],
  scaleFish:['hgN4RnKhH1E',191],
  pull:['qDKmbwiCmNE',63],
  pressDown:['0RY7dX4iXKA',126],
  sideDishes:['VgXbZspMnd8',90],
  blanch:['bZeeoBm5pPA',8],
  pressure:['l-SaXhhOTHc',2],
  steam:['bw4qFvc1eCU',1],
  braise:['8kBl5KVoDYw',128],
  bake:['04C3ll-BaEw',137],
  refry:['bw4qFvc1eCU',9],
  fry:['kYgkRNVqnxs',4],
  sear:['GocGdeL2ahc',1],
  scent:['Tt959-hPKh0',56],
  stirFry:['jsDifBvIFLo',6],
  boil:['TemdMRwAEZQ',97],
  drain:['TemdMRwAEZQ',107],
  strain:['aXYJgE0dtNA',11],
  cold:['v3nZmhE-zbQ',46],
  marinate:['xHVWLsaLvGA',3],
  soak:['Mlcc3edREa0',38],
  beat:['G_xJARjG3lI',26],
  mix:['bw4qFvc1eCU',3],
  drizzle:['GocGdeL2ahc',4],
  garnish:['YFE6_MR5VP4',60],
  serve:['7KL0DRKuKm8',139],
  spiceBag:['Mlcc3edREa0',151],
  dip:['v3nZmhE-zbQ',41],
  spread:['GNM98pBx_m0',49],
  layer:['oIMCCi78aa4',66],
  dry:['8cVmzTx_jeI',73],
  season:['qJh0sMuZivs',4],
  addLiquid:['bqKiCta9Yr0',92],
  prep:['kYgkRNVqnxs',0],
}

// Local files cannot provide the HTTP referrer required by the YouTube embed.
const canEmbedYT=['http:','https:'].includes(location.protocol)
// The compact Bilibili player can hide its transport controls. Fit the regular layout on phones.
new ResizeObserver(([entry])=>{
  viewer.style.setProperty('--film-scale',Math.min(1,entry.contentRect.width/640))
}).observe(viewer)
function youtubeCue(r,i,shot=0){
  return r.s[i][2]??youtubeMoments[r.y]?.[i]?.[shot]??draftCues[r.y]?.[i]
}
function youtubeLink(r,i,shot=0){
  const yt=youtubeCue(r,i,shot)
  const label=yt===undefined?t('整期','Full episode'):(draftCues[r.y]?t('字幕草稿 ','Draft cue '):'')+timestamp(yt)
  return external(youtube(r.y,yt),'YouTube · '+label)
}
function stepShots(bvid,i){
  const paired=biliMoments[bvid]?.[i]
  if(paired)return paired
  const frames=episodeFrames[bvid]?.[i+1]
  if(!frames)return
  return Object.entries(frames).map(([key,time])=>{
    const [zh,en]=frameNotes[bvid+'_'+time]||techniqueByKey.get(key).slice(2,4)
    return [time,zh,en,key]
  })
}
function filmButton(r,i,key){
  if(!r.y)return ''
  const sec=r.s[i][2]
  const shots=stepShots(r.b?.[0],i)
  const n=key&&shots?Math.max(0,shots.findIndex(s=>s[3]===key)):0
  const time=shots?.[n][0]??(canEmbedYT?youtubeCue(r,i):undefined)
  const caption=sec!==undefined?timestamp(sec):time!==undefined?
    (shots?'Bilibili':t('字幕草稿','Draft cue'))+' · '+timestamp(time):t('站内看整期','Play full episode here')
  const watch=`<button class="watch" data-film="${i}" ${n?'data-shot="'+n+'"':''} aria-haspopup="dialog">${icon('SquarePlay',17)}${caption}</button>`
  if(sec!==undefined)return canEmbedYT?watch:youtubeLink(r,i)
  return `<div class="film-links">${youtubeLink(r,i,n)}${canEmbedYT||r.b&&!r.bTitle?watch:''}</div>`
}
function showFootage(i,shot=0){
  const r=selected, s=r.s[i]
  const bvid=!r.bTitle&&r.b?.[0]
  const shots=stepShots(bvid,i)
  const bt=shots?.[shot][0], yt=youtubeCue(r,i,shot)
  const useBili=bvid&&(shots||!canEmbedYT||yt===undefined)
  const src=useBili?`https://player.bilibili.com/player.html?bvid=${bvid}&t=${bt??0}&autoplay=1&muted=1&danmaku=0`:
    canEmbedYT?`https://www.youtube-nocookie.com/embed/${r.y}?start=${Math.floor(yt??0)}&playsinline=1`:''
  const bilibili=bvid?external('https://www.bilibili.com/video/'+bvid+'/'+(shots?'?t='+bt:''),'Bilibili · '+(shots?timestamp(bt):t('整期','Full episode'))):''
  const ytLink=youtubeLink(r,i,shot)
  const where=s[2]!==undefined?timestamp(s[2]):(r.level==='tips'?t('笔记','Note'):t('步骤','Step'))+' '+(i+1)+' / '+r.s.length
  viewer.dataset.step=i
  if(!viewer.querySelector('.film-stage')){
    viewer.innerHTML=`<div class="row"><span class="kicker" id="visual-title"></span>
      <div class="visual-arrows">
        ${cook.open?'':`<button class="film-prev" aria-label="${t('上一步','Previous step')}">${icon('ChevronLeft')}</button><button class="film-next" aria-label="${t('下一步','Next step')}">${icon('ChevronRight')}</button>`}
        <button ${label('closeVisual',t('关闭','Close'))}>${icon('X',22)}</button>
      </div></div>
      <div class="film-stage"></div>
      <div class="film-notes" aria-live="polite"></div>`
  }
  $('#visual-title').textContent=t('老饭骨原片','Original video')+' · '+where
  if(!cook.open){
    $('.film-prev').dataset.film=i-1
    $('.film-prev').disabled=i===0
    $('.film-next').dataset.film=i+1
    $('.film-next').disabled=i===r.s.length-1
  }
  // Keep playback position when reading successive steps of the same full episode.
  const stage=$('.film-stage')
  stage.classList.toggle('bili',!!useBili)
  if(!src)stage.innerHTML=ytLink
  else if(stage.dataset.src!==src||shots){
    stage.innerHTML=`<iframe title="${esc(editionTitle(r))}" src="${esc(src)}" allow="autoplay; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    stage.dataset.src=src
  }
  const note=(useBili?bt:yt)===undefined?t('整期播放 · 本步时间点尚未核实，请拖动进度条查找。','Full episode. No verified time for this step. Use the player to find it.'):
    !useBili&&draftCues[r.y]?t('时间点来自字幕草稿，画面可能稍后出现。','The draft caption marks the dialogue. The action may follow later.'):''
  const visuals=findVisuals(r,i)
  $('.film-notes').innerHTML=`
    ${shots?`<div class="film-shots">${shots.map(([sec,z,e],n)=>`<button data-film="${i}" data-shot="${n}" aria-pressed="${n===shot}"><b>${timestamp(sec)}</b>${pair([z,e])}</button>`).join('')}</div>`:''}
    ${note?`<small>${note}</small>`:''}
    <div class="links">${src?ytLink:''}${bilibili}${visuals.length?action('diagrams',icon('Grid2X2',15)+t('本步图解','Diagrams'),'compare'):''}</div>
    <small>${t('在 YouTube 设置中选择画质。登录后，可在支持的视频上选择 Premium 画质。','For HD, open YouTube and use Settings → Quality. Sign in for Premium options where available.')}</small>
    <div class="visual-source"><strong>${esc(editionTitle(r))}</strong>${pair(s)}</div>
    ${lessons(r,i,visuals,!shots)}`
  if(!viewer.open)viewer.showModal()
  viewer.scrollTop=0
}
viewer.addEventListener('close',()=>{
  if(!viewer.open&&viewer.querySelector('.film-stage'))viewer.replaceChildren()
})

// Hand-checked demonstrations use the same step and shot indices as the video guide.
const filmedExamples={
  roll:['mJzFaN2Zb8o',1,0], triangle:['mJzFaN2Zb8o',1,1], refry:['mJzFaN2Zb8o',2,1],
  sauceCoat:['mJzFaN2Zb8o',4,0], dice:['qXuAO6Jes_0',0,0], star:['qXuAO6Jes_0',2,0],
  redOil:['qXuAO6Jes_0',3,1], thick:['GUmZznK7eZQ',4,1]
}
function julienneChapters(step){
  const refs=[]
  if(/肉丝|肉切丝/.test(step))refs.push(['jsDifBvIFLo',0])
  if(/鱼丝|鱼肉切丝/.test(step))refs.push(['bZeeoBm5pPA',5])
  const shredded=step.replace(/洋葱/g,'').split(/[，。；]/).filter(s=>/丝|切得与面条一样细/.test(s))
  for(const [i,name] of ['土豆','尖椒','黄瓜','胡萝卜','姜','葱'].entries())
    if(shredded.some(s=>s.includes(name)))refs.push(['rhVwKmnQHik',i+1])
  return refs.length?refs:[lessonCues.julienne]
}
// Keep examples from other recipes visibly separate from the episode for this step.
function lessons(r,i,rows,open=false){
  const links=new Map()
  function add(source,name,time){
    const url=youtube(source.y,time)
    links.set(url,external(url,name+' · '+t(source.z,source.e)+' · '+timestamp(time)))
  }
  for(const [key,,z,e] of rows){
    const example=filmedExamples[key]
    if(example){
      const [id,step,shot]=example
      const source=byId.get(id)
      if(source!==r){
        const time=youtubeCue(source,step,shot)
        add(source,t(z,e),time)
        continue
      }
    }
    if(!lessonCues[key])continue
    const refs=key==='julienne'?julienneChapters(r.s[i][0]):[lessonCues[key]]
    for(const [id,n] of refs){
      const source=byId.get(id)
      if(source===r)continue
      const [zh,en,time]=source.s[n]
      add(source,source.level==='chapters'?t(zh,en):t(z,e),time)
    }
  }
  if(!links.size)return ''
  return `<details class="lessons" ${open?'open':''}>
    <summary>${t('其他集的技法示例','Technique examples from other episodes')} (${links.size})</summary>
    <small>${t('老饭骨 YouTube 画面、章节或字幕时间点。食材及用量以本步为准。','YouTube times come from video, chapters or captions. Follow this recipe for ingredients and amounts.')}</small>
    ${[...links.values()].join('')}</details>`
}
