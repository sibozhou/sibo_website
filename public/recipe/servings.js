// Shopping estimates for one adult eating this dish. All published amounts stay in RECIPES.
// A guide's batch size is separate from its per-person shopping weights (g, or ml for liquids).
const servingGuides = {
  _IlxnazefTU:[3,{葱:8,姜:3,蒜:5,青蒜:10,豆瓣酱:5,葱油:3,油:10,料酒:5,辣椒油:2}], // 鱼香鸡蛋, 5 eggs
  GUmZznK7eZQ:[4,{带鱼:50,仰鱼:50,枪乌贼:50,小黄花鱼:50,海鲈鱼:50,葱:10,姜:5,蒜:5,黄酒:10,葱油:5,猪油:5,干辣椒:1,虾油:3,酱油:5,糖:2,老抽:2,食用油:5}],
  T7qONDNQ7WQ:[5,{大葱:30,姜:3,食用油:15,盐:1}], // 葱油饼, about 800 g dough, 150 g per pancake
  lDhEmxBrdgY:[2,{砖茶:3,水:200,牛奶:125,黄油:5,炒米:20,牛肉干:10,'嚼克（原文称酸黄油）':10,奶豆腐:15,奶皮子:10,'奶皮子酸奶（配食）':50,蜂蜜:5}],
  // 老北京炸酱面, 1.5 kg pork + 1.5 kg pastes, allowing 50 g of each per bowl before cooking.
  qXuAO6Jes_0:[30,{黄酒:5,大葱:15,食用油:3,面条:150,胡萝卜:10,豆芽:15,芹菜:10,黄豆:5,扁豆:10,水萝卜:10,白菜:10,青蒜:5,黄瓜:25,心里美萝卜:10,蒜:5,醋:5}],
  dQqQBkt6DGQ:[2,{大白菜:250,葱:5,姜:3,蒜:5,干辣椒:1,水淀粉:10}],
  'l-aTFrsIVOA':[2,{豆腐:200,牛肉:40,花椒:1,葱:5,姜:3,蒜:5,青蒜:10,豆瓣酱:10,泡椒:5,豆豉:3,黄酒:5,辣椒面:1,糖:1,水淀粉:15,食用油:15}],
  'c6WRS8xSA-4':[2,{鸡腿肉:150,花生米:25,红薯淀粉:5,花椒:1,辣椒:3,辣椒面:1}],
  mJzFaN2Zb8o:[2,{土豆:100,茄子:125,青椒:50,干淀粉:5,骨头汤:20,水淀粉:10,葱:5,姜:3,蒜:5}],
  dSu3RcS_EmI:[2,{猪通脊:150,葱:5,姜:5,黄酒:5,玉米淀粉:40,料酒:5,老抽:2,水淀粉:10}],
  '6mm-RuknFIY':[2,{西红柿:200,葱:5,水淀粉:5,小葱:3,食用油:15}],
  SP4ikIjmJM4:[4,{五花肉:175,芹菜:10,胡萝卜:15,洋葱:15,黄酒:20,姜:5,小葱:10,食用油:5,白糖:5,冰糖老抽:5,冰糖:5}],
  vPgUWvmjCRM:[2,{带鱼:250,葱:10,姜:5,蒜:5,香油:2,干辣椒:1,甜面酱:5,黄豆酱油:5,醋:5,糖:3}],
  _2y1YbNTOMo:[2,{带鱼:250,洋葱:20,芹菜:15,胡萝卜:15,花椒:1,姜:5,小葱:10,黄酒:10,玉米淀粉:15}],
  h18CcvASg8Q:[2,{带鱼:300,洋葱:20,芹菜:15,胡萝卜:15,黄酒:10,玉米淀粉:20,姜:5,花椒:1,葱:10,干辣椒:1,冰糖老抽:2,香油:2,香菜:3}],
  '9EEI9DWwlqs':[2,{带鱼:300,葱:10,姜:5,黄酒:10,芝麻:3}],
  aBjVXeOUO4Y:[2,{带鱼:250,香油:3,酒:5}],
  W4NT46UVeSo:[2,{带鱼:250}]
}

