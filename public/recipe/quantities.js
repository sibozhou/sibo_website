// Exact aliases only. Keep different cuts, preparations and sauce varieties separate.
const ingredientAliases = new Map(Object.entries({
  西红柿:'番茄', 大料:'八角', 生姜:'姜', 大蒜:'蒜', 葱头:'洋葱', 小葱:'香葱', 小香葱:'香葱',
  芫荽:'香菜', 马蹄:'荸荠', 莲藕:'藕', 小米椒:'小米辣', 菜芯:'菜心', 马铃薯:'土豆',
  鸡蛋黄:'蛋黄', 鸡蛋清:'蛋清', 蛋白:'蛋清', 全蛋:'鸡蛋', 鸡蛋液:'蛋液', 五花:'五花肉',
  鸡胸:'鸡胸肉', 鸡脯肉:'鸡胸肉', 凤爪:'鸡爪', 鸡脚:'鸡爪', 猪脚:'猪蹄', 猪手:'猪蹄',
  清水:'水', 食用油:'油', 芝麻香油:'香油', 快乐油:'香油', 欢乐油:'香油', 大油:'猪油', 猪大油:'猪油', 麻酱:'芝麻酱',
  郫县豆瓣:'郫县豆瓣酱', 蕃茄酱:'番茄酱', 白豆蔻:'白蔻', 胡椒面:'胡椒粉', 花椒面:'花椒粉',
  低筋粉:'低筋面粉', 中筋粉:'中筋面粉', 高筋粉:'高筋面粉', 马铃薯淀粉:'土豆淀粉',
  水淀粉:'淀粉浆', 湿淀粉:'淀粉浆', '水淀粉（勾芡）':'淀粉浆', 澄面:'澄粉', 江米:'糯米', 白砂糖:'白糖',
  猪里脊肉:'猪里脊', 猪通脊肉:'猪通脊', 猪肉末:'猪肉馅', 牛肉末:'牛肉馅', 干冬菇:'干香菇',
  绿菜花:'西兰花', 包菜:'圆白菜', 白菜:'大白菜', 小麦淀粉:'澄粉', 瑶柱:'干贝', 辣椒面:'辣椒粉',
  板栗:'栗子', 大豆:'黄豆', 香茅草:'香茅', 黄花鱼:'黄鱼', 小黄花鱼:'小黄鱼', 青笋:'莴笋',
  泡辣椒:'泡椒', 肥肠:'猪大肠', 南瓜籽仁:'南瓜子仁', 心里美:'心里美萝卜', 猪耳朵:'猪耳',
  仔姜:'嫩姜', 子姜:'嫩姜', 骨头汤:'骨汤', 圣女果:'小番茄', 桂鱼:'鳜鱼'
}))
function ingredientKey(z) {
  const name = z.trim()
  return ingredientAliases.get(name) ?? name
}

// Count equivalent measures once. Preserve quantities for distinct preparations separately.
const quantitySums = new Map(Object.entries({
  '带皮2330克，取汁1300克':'2330克', // whole fruit only, juice is the yield
  '3个，2个分离蛋黄蛋清':'3个', '100克（约3个）':'100克', '腌料半个，另1个榨汁':'1.5个',
  '汁中50克，蒸蛋温水150克（见步骤）':'200克', '鱼香汁14小勺，可用水':'14小勺',
  '一两五':'75克', '一两半至二两':'75–100克', '两瓶盖':'2瓶盖', '两斤':'2斤',
  '1只，3–4斤':'3–4斤', '2瓶（1000克）':'1000克', '2瓶（1千克）':'1000克',
  '2个大鸡腿':'大号2个', '2个小鸡蛋':'小号2个', '2个小洋葱':'小号2个',
  '半颗干果':'干果半颗', '1个（可选）':'可选1个', '2个鸡蛋':'2个', '4个，只取蛋清':'只取蛋清4个',
  '开水50克加花椒5克':'开水50克+花椒5克', '皮1斤半，另备熟面粉150克':'750克+熟面粉150克',
  '7两5':'375克', '调汁1勺（60克）':'60克', '1包（可选）':'可选1包', '1个，榨汁':'榨汁1个',
  '面团热水100克、凉水160克，另备煎制':'热水100克+凉水160克，另备',
  '刷面3钱，另备熟粉拌馅':'15克，另备', '和面3–4克，发酵后另加':'3–4克，另备',
  '半杯加半杯':'1杯', '共2勺，分两次':'2勺', '3小勺，另加2勺调色':'3小勺+2勺',
  '500克，放凉后再加半斤':'500克+半斤', '面团300克再补少许，馅200克，另备煮粥':'500克，另备',
  '面皮150克，馅另加':'150克，另备馅', '面皮20克，馅另加':'20克，另备馅',
  '1平小勺（约5克）':'约5克', '2勺（约30克）':'约30克', '先放10克，按需再加':'10克，另备',
  '2盒（容量未注明）':'2盒，另核容量','和面最后补5克，另备和面与油炸':'5克，另备',
  '备近400克，分次酌加':'分次酌加约400克', '料包3钱（15克），另备干炒':'15克，另备干炒',
  '3钱（15克）':'15克','汁中不足1克，另备腌肉':'不足1克，另备腌肉',
  '汁中30多克':'略多于30克','馅中3克多，另备调汤':'略多于3克，另备调汤',
  '1斤多':'略多于1斤','2斤多':'略多于2斤','一勺多':'略多于1勺','1勺多':'略多于1勺'
}))
// Only strip known use labels. Leave ratios and 原批 (unknown batch size) as source notes.
const quantityUses = new Set(`水中 汁中 汤中 糊中 蜜汁 料汁 调汁 炖煮 碗芡 糖水 外皮 水皮 油芯 榴莲馅
  面团 馅 韭菜 白皮 红皮 炒饭 鱼香汁 葱油 油酥 水油皮 肉馅 腌肉 炒酱 砂锅 面糊 抓饭 拌米 番茄汤 炖鸡 焯笋
  鸡腹中 先用 腌鸡 虾馅 腌虾 焯肉 腌制 挂糊 栀子水 红糖水 石灰水 花椒水
  淀粉水 炖牛肋 皮 盐水汤 调味 另加 排骨 压制 煮制 鸡蓉 汁 整椒 共 橙汁 调糊 芡汁 鳝鱼 炖肉 油中 虾仁 糊 料包
  酱猪肉 复腌 南瓜皮 火龙果皮 整锅汁 姜汁瓜仁 泡汁 鱼蓉 油心 面皮 炒馅 填鸡 鱼米 料水 炒糖色 鱼糊 酥 鱼 蛋 酱
  和面 再加 焯水用酒 蔬菜泥 啤酒糊 制汁 粥 拌肉 水油面 刷面
  汤 肉 蒜水 拌馅 牛肉 蛋液 调馅 麻酱馅 鸡糊 碗底 起锅前 煮牛肉 炒料 蘸汁 切碎 另煎 酱汁 整批 煎鱼 熬糖 先加`.split(/\s+/))
