// Planning allowances, in whole minutes. Only use this edition's instructions.
function stepTiming(r,i){
  const original=r.s[i][0]
  // Ingredients described as already soaked must be ready before this step.
  const work=original.replace(/泡了?[\d–-]+个?(?:分钟|小时)的|（[^（）]*提前泡\d+小时）/g,'')
  const advance=work!==original||/一晚|一夜|一宿|过夜|隔夜|头一天|前一天|数小时|提前[^，。]{0,7}泡(?![^，。]{0,7}(?:分钟|小时|天))/.test(
    original.replace(/(?:也可|或|原片焖)[^，。]*(?:隔夜|过夜|一晚)|或提前泡[^）]*|一夜，赶时间可/g,''))
  const digits={一:1,二:2,两:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9}
  // Prefer the demonstrated method, or the first listed option if unspecified.
  // Keep the original text in the UI, including all alternative timings.
  const text=work
    .replace(/^普通锅[^。]*。节目为省时改用(?=高压锅)/,'')
    .replace(/(?:传统小火炖|如果用高压锅|或(?:者)?(?:用高压锅|普通锅|加水、盐、酒电高压锅|短冻))[^。]*/g,'')
    .replace(/，(?:喜欢软烂蒸|切片约|鸭已很软可缩至)[^，。]*(?:分钟|小时)|如果排骨小块蒸\d+分钟，/g,'')
    .replace(/(\d+[-–至到]\d+小时)，以约([^，。]+)为宜/g,'$2')
    .replace(/鸡煮25分钟后|鸡肉炖40分钟后|肉卤汁儿小火熬25分钟后/g,'')
    .replace(/第[一二三四五六七八九]天|头一天|前一天|（高压锅）或[^。]*|，合计[1一]小时/g,'')
    .replace(/[（(](?:高压锅|普通锅|没高压锅|或|也可以|如果鸡特别嫩|每\d+分钟翻|烤至|正面|放鲍鱼后|芝麻面朝上)[^）)]*[）)]/g,'')
    .replace(/原说明关火焖[^。]*|另提燃气灶[^。]*|有时间推[^。]*/g,'')
    .replace(/([一二三四五六七八九]?)十([一二三四五六七八九]?)(?=分钟|秒|小时|天)/g,(_,a,b)=>(digits[a]||1)*10+(digits[b]||0))
    .replace(/[一二两三四五六七八九](?=个?[半多]?(?:小时|分钟|分半|天|秒|[-–—至到]))/g,n=>digits[n])
    .replace(/(\d+)个半(?=小时|[-–—到至])/g,'$1.5')
    .replace(/(\d+)分(?:钟)?(\d+)秒/g,(_,m,s)=>(+m*60 + +s)+'秒')
    .replace(/(\d+)分半钟?/g,'$1.5分钟')
    .replace(/(\d+)个?小时(\d+)分钟/g,(_,h,m)=>(+h*60 + +m)+'分钟')
    .replace(/(\d+)、(?=\d+分钟)/g,'$1–')
  const spans=text.matchAll(/(半|\d+(?:\.\d+)?)\s*个?(多?)(分钟|小时|秒|天)(半)?/g)
  const monitor=/不停|不断|搅动|搅拌防|中途|翻面|防[粘糊]|全程|大火|猛火|旺火|高火|油炸|煎炸|高压|压力锅|加压|上压|后压|油温|复炸/.test(text)
  let total=0,last=0,end=0,wait=0,waitEnd=0,waitAt=0
  for(const m of spans){
    const before=text.slice(end,m.index)
    end=m.index+m[0].length
    const unit={分钟:1,小时:60,秒:1/60,天:1440}[m[3]]
    let duration=((m[1]==='半'?0.5:+m[1])+(m[4]?0.5:0))*unit
    if(m[2])duration+=unit===60?15:5
    // A repeated total or midpoint is not another cooking interval.
    if(total&&/合计|一共|总共|随后报|全程不超过/.test(before)){
      total=Math.max(total,duration)
      wait=0
      continue
    }
    if(last&&(/^[-–—到至~]$/.test(before)||/中途/.test(before)||/^的时候翻|^时翻/.test(text.slice(end)))){
      const extend=wait&&waitEnd===total
      total+=Math.max(0,duration-last)
      last=Math.max(last,duration)
      if(extend){wait=Math.floor(last);waitEnd=total;waitAt=end}
      continue
    }
    if(duration===last&&/^后/.test(text.slice(end))&&/^，$|表面可以压/.test(before))continue
    total+=duration
    last=duration
    // Reserve the cook for all but the longest explicitly passive interval.
    const rest=/(?:腌|泡|浸|饧|醒|静置|冷藏|冷冻|冰箱|发酵|回油|返油)[^，。；炒煎炸煮蒸烤压]{0,8}$/.test(before)||/回油/.test(text.slice(end,end+4))
    const simmer=/(?:炖|焖|煨|蒸|小火煮|小火煲)[^，。；]{0,8}$/.test(before)
    if(duration>=5&&duration>wait&&!/同时|期间|其间|趁此|这段时间/.test(text)&&(rest||simmer&&!monitor)){
      wait=Math.floor(duration)
      waitEnd=total
      waitAt=end
    }
  }
  // Untimed work is budgeted by technique, with extra time for longer prep.
  const cuts=(text.match(/切|剁|去皮|去骨|改刀|去壳|剥/g)||[]).length
  let active=Math.min(10,1+Math.ceil(text.length/40)+2*cuts)
  if(total>0&&total<=1&&!cuts&&text.length<=36&&!/油温|加热|烧热|热油|重复|沸|冷水/.test(text))active=0
  if(/几分钟/.test(text))active+=5
  if(/揉|和面|擀|包馅|拆骨|剔骨/.test(text))active+=5
  if(/冷水下锅|煮沸|烧开|焯水|水开|水沸|预热/.test(text))active+=5
  if(/高压|压力锅|上汽后压|泄压/.test(text))active+=10
  if(!total){
    if(/(^|[^略])炖(?!好|过|完|一会)|慢煮|小火煨|小火焖/.test(text))active+=25
    else if(/略炖|炖一会/.test(text))active+=3
    else if(/慢炸|炸至|炸熟|复炸|收汁|烙熟|煮熟|蒸熟|烤熟/.test(text))active+=6
    else if(/煎|炸|烤|煮|蒸|焯|煸|小火/.test(text))active+=3
  }
  const after=text.slice(waitAt).replace(/(?:也可|原说明|原文|家常可|未注明)[^。]*/g,'')
  const resume=/[盖取捞加盛装撇淋切拌撒翻夹冲刷揉拣倒篦捏挑晾拆捣搟择浇焙炸炒滤沥挤铺剁扎搓扣]|出锅|调味|过筛|关火|改刀|上桌|冷却|去[骨掉壳]|分[成剂]/.test(after)
  const finish=wait&&(total>waitEnd||resume)
    ?Math.ceil(total-waitEnd)+Math.min(8,1+Math.ceil(after.length/20)):0
  return {minutes:active+Math.ceil(wait?waitEnd:total)+finish,wait,finish,advance}
}