// Batch anchors from whole-recipe weights. Allow ~100 g flour or dry rice, 150–200 g
// boneless meat or 250–300 g bone-in per adult. Rich pastries and sauces yield more portions.
const servingBatches = {
  BV1T5411W74R:12, // 西瓜露, 12 small bowls
  x64DnBAef0Y:3, // Three portions of honey sauce in the episode
  '糙米饭、蒸鲈鱼与蛤蜊豆腐汤':1,
  水炒鲜贝鸡蛋:3,炙子烤肉:3,松茸狮子头:3,扬州炒饭:3,宫保牛肋:3,香辣金钱蛋:3,叉烧肉:3,香辣排骨:3,麻香鸡排:3,苦瓜摊鸡蛋:3,汆水蛋:3,
  扒仙贝腹:4,鸡油烧豆腐:4,干炸丸子:4,豆椒排骨:4,赛螃蟹:4,四川香碗:4,二伯糖醋鱼:4,三不沾:4,迷迭香烤鸡:4,酱汁扒鸡:4,乌鸡咸蛋卷:4,家常黄酒炖鸡:4,水炒香椿虾:5,
  非遗小包子:5,葱花饼:5,肉饼:5,肉夹馍:5,蟹粉小笼汤包:5,蒜蓉豉汁蒸排骨:5,茄汆面:5,脆香饼:5,蒜香面包:5,酥鲫鱼:5,牛肉锅贴:5,侯爷醉蟹:5,蟹黄大汤包:5,千层肉饼:5,家常肉饼与小米粥:5,酱肉馅饼:5,肉包子:5,韭菜盒子:5,油泼面:5,空心馒头:5,羊肉饺子:5,水煎包:5,手抓饼:5,炸油饼:5,炸油条:5,
  万紫千红焖鸭:6,三色彩蛋:6,花雕鸡:6,黑麻酱糖花卷:6,宫廷小窝头:6,中式牛柳:6,奶油炸糕:6,荷花酥:6,国宴蟹黄鱼丸:6,玉兰花酥:6,水晶蔬菜包:6,蜜枣酥:6,中式面果:6,虾仁饺子:6,银针粉:6,一品烧饼:6,排骨炖豆角:6,糊塌子:6,手搓冰粉:20,米粉肉:6,毛蚶子焖米饭:6,
  炸鸡腿:8,荆州炒鸡拌面:8,塌锅饭:8,尚酥令:8,惠灵顿月饼:8,内蒙烧卖:8,羊肉串:8,清炖番茄牛肉:8,八宝葫芦鸭:8,羊肉汆面:8,山西糖火烧:8,糖火烧:8,面果核桃:8,艾窝窝:8,驴打滚:8,菜团子:8,红烧牛肉面:8,门钉肉饼:8,
  懒龙:10,牛舌饼:10,刀削面:10,香椿臭馅饼:10,五色饺子:10,荠菜饺子:10,鸡蛋炸酱:10,梅干菜糖包:10,麻酱烧饼:10,苹果派:10,花生酪:10,菊花酥:10,酱香饼:10,蒜焖羊肉:10,大爷肉饼:10,糖油饼:10,
  老汤酱牛肉:12,徐福烩饭:12,沙琪玛:12,中秋月饼:12,老北京灌肠:12,榴莲酥:12,炸排叉:12,
  山东烧鸡:15,糖卷果:15,枣泥月饼:20,自来红自来白:20,蒸月饼:20,肉丁炸酱面:20,新疆抓饭:20,熬炸酱:20,清真吊汤:20,老式豌豆黄:20,杏酱:20,秋梨膏:25,年糕:30,
  // Large dough, batter, stock and sauce batches in the written methods.
  炝锅面:3,春饼:4,酥黄菜:4,香橙荔枝虾球:4,芒奶虾:4,红烧牛尾:4,原浆豆腐:4,酱肉包:5,一小时一桌饭:5,炸年糕:6,
  蘸汁牛肋:6,蘸水羊肉:6,东坡牛肉:6,黄瓜三吃:6,脆炸时蔬:6,樟茶芝麻鸭排:6,炒红果:8,酱烧牛肋:8,香酥牛肉:10,
  捞汁小海鲜:10,二伯醉蟹:15,盟主醉蟹:15,清蒸桂鱼:20, // sauce made with 2.5 kg water
  馋酱:50, // 1.15 kg of seafood and ham, plus an infused oil batch
  BV1164y1F7hv:3, // One packet serves three.
  BV1cRgVzJEa7:5, // Ten eggs, estimated at two per adult.
  // Identical titles with different batch sizes.
  'Du4-GauB1QQ':12,aRvk20MHF9Y:6,djKuRnVBfqA:3,nH1czWvmY9o:15,rUs2d_SKmgM:4,
  '-ZGra58CNM0':15,yCaNRoPY65w:10,'478_IKg9ISc':10,kKGoeBkxcoc:8,'Ev4LcA-xXjs':5,'aT-5iomrlK8':20,'04C3ll-BaEw':12,xwJf2J5SFd0:5,'48qp32flKlU':4
}