const quantityForms = new Map(Object.entries({
  大号:'large', 小号:'small', 干果:'dried', 可选:'optional', 只取蛋清:'whites only',
  含蛋清共:'including egg white', 榨汁:'juiced', 热水:'hot water', 凉水:'cool water',
  开水:'boiling water', 花椒:'Sichuan pepper', 熟面粉:'cooked flour', 调水后:'as slurry', 泡好后:'soaked',
  取浆:'purée', 干重:'dry weight', 细:'fine', 粗:'coarse', 炸蒜蓉:'fried minced garlic', 素油:'vegetable oil',
  桂林辣椒酱:'Guilin chile paste', 用红曲米水:'red yeast rice water', 蒙古酱油:'Mongolian soy sauce',
  口蘑酱油:'mushroom soy sauce', 干淀粉:'dry starch', 粗辣椒片:'coarse chile flakes', 熟豆浆:'cooked soy milk',
  泡发水:'soaking liquid', 与鸡蛋合计:'including the egg', 分次酌加:'add gradually as needed', 不足:'upper bound', 略多于:'just over'
}))
const quantityUnits = new Map(Object.entries({
  克:'g', 毫升:'ml', 个:'pc', 颗:'pc', 粒:'pc', 枚:'pc', 只:'pc', 条:'pc', 块:'piece',
  钱:'qian', 张:'sheet', 小块:'small piece', 小碗:'small bowl', 调味勺:'seasoning spoonful',
  片:'slice', 小片:'small slice', 瓣:'clove', 根:'stalk', 滴:'drop', 包:'packet', 瓶:'bottle', 瓶盖:'capful',
  勺:'spoonful', 大勺:'large spoonful', 小勺:'small spoonful', 碗:'bowl', 杯:'cup',
  茶匙:'tsp', 汤匙:'tbsp', 把:'handful', 头:'head', 袋:'bag', 罐:'can', 盘:'plate', 盒:'carton', 段:'section'
}))
const quantityConversions = new Map(Object.entries({
  g:['克',1], kg:['克',1000], 公斤:['克',1000], 千克:['克',1000], 斤:['克',500], 两:['克',50],
  ml:['毫升',1], l:['毫升',1000], 升:['毫升',1000], pc:['个',1], pcs:['个',1],
  tsp:['茶匙',1], tbsp:['汤匙',1]
}))

