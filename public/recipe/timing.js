// Planning allowances, in whole minutes. Only use this edition's instructions.
function stepTiming(r,i,portions=2){
  const original=r.s[i][0]
  // Ingredients described as already soaked must be ready before this step.
  const work=original.replace(/泡了?[\d–-]+个?(?:分钟|小时)的|（[^（）]*提前泡\d+小时）/g,'')
  const advance=work!==original||/冷藏解冻|冷藏(?:至完全|静置)?(?:凝固|定型)|除夕开封|放置发酵|一晚|一夜|一宿|过夜|隔夜|头一天|前一天|数小时|提前[^，。]{0,7}泡(?![^，。]{0,7}(?:分钟|小时|天))/.test(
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
    .replace(/一刻钟/g,'15分钟')
    .replace(/十[几多]分钟/g,'10多分钟')
    .replace(/几十秒/g,'数秒')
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
    if(/每面煎(?:\d+[-–至到])?$/.test(before))duration*=2
    // These require attention at intervals, not a single uninterrupted wait.
    const changes=before.match(/换水(\d+)次，每$/)
    const turns=text.slice(end).match(/^翻一次锅，一共翻(\d+)次/)
    if(changes||turns)duration*=Number((changes||turns)[1])
    // A repeated total or midpoint is not another cooking interval.
    if(total&&/合计|一共|总共|随后报|全程不超过/.test(before)){
      total=Math.max(total,duration)
      wait=0
      continue
    }
    if(last&&duration<=last&&/^(?:的?时候|时)[翻捞加]/.test(text.slice(end))){
      wait=0
      continue
    }
    if(last&&/^[-–—到至~]$/.test(before)){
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
  const after=wait?text.slice(waitAt).replace(/(?:也可|原说明|原文|家常可|未注明)[^。]*/g,''):''
  const resume=/[盖取捞加盛装撇淋切拌撒翻夹冲刷揉拣倒篦捏挑晾拆捣搟择浇焙炸炒滤沥挤铺剁扎搓扣]|调色|过箩|刻[一二三四五六七八九0-9]|洗净|吸干|蘸|碾碎|放进汤|，点香油|出锅|调味|过筛|关火|改刀|上桌|冷却|去[骨掉壳]|分[成剂]/.test(after)
  const before=wait?text.slice(0,waitAt):text
  const setup=i===0?Math.ceil(r.i.length/6):0
  const active=setup+homeWork(r,before,wait?waitEnd:total,portions)
  const finish=wait&&(total>waitEnd||resume)
    ?Math.ceil(total-waitEnd)+homeWork(r,after,total-waitEnd,portions):0
  // A soak before steaming needs no burner or steamer until the cook returns.
  const heatAfterWait=finish>0&&!/锅|火|炉|焯|炒|煮|炖|蒸|炸|烤|煎|烫/.test(before)&&/蒸|焯|煮|烤|煎|下锅|电饭|高压|开水烫/.test(after)
  return {minutes:active+Math.ceil(wait?waitEnd:total)+finish,wait,finish,advance,heatAfterWait}
}

// Minutes to reserve around the stated durations for one home cook.
// Two adult portions are the reference. Knife work shares some setup,
// while each dumpling still needs its own wrapper and filling.
function homeWork(r,text,timed,portions){
  const count=re=>(text.match(re)||[]).length
  const cuts=count(/切(?!好[的后]|记|勿|忌)|剁(?!好的|椒)|改刀|斜片|剞|片成|片下|横片|划刀|花刀|一字刀|剪段|斩块/g)
  const wash=/洗净|冲净|洗干净|清洗|搓洗|刷洗|吸干|擦干|洗掉|清理干净|收拾干净/.test(text)
  const boil=/[冷凉]水下锅|煮沸|煮开|烧开|水开|水沸|开锅(?!盖)|煮至微开|沸腾|焯(?!好|过|熟的)|烧一锅开?水|准备.{0,6}开水|开水烫/.test(text)
  // Keep brief, continuous wok work together. Extra time here would
  // suggest leaving a hot pan between two precisely timed actions.
  if(timed>0&&timed<=1&&!cuts&&!wash&&!boil&&text.length<=36&&
    !/油温|加热|烧热|热油|重复|冷水|去两头|料理机|转入|打个|蒸锅|码盘/.test(text))return 0

  // Gathering and measuring seasonings is mostly fixed per dish.
  const measures=Math.max(count(/、/g),count(/少许|(?:\d+|半|一|两)(?:克|勺|粒|毫升|g|片|个|小勺)/g))
  let fixed=2+Math.floor(text.length/36)+Math.max(0,Math.floor((measures-2)/2))
  // Allow for each cutting task, plus the harder operations in that phase.
  let prep=2*cuts
  if(cuts&&/切.{0,3}丝|细末|薄片|薄而|细丁|小丁|火柴棍|斜片|花刀|瓦片|剞|贴骨/.test(text))prep+=2
  if(/去皮|削皮|去壳|去核|剥皮|刮皮|刮净|刮干净|剥蒜|挑筋|搓掉|剥出来/.test(text))prep+=3
  if(wash)prep+=2
  if(/去骨|剔骨|(?<!抖)脱骨|拆[骨肉]|拆去.{0,4}骨|剔除.{0,3}骨|剔下|去掉.{0,3}骨/.test(text))prep+=/整鸡|整鸭|鸭子|全部|整只|整禽|整脱|羊腿/.test(text)?16:9
  if(/虾线|虾壳|虾枪|剥虾|开背/.test(text))prep+=10
  else if(/去鳞|去鳃|净膛|去.{0,3}内脏|清净内腔|去肠|去头(?!尾)|收拾干净|鳍|黑膜|燎皮|去毛|烧焦/.test(text))prep+=5
  if(/调[汁酱糊]|兑汁|调匀|搅匀|拌匀|抓匀|搅打|打散|过筛|过滤|拍碎|拍松|打结|碾碎|分离|压碎/.test(text))fixed+=/重新搅匀|切末|拍碎|拍松/.test(text)?1:2
  if(!cuts&&/备好|准备/.test(text))prep+=2*count(/[葱蒜姜果菜茄椒瓜卜头][碎末米丝丁]/g)
  if(/上浆|逐[个块片只]|一[个片块]一[个片块]|拍粉|裹上|蘸.{0,4}蛋液|抹糊|多次|分批/.test(text))prep+=3
  if(/和面(?!粉|条)|揉面|揉[匀好光至]|摔至光滑|再揉|搋面|成絮状|和成面团/.test(text))prep+=7
  // Rolling and filling a tray takes longer than mixing one bowl.
  const roll=/[擀搟](?!面杖)/.test(text)
  const fill=/包(?:[入好进住严起]|馅(?!不)|饺|月饼|包子|成[饺包卷花])|包上(?!保鲜膜)|封口|收口|装馅|捏紧|放馅|裹牢/.test(text)&&!/料包|保鲜膜包|包上锡纸|豆包布/.test(text)
  if(/饺子|馄饨|锅贴|烧卖|烧麦|包子|汤包/.test(r.z)){
    fixed+=Math.ceil(portions*((roll?7:0)+(fill?7:0)))
  }else{
    if(roll)prep+=7
    if(fill)prep+=7
  }
  if(/重复三折|反复折叠|反复[擀搟]|开酥|叠酥/.test(text))fixed+=16
  if(/模具|面剂子|分剂|揪剂|搓条|团成|捏出|整形|做成虾球|串成|[挤搓做团汆].{0,5}丸子/.test(text))prep+=6
  // Equipment warm-up and untimed heat stay independent of portion size.
  if(boil)fixed+=/[凉冷]水下锅|烧一锅开?水|准备.{0,6}开水/.test(text)?9:/重新|再煮开|煮至微开/.test(text)?3:6
  const pressure=/(?:高压锅|压力锅|微压)[^。]*(?:炖|焖|煮|上[气汽]|加热).{0,6}(?:分钟|小时)|压(?:焖|猪肉|个|约|至少)?(?:半|\d+)(?:[-–至到]\d+)?个?(?:分钟|小时)/.test(text)
  if(pressure)fixed+=/再上压/.test(text)?24:14
  else if(/烤箱.{0,8}预热|预热.{0,8}烤箱|烤箱面火|上下火.{0,6}烤/.test(text))fixed+=12
  else if(/预热|上[汽气]|蒸汽上来|入蒸锅|上蒸锅|蒸笼|上屉|^.{0,6}蒸[约半0-9]/.test(text)&&!boil&&!/高压|压力锅|上[汽气]后?压|放回蒸锅|再蒸|继续蒸/.test(text))fixed+=7
  if(/数秒/.test(text))fixed++
  if(/几分钟/.test(text))fixed+=5
  if(/蒸米饭|饭熟后焖|电饭[煲锅].{0,15}大米焖/.test(text))fixed+=30
  if(/晾凉|放凉|凉透|冷却后/.test(text)&&!/冷藏|提前|隔夜/.test(text))fixed+=10
  if(/摔打|反复揉|搅[拌打]至?上劲|搅至上劲/.test(text))fixed+=4
  if(/炒制|炒香料|爆香|转入高压锅|料理机|搅拌机/.test(text))fixed+=2
  if(timed&&/炸至定型|炸至金黄|先煎至|煎至上色|煸香|炒香|翻炒入味|熬至浓|收汁后/.test(text))fixed+=4
  if(!timed){
    const heat=text.replace(/炖肉(?:调料包|包调料|料包|汤汁|炖碎)|炖(?:煮)?[^，。]{0,4}的[原毛]?汤|原生态鲤鱼炖豆腐。/g,'')
    if(/(^|[^略])炖(?!好|过|完|一会|到收汁|煮?至[收冒])|慢慢?煮|小火煨|小火焖/.test(heat)&&!/(改小火慢炖|跟鱼一起炖|盖锅盖炖上)/.test(heat))fixed+=25
    else if(/略炖|炖一会/.test(heat))fixed+=3
    else if(/慢炸|炸[到至熟]|复炸|收[汁浓]|收至|烙|煮熟|蒸熟|烤熟|煎至|两面金黄|煎熟|收干|炒糖色/.test(heat))fixed+=8
    else if(/煎|炸|烤|煮|蒸(?!鱼豉油|米饭)|焯|煸|小火|搅动|煨/.test(heat))fixed+=boil?2:4
    else if(/油热|热油|烧热|热锅|炝|炒[熟香碎干]|炒出|炒至|翻炒|打匀|勾芡|熬[至出]|烧至|换一口锅/.test(heat))fixed+=2
  }
  return fixed+Math.ceil(prep*Math.sqrt(Math.max(1,portions)/2))
}