function baseServings(r) {
  if(servingGuides[r.id])return servingGuides[r.id][0]
  if(servingBatches[r.id]||servingBatches[r.z])return servingBatches[r.id]||servingBatches[r.z]
  if(/炸酱|牛肉酱/.test(r.z))return 6
  if(/大鹅|佛跳墙|盆菜|吊汤/.test(r.z))return 6
  if([7,8].includes(r.c)||/红烧肉|东坡肉|肘子|猪肘|猪蹄|羊蝎子|狮子头|四喜丸子|酱牛肉|大盘鸡|白切鸡|焖锅|大鱼头|饺子|包子|肉饼|粽子|烧饼/.test(r.z))return 4
  if(r.i.some(([n])=>/^(整鸡|三黄鸡|小公鸡|土鸡|鸭子|草鸡|仔鸡)$/.test(n)))return 4
  return 2
}

const servingAromatics = {
  姜:5,生姜:5,老姜:5,姜末:3,蒜:5,大蒜:5,蒜末:5,葱:10,大葱:10,葱白:10,小葱:5,香葱:5,葱花:5,葱末:5,
  青蒜:10,香菜:5,香菜梗:5,干辣椒:1,小米辣:3,芝麻:3,白芝麻:3,花生碎:5
}
// Particularly easy to misclassify as a full portion, a garnish, or a second purchase.
const servingMixes = {
  苹果烩猪排:{猪通脊或猪梅肉:150},冬菇扒茄子:{圆茄子:200},冬阴功汤:{带头大虾:75},
  八带鱼红烧肉:{八带鱼:100,五花肉:100},八爪鱼红烧肉:{八爪鱼:100,猪肉:100},鸡里蹦:{青虾:100,鸡胸肉:100},
  西红柿炒茄丝:{茄子:150,西红柿:100},肉粒扒茄子:{茄子:200,牛肉:50},鲜虾鸡煲:{虾:100,鸡肉:100},
  扒白菜卷:{肉馅:60},水炒鲜贝鸡蛋:{扇贝:50},鸡油烧豆腐:{豆腐:150},香椿鱼:{黑鱼:250,香椿:20},
  '糙米饭、蒸鲈鱼与蛤蜊豆腐汤':{鲈鱼:250,蛤蜊:100,豆腐:60},蒸肉饼:{五花肉:150},泰式虾饼:{黑虎虾:175,猪肉:30},
  鸭黄豆角:{豆角:200},金芽菜豆腐煲:{韧豆腐:175},虾皮炒冬瓜:{冬瓜:200,虾皮:5},炝炒莲花白:{包菜:200},
  葱花饼:{小葱:10,大葱:10},酱肉包:{面粉:100,五花肉:70},酱烧牛肋:{牛肋排:250},樟茶芝麻鸭排:{鸭胸:150},
  馋酱:{葱:3,姜:2,香菜:2,大蒜:3},清蒸桂鱼:{洋葱:5,芹菜:5,胡萝卜:5,青椒:5},
  蟹粉狮子头:{五花肉:60,猪前腿肉:60},韭菜盒子:{韭菜:90,猪肉馅:50,虾仁:30},
  虎皮尖椒:{尖椒:150},干煸豆角:{五花肉:35},香菇牛肉酱:{牛腩:40},
  炸猪排:{面粉:15,面包糠:25},奶油南瓜素烩:{南瓜:120,芋头:50,口蘑:40,西兰花:50},小小狮子头:{藕:30},
  腊八粥:{大米:15,小米:10,江米:10,绿豆:5,芸豆:5},'绿豆粥（叶材待核）':{绿豆:25,糙米:30},
  麻酱糖饼:{低筋粉:75,二八酱:15,红糖:10},杨枝甘露:{芒果:100,西米:15},核桃酪:{核桃:30,糯米:15},话梅小番茄:{西红柿:150},
  肥肠炖豆腐:{肥肠:80,卤水豆腐:150},肥肠鸡:{肥肠:75,鸡腿肉:100},牛油果冰淇淋:{牛油果:100}
}
const servingCuts = [
  [/^(五花肉?|带皮五花肉|猪肉|猪肋板|猪通脊肉?|通脊肉|猪里脊肉?|里脊肉?|猪颈肉|猪梅肉|肉片|肉丝|肉馅|猪肉馅|肉末|前腿肉或后腿肉)$/,150,/肉|里脊|丸子|狮子头|锅包/],
  [/^(牛肉|牛肉馅|牛肉末|牛肋肉|牛肋条|牛腰窝肉|牛腩|牛上脑肉?|牛腱子?肉?|牛柳|牛霖|牛里脊|牛通脊肉|肥牛|牛排|牛扒|吊龙)$/,175,/牛|吊龙/],
  [/^(羊肉|羊腿肉?|羊后腿肉?|羊腰窝肉|羊里脊|羊肉馅|羊腩)$/,175,/羊肉|羊腿|羊腩|羊里脊|烤肉|包肉/],
  [/^(排骨|猪排骨|小排|牛肋排|羊排|猪蹄|猪手|肘子|猪前肘|牛尾|羊蝎子)$/,250,/排|蹄|猪手|肘|牛尾|羊蝎子/],
  [/^(鸡腿肉|鸡胸肉?|鸡脯肉|鸡肉|鸡丁|鸡丝|鸡腿|鸡翅|鸡爪|鸡块|整鸡|三黄鸡|小公鸡|土鸡|嫩鸡|乌鸡|鸭子|鸭腿|鸭翅|仔鸡|童子鸡|草鸡)$/,150,/鸡|鸭|凤爪|翅/],
  [/^(带鱼|草鱼|桂鱼|鳜鱼|鲈鱼|海鲈鱼|鲤鱼|鲫鱼|黄鱼|黄花鱼|小黄鱼|小黄花鱼|鲳鱼|鳎目鱼|整鱼|银鳕鱼|三文鱼|鱼肉|鱼片|鲶鱼)$/,250,/鱼|鳜|鲈|鲤/],
  [/^(虾仁|虾肉|虾球|虾|大虾|青虾|明虾|海白虾|黑虎虾|罗氏虾)$/,200,/虾/]
]