function readQuantity(raw) {
  const label = raw.match(/^[\u4e00-\u9fff]+?(?=\s*约?[\d半])/)?.[0]
  const form = quantityForms.has(label) ? label : ''
  if (form || quantityUses.has(label)) raw = raw.slice(label.length)
  const text = raw.trim().toLowerCase().replaceAll('⁄','/').replace(/(^约?|斤)([一二三四五六七八九十])/g, (_,prefix,n) =>
    prefix + '零一二三四五六七八九十'.indexOf(n))
    .replace(/^(约?)(\d+)斤(\d)两$/, (_,prefix,jin,liang) => prefix + (jin*500 + liang*50) + '克')
    .replace(/^(约)?半/, '$1.5').replace(/^(约?\d+)(斤|两|小?勺|瓶盖|个)半$/, '$1.5$2')
    .replace(/^(\d{1,3}),(\d{3})(?=\D|$)/, '$1$2')
    .replace(/[½⅓⅔¼¾]/g, c => ' ' + ({'½':'1/2','⅓':'1/3','⅔':'2/3','¼':'1/4','¾':'3/4'})[c])
    .replace(/(\d+)\s+(\d+)\/(\d+)/g, (_,w,n,d) => (w*d + Number(n)) + '/' + d)
    .replace(/\s*[-–—~～至]\s*/g,'–').trim()
    .replace(/^(约?[\d.]+)\s*([^\s\d–]+)–([\d.]+)\s*\2$/, '$1–$3$2')
  const match = text.match(/^(约)?(\d*\.?\d+(?:\/\d+)?)(?:–(\d*\.?\d+(?:\/\d+)?))?\s*(\S+)$/)
  if (!match) return
  const [,about,low,high=low,suffix] = match
  const [unit,multiplier] = quantityConversions.get(suffix) || [suffix,1]
  if (!quantityUnits.has(unit)) return
  const value = s => {
    const [n,d=1] = s.split('/')
    return n / d * multiplier
  }
  const lo = value(low), hi = value(high)
  if (lo > 0 && lo <= hi && Number.isFinite(hi)) return {unit,lo,hi,about,form}
}

function quantityNumber(n,metric) {
  const whole = Math.floor(n), fraction = n - whole
  const choices = [[1/3,'⅓'],[2/3,'⅔']]
  if (!metric) choices.push([1/4,'¼'],[1/2,'½'],[3/4,'¾'])
  for (const [value,symbol] of choices) {
    if (Math.abs(fraction-value) < 1e-8) return (whole || '') + symbol
  }
  return String(+(n < 0.001 ? n.toPrecision(3) : n.toFixed(3)))
}

// [{a: Chinese amount, b: optional English, factor: positive multiplier}] for ONE ingredient.
// Returns [Chinese, English, partial]. Unmeasured extras and ratios never become numeric totals.
function scaledAmounts(parts) {
  const totals = new Map(), notes = new Map()
  for (const {a,b,factor=1} of parts) {
    const raw = String(a || b || '').trim()
    if (!raw) {
      notes.set('未注明','unspecified')
      continue
    }
    const [main,extra] = (quantitySums.get(raw) || raw).split(/，(?=另备|另核容量|另留|面心按|另加少许|蛋液少许|白汤少许|海米另备|初煮另备|另加酿造酱油)/)
    const uses = main.replace(/(克|勺)(另加|再加)/g,'$1+').split(/[，+]/)
    const ratio = uses.length>1 && /^每.*克$/.test(uses[0]) ? uses.shift() : ''
    const amounts = uses.map(readQuantity)
    if (!amounts.every(Boolean) || !Number.isFinite(factor) || factor <= 0) {
      const vague = {少许:'a little',适量:'as needed',多一些:'a generous amount',按口味:'to taste'}
      notes.set(raw, b || (Object.hasOwn(vague,raw) ? vague[raw] : raw))
      continue
    }
    if (ratio) notes.set(ratio,b?.split(',')[0] || ratio)
    if (extra==='面心按同一比例') notes.set(extra,'same ratio for the centers')
    else if (extra==='另核容量') notes.set('容量未注明','carton size unspecified')
    else if (extra==='另备馅') notes.set('馅另加','extra for filling')
    else if (extra==='海米另备') notes.set(extra,'extra dried shrimp')
    else if (extra !== undefined) notes.set('另备适量','extra as needed')
    for (const {unit,lo,hi,about,form} of amounts) {
      const key = unit + '/' + form
      const total = totals.get(key) || {unit,form,lo:0,hi:0,name:quantityUnits.get(unit)}
      total.lo += lo * factor
      total.hi += hi * factor
      total.about ||= about
      if (unit==='片' && /leaf|leaves/.test(b)) total.name='leaf'
      if (unit==='瓣' && /star anise|point/.test(b)) total.name='star anise point'
      if (unit==='片' && /sheet/.test(b)) total.name='sheet'
      if (unit==='根' && b) total.name=b.match(/root|bone|sprig|dried chile/)?.[0] || total.name
      if (unit==='只' && /bird/.test(b)) total.name='bird'
      if (unit==='大勺' && /ladleful/.test(b)) total.name='ladleful'
      totals.set(key,total)
    }
  }
  const labels = []
  for (const {unit,lo,hi,about,name,form} of totals.values()) {
    const metric = unit==='克' || unit==='毫升'
    const amount = [...new Set([lo,hi].map(n=>quantityNumber(n,metric)))].join('–')
    const plural = metric || ['tsp','tbsp','qian'].includes(name) || hi<=1 ? name : name==='leaf' ? 'leaves' : name+'s'
    labels.push([(about?'约':'')+amount+unit+(form?'（'+form+'）':''),
      (about?'about ':'')+amount+' '+plural+(form?' ('+quantityForms.get(form)+')':'')])
  }
  labels.push(...notes)
  if (!labels.length) return ['未注明','unspecified',true]
  return [labels.map(v=>v[0]).join(' + '), labels.map(v=>v[1]).join(' + '), notes.size>0]
}
