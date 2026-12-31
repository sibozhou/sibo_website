// Bilibili and YouTube are separate edits. Each shot has seconds, two labels and an optional matching diagram key.
const biliMoments={
  BV1huiXB9EkV:{4:[[497,'第二次煨，加入冬笋和香菇','Bamboo shoots and shiitakes in the second braise']]},
  BV1LJ4m1s78U:{5:[[357,'面团放上托板','Dough on the board'],[368,'往沸水里削面','Shaving noodles into the pot']]},
  BV17nbbzYEWs:[
    [[591,'带皮鱼肉改刀','Cutting the fillet']],
    [[629,'调酱汁','Mixing the sauce']],
    [[738,'烤前刷汁','Brushing on the sauce']],
    [[743,'鳗鱼烤制时间','Baking time for eel']]
  ],
  BV1nU4y1e7ka:[
    [[28,'土豆滚刀块','Roll-cut potato pieces'],[56,'小火炸土豆','Frying the potatoes gently','fry']],
    [[76,'茄子滚刀块','Roll-cutting the eggplant'],[90,'青椒三角块','Cutting pepper triangles','triangle']],
    [[115,'茄子下锅','Frying the eggplant'],[163,'复炸','The second fry','refry']],
    [[189,'调碗芡','Mixing the sauce']],
    [[234,'挂汁','Checking the glaze']]
  ],
  BV1FBsG6AEGA:[
    [[115,'姜切丁','Dicing ginger'],[136,'带鱼横划浅刀','Scoring the hairtail'],[158,'带鱼段和鱿鱼圈','Hairtail sections and squid rings','fishCuts']],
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
  'E0yTmVx4j8o':[8, 93, 145, 223],
  'OtebqOG_BYk':[19, 28, 64, 147],
  '478_IKg9ISc':[24, 96, 181, 286],
  'p7CExuQQWiA':[16, 56, 114, 150],
  '4aCrwDtTlfo':[22, 81, 255, 388],
}

// Local files cannot provide the HTTP referrer required by the YouTube embed.
const canEmbedYT=['http:','https:'].includes(location.protocol)
// The compact Bilibili player can hide its transport controls. Fit the regular layout on phones.
new ResizeObserver(([entry])=>{
  viewer.style.setProperty('--film-scale',Math.min(1,entry.contentRect.width/640))
}).observe(viewer)
function youtubeCue(r,i,shot=0){
  return r.s[i][2]??r.anchors?.[i]??youtubeMoments[r.y]?.[i]?.[shot]??draftCues[r.y]?.[i]
}
function youtubeLink(r,i,shot=0){
  if(!r.y)return ''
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
  if(!r.y&&(!r.b||r.bTitle))return ''
  const sec=r.s[i][2]
  const shots=stepShots(r.b?.[0],i)
  const n=key&&shots?Math.max(0,shots.findIndex(s=>s[3]===key)):0
  const time=shots?.[n][0]??(canEmbedYT?youtubeCue(r,i):undefined)
  const caption=sec!==undefined?timestamp(sec):time!==undefined?
    (shots?'Bilibili':draftCues[r.y]?t('字幕草稿','Draft cue'):'YouTube')+' · '+timestamp(time):t('站内看整期','Play full episode here')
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
    <div class="links">${src?ytLink:''}${bilibili}${visuals.length?action('diagrams',icon('Grid2X2',15)+t('本步图片','Step images'),'compare'):''}</div>
    <small>${t('在 YouTube 设置中选择画质。登录后，可在支持的视频上选择 Premium 画质。','For HD, open YouTube and use Settings → Quality. Sign in for Premium options where available.')}</small>
    <div class="visual-source"><strong>${esc(editionTitle(r))}</strong>${pair(s)}</div>`
  if(!viewer.open)viewer.showModal()
  viewer.scrollTop=0
}
viewer.addEventListener('close',()=>{
  if(!viewer.open&&viewer.querySelector('.film-stage'))viewer.replaceChildren()
})