function estimatedAmount(r,i) {
  const row=Array.isArray(i)?i:r.i[i]
  if(!row||row[2]||r.z==='牛肉汉堡')return null
  const n=row[0], z=r.z, grams=q=>[q+' 克',q+' g'], ml=q=>[q+' 毫升',q+' ml']
  if(r.id==='oQcvTxXNkp0'&&n==='青蒜')return null // Unmeasured garnish on the plated curry.
  const guide=servingGuides[r.id]
  if(guide) {
    const q=guide[1][n]
    if(!q)return null
    return /^(水|牛奶|黄酒|酒|料酒|醋|酱油|黄豆酱油|老抽|冰糖老抽|骨头汤|水淀粉|油|香油|葱油|食用油|虾油|辣椒油)$/.test(n)?ml(q):grams(q)
  }
  if(n==='米（包粽子）')return grams(75)
  if(!/^[\u3400-\u9fff]+$/.test(n))return null
  // Some checklists omit quantities present in the directions.
  const amount='[0-9零一二两三四五六七八九十百半]+(?:[./–-][0-9]+)?\\s*(?:克|g|千克|公斤|斤|两|毫升|勺|个|只|颗|瓶|枚|碗|条|根|片|瓣|粒)'
  const written=new RegExp(amount+'[^，。、或和加]{0,3}'+n+'|'+n+'[末丝粉片各约用共\\s]*'+amount)
  if(r.s.some(([text])=>written.test(text)))return null
  if(servingMixes[z]?.[n])return grams(servingMixes[z][n])
  if(servingAromatics[n]) {
    if(n==='葱花'&&/^(葱花饼|炝锅面)$/.test(z)||n==='姜末'&&z==='香椿臭馅饼')return null
    if(n==='大葱'&&r.i.some(([a,,amount])=>a==='葱'&&amount))return null
    if(n==='葱白'&&r.i.some(([a])=>a==='大葱'))return null
    if(/蒜/.test(n)&&/腊八蒜/.test(z))return null
    if(/^(大葱|葱白|葱)$/.test(n)&&/葱爆|葱烧|葱油饼|葱花饼/.test(z))return grams(40)
    if(/蒜/.test(n)&&/蒜香|蒜泥|蒜烧|蒜蓉|蒜焖|大蒜/.test(z))return grams(15)
    return grams(servingAromatics[n])
  }
  if(r.c===8)return null
  const tofu=/^(豆腐|老豆腐|嫩豆腐|韧豆腐|卤水豆腐|北豆腐)$/
  if(tofu.test(n)&&/豆腐|豆花/.test(z)&&!z.includes('豆腐脑')&&r.i.find(([a])=>tofu.test(a))===row)return grams(r.c===7?75:200)
  if(n==='鸡蛋'&&/炒蛋|鸡蛋|芙蓉蛋|摊蛋|滑蛋/.test(z)&&!z.includes('炸酱'))return ['2 个','2 pcs']
  if(r.c===6) {
    if(n==='米饭'&&/饭/.test(z))return grams(z==='国宴羊肉抓饭'?80:200)
    if(n==='大米'&&/饭/.test(z))return grams(80)
    if(/^(面条|手擀面|水面)$/.test(n)&&z.includes('面')&&!/方便面|茄汆面|炝锅面/.test(z)&&!r.i.some(([a])=>/面粉|筋粉/.test(a)))return grams(150)
    if(/^(面粉|中筋面粉|中筋粉|高筋粉|高筋面粉|低筋粉)$/.test(n)&&/包子|肉包|饺|刀削面|馒头|饼|锅贴|花卷/.test(z)&&!/虾饼|脆香饼|酱肉馅饼|太阳饼/.test(z)&&r.i.filter(([a])=>/面粉|筋粉/.test(a)).length===1)return grams(100)
  }
  if(/^(糯米|江米)$/.test(n)&&/粽/.test(z))return grams(75)
  if(/^(八爪鱼|章鱼|乌贼|鱿鱼|猪肝|猪大肠|肥肠|猪肚|猪腰子)$/.test(n)&&/八带|乌鱼|鱿鱼|肝|大肠|肥肠|肚|腰花/.test(z)&&z!=='炒肝'&&!/干鱿鱼/.test(r.s[0]?.[0]))return grams(150)
  const cut=servingCuts.find(([names])=>names.test(n))
  if(cut) {
    const [names,weight,main]=cut
    // Prefer an existing weight for the same cut, even if it appears later in the list.
    if(r.i.find(([a])=>names.test(a))!==row||r.i.some(([a,,q])=>names.test(a)&&q&&!q.startsWith('每')))return null
    if(/素|吊汤|大烩菜|全家福|盆菜|佛跳墙|拼盘|迷迭香烤鸡|酱汁扒鸡|鸡枞菌|鲍鱼茄盒|豆腐脑|国宴蟹黄鱼丸|宝石虾球与豆瓣鱼|清炖番茄牛肉|水汆丸子|牛肉清汤|麻辣脱骨鸡/.test(z))return null
    if(cut===servingCuts[0]&&/牛|羊|鸡肉/.test(z)&&!r.i.some(([x])=>x==='猪肉馅'))return null
    if(/炸酱/.test(z)&&/^(五花肉?|牛肉馅|牛肉|猪肉)$/.test(n))return grams(50)
    if(!main.test(z)) {
      if(r.level==='captions')return null
      if(/^(五花肉|肉末|肉馅|牛肉末|猪肉馅|牛肉|虾仁)$/.test(n)&&[3,4,5].includes(r.c))return grams(35)
      return null
    }
    if(/肉末|鸡丝/.test(n))return grams(40)
    if(/^(整鸡|三黄鸡|小公鸡|土鸡|鸭子|仔鸡|童子鸡|草鸡|嫩鸡|乌鸡)$/.test(n)||z==='白切鸡')return grams(300)
    if(/鸡腿$|鸡翅|鸡爪|鸭腿|鸭翅/.test(n))return grams(225)
    if(r.c===6||/饺子|馅饼|云吞/.test(z))return grams(90)
    if(/虾仁|虾球|虾肉|鱼片|鱼肉|银鳕鱼|三文鱼/.test(n))return grams(125)
    if(/烧豆腐|炖豆腐|炒蛋|滑蛋|豆腐煲|炒青菜/.test(z))return grams(100)
    return grams(weight)
  }
  if(/^(西红柿|番茄|青椒|大白菜|白菜|包菜|圆白菜|冬瓜|苦瓜|芋头|山药|茄子|土豆|豆角|扁豆|黄瓜|白萝卜|萝卜|莴笋|羽衣甘蓝|花菜|莲藕|藕|菠菜|生菜|菜心|韭菜|洋葱|芹菜|西芹|胡萝卜|豆芽|冬笋)$/.test(n)) {
    if(z.includes(n))return grams(r.c===4?200:100)
    if(r.level!=='captions'&&/^(洋葱|芹菜|胡萝卜|西芹|青椒|冬笋|豆芽)$/.test(n))return grams(/炸酱面/.test(z)?15:25)
  }
  if(r.level==='captions'||/醉蟹|腌菜|炖鸡|黄酒|酱牛肉|吊汤|炸酱|卤水/.test(z))return null
  if(/^(黄酒|料酒)$/.test(n)&&!r.i.some(([a])=>a!==n&&/酒$/.test(a)))return ml(10)
  if(n==='香油')return ml(2)
  if(n==='老抽')return ml(2)
  if(/^(酱油|生抽|黄豆酱油)$/.test(n)&&!r.i.some(([a])=>a!==n&&/酱油|生抽/.test(a)))return ml(5)
  if(n==='蚝油')return grams(5)
  if(n==='豆瓣酱'||n==='郫县豆瓣酱')return grams(10)
  if(n==='花生米'&&/宫保/.test(z))return grams(25)
  return null
}
