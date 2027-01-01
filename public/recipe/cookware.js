// Inferred from the directions for this edition. Use the demonstrated method, otherwise prefer the first option.
const kitchenTools={
  wok:['炒锅','Wok'], pot:['汤锅','Cooking pot'], pan:['平底锅','Frying pan'],
  clay:['砂锅','Clay pot'], pressure:['压力锅','Pressure cooker'], steamer:['蒸锅或蒸笼','Steamer'],
  oven:['烤箱','Oven'], fryer:['空气炸锅','Air fryer'], rice:['电饭锅','Rice cooker'],
  griddle:['电饼铛','Electric griddle'], grill:['烤架','Grill'],
  plate:['耐热盘','Heatproof plate'], knife:['刀和砧板','Knife and board'], bowl:['调料碗或拌盆','Mixing bowl'],
  sieve:['漏勺或滤网','Skimmer or strainer'], spatula:['锅铲','Spatula'], ladle:['汤勺','Ladle'],
  lid:['锅盖','Lid'], tray:['烤盘','Baking tray'], fridge:['冰箱','Refrigerator'], jar:['玻璃瓶','Glass jar'],
  blender:['料理机','Blender or processor'], mortar:['研钵和杵','Mortar and pestle'],
  juicer:['榨汁机','Juicer'], pin:['擀面杖','Rolling pin'], brush:['食品刷','Pastry brush'], whisk:['打蛋器','Whisk'],
  scissors:['厨房剪','Kitchen shears'], sticks:['筷子','Chopsticks'], mold:['模具','Mold'],
  thermometer:['温度计','Thermometer'], torch:['喷枪','Kitchen torch'], grater:['擦丝器','Grater'], skewers:['签子','Skewers'],
  wrap:['保鲜膜','Plastic wrap'], foil:['锡纸','Foil'], cloth:['纱布','Cheesecloth']
}
const prepTools={
  knife:/切(?!好[的后]|勿|记|忌|面拌)|改刀|剁(?!好的)|刀背|花刀|滚刀|削皮|去皮|刮皮|去骨|剔骨|片成|斜片|拍松|拍碎|划开|刀口|划刀/,
  bowl:/碗|盆|蘸汁|蘸料|腌|抓匀|拌匀|拌入|翻拌|搅匀|搅打|打散|打发|混合|调成糊|调浆|上浆|兑汁|澥开|和面(?!粉|条)|揉|泡发|浸泡|水泡|泡约|盐水里/,
  sieve:/捞|沥|控油|控水|滤|过筛|漏勺|漏网|撇(?:去|净)?浮沫/,
  whisk:/打散|打发|打蛋器|搅打/, lid:/加盖|盖(?:上(?!保鲜膜)|好|锅盖)|锅盖|揭盖|开盖|盖盖|敞盖/,
  blender:/料理机|搅拌机|破壁机|粉碎机|打碎机|绞肉机/, mortar:/碾(?:成粉|碎|细)|捣(?:成|碎|烂)|研磨|打粉/,
  pin:/擀|搟/, brush:/刷(?:上|一层|少许|点)?(?:黄油|油|酱|蛋|蜂蜜)|抹油/,
  fridge:/冰箱|冷藏|冷冻/, jar:/玻璃瓶|密封罐/, juicer:/榨(?:成)?汁|打成汁/, scissors:/剪(?:开|成|段|去|掉|碎|刀)/, sticks:/筷子/,
  thermometer:/温度计|水温分别爆|内部温度|中心温度/, mold:/模具|入模|脱模/, torch:/喷枪|喷灯|火枪/, grater:/擦丝|刨丝/,
  skewers:/竹签|铁签|扎孔|签子|串签/, wrap:/保鲜膜/, foil:/锡纸|铝箔/, cloth:/纱布|屉布/, tray:/烤盘/
}
const namedVessels={
  pressure:/高压锅|高压煮|压力锅|上压|泄压|放气阀/, rice:/电饭[锅煲]/, griddle:/饼铛/,
  fryer:/空气炸锅/, clay:/砂锅|沙锅/, pan:/平底锅|煎锅/, grill:/烤架|炭火烤|烤肉锅|开始烤|煎烤|烤炙|也烤了/,
  steamer:/蒸锅|蒸箱|蒸笼|笼屉|蒸屉/, oven:/烤箱|入炉|回炉/,
  pot:/汤锅|奶锅|煮锅|普通锅/, wok:/炒锅|铁锅|油锅/
}
const burnerTools=['wok','pot','pan','clay','steamer','pressure']
// Steps that continue cooking in the same vessel without naming it again.
// The keys are edition IDs and zero-based step numbers.
const continuedCooking={
  '-OLL3Ks9OUg':{1:'pot'},ebXweSJ3ZTo:{1:'pot'},'gUev9OWTE-4':{4:'pan'},
  '19CjUyxZVgM':{2:'wok'},qPIsM0vfvDM:{5:'wok'},genZWQytOe8:{2:'wok'},
  W_xEzF6MdyY:{2:'wok',4:'wok'},tb0h3GJ4ciY:{2:'wok'},'sub--PIiY48tA2Y':{3:'wok'},
  u5Ddvkq8qxM:{3:'wok'} // 酱不预蒸 explicitly rules out steaming.
}
function cookwareFor(r){
  const steamPlate=r.s.some(([zh])=>/盘子|盘中|盘内|平盘|蒸盘/.test(zh))&&r.s.some(([zh])=>/蒸锅|蒸笼|蒸[约\d]|上笼/.test(zh))
  let last=''
  return r.s.map(([zh],i)=>{
    const text=zh.replace(/普通锅[^。]*。节目为省时改用/,'')
      .replace(/（(?:(?:或|没)?(?:高压锅|普通汤?锅)|或者蒸)[^）]*）/g,'')
      .replace(/(?:不用|无需|不必|不要|不能|或(?:者)?用|如果用|也可用)[^，。；]*/g,'')
      .replace(/或(?:者)?(?:普通汤?锅|铁锅|电?高压锅|加水、盐、酒电高压锅)[^，。；]*/g,'')
    const tools=new Set()
    const add=key=>{last=key;tools.add(key)}
    for(const [key,re] of Object.entries(prepTools))if(re.test(text))tools.add(key)
    // Preserve the vessel between directions and split transfers so both pots are listed.
    for(const part of text.split(/[。；]|(?=(?:转|移|倒|放|加|送)[进入](?:电饭|电饼|高压|压力|砂|平底|蒸|烤箱))/)){
      if(!part)continue
      if(/冷藏|放凉|冷冻|晾凉|冰箱/.test(part))last=''
      if(/另焯|煎[^。]{1,50}焯水/.test(part))tools.add('pot')
      if(/碗中|碗里|盆中|盆里|调制?蘸料|分装|蘸汁用/.test(part)&&!/锅|火|热油|蒸|炒|炸|煮|焯|煎|烤/.test(part))continue
      const named=Object.keys(namedVessels).filter(k=>namedVessels[k].test(part))
      const fry=/翻炒|爆炒|炒香|煸|炒(?:至|到|匀|散|出|熟|软|制)|油温|热油|油热|油烧|油中炸|成热的油|油炸|炸(?:至|到|熟|出|定|香|酥)|复炸|过油|滑油|底油|炝|干锅|焙|润锅/.test(part)
      const blanch=/焯(?!好|过|水后[的，])|汆|[冷凉]水下锅|水沸后烫|烧足量水|水温分别爆|下锅烫/.test(part)
      const boil=/水沸|沸水中|煮(?:面|熟|沸|开|至|到)|撇净浮沫/.test(part)
      if(named.length)named.forEach(add)
      else if(/回锅/.test(part)&&['pressure','steamer','oven'].includes(last))add('wok')
      else if(/蒸(?!鱼豉油|汽|气|好[的后]|馏|发|熟的)|上屉|上笼/.test(part))add('steamer')
      else if(/烤(?:至|到|制|熟|约|\d)|[度℃]烤/.test(part))add(last==='fryer'||last==='grill'?last:'oven')
      else if(/烙(?!饼面)|煎(?:至|熟|到|制|出|香|黄|成|一下|两面)/.test(part))add(last==='griddle'?'griddle':'pan')
      else if(blanch)add('pot')
      else if(fry)add(['pan','clay','griddle'].includes(last)?last:'wok')
      else if(/上汽后压|压(?:个|约)?\d+(?:[-–至到]\d+)?分钟/.test(part))add('pressure')
      else if(boil||/煮(?!好的)|煨|炖|煲|熬|焖|烧开|开锅|[大小中旺文]火|加热|锅[中内里]|下锅|起锅|勾芡|收汁/.test(part)){
        const defaultWok=/下锅|锅[中内里]|起锅|勾芡/.test(part)&&!boil
        add(last||(defaultWok?'wok':'pot'))
      }
      else if(last&&/度.{1,8}秒|放入|加入|倒入|再加|调味|翻匀|盛盘|出锅|关火|继续|撇油|搅动|勺背|加盖|揭盖|锅盖|取出|捞出|浸熟/.test(part))add(last)
      if(last&&/出锅|盛出|盛盘|装盘|捞出|倒出|取出|离火|关火|后放凉|后晾凉/.test(part))last=''
    }
    const continued=continuedCooking[r.id]?.[i]
    if(continued){
      for(const k of burnerTools)tools.delete(k)
      add(continued)
    }
    if(tools.has('wok')||tools.has('pan')||tools.has('griddle'))tools.add('spatula')
    if(/勺背|撇|汤勺|炒勺|用勺取/.test(text))tools.add('ladle')
    if(steamPlate&&(tools.has('steamer')||/盘子|盘中|盘内|平盘|蒸盘/.test(text)))tools.add('plate')
    if(tools.has('oven'))tools.add('tray')
    if(/水温分别爆/.test(text))tools.add('sieve')
    return {tools:[...tools],burner:burnerTools.some(k=>tools.has(k)&&!(k==='pressure'&&/电高压锅/.test(text)))}
  })
}
