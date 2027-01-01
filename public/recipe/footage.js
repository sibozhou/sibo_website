// Bilibili and YouTube are separate edits. Each shot has seconds, two labels and an optional matching diagram key.
const biliMoments={
  BV1t24y1u7mQ:{0:[[177,'剔骨','Debone'],[190,'刮下鱼肉','Scrape the fillet','scrape'],[223,'凉水浸泡','Soak in cold water']]},
  BV1aP4y1w7U3:{
    0:[[8,'清水浸泡','Soak in water','soak'],[11,'加少许食用碱煮','Boil with a little food-grade alkali','boil'],[33,'煮平后切块','Cut once flat']],
    2:[[133,'倒香油','Add sesame oil'],[139,'鱿鱼回锅','Return the squid to the wok'],[152,'加冬笋和香菇','Simmer with bamboo shoots and shiitakes','braise'],[192,'勾芡','Thicken the sauce'],[200,'加猪油','Finish with lard']]
  },
  BV1qs4y1Z7wb:{
    0:[[197,'切宽条','Cut wide strips'],[211,'鱼条七两四','Fish weight'],[232,'按鱼重算盐量','Calculate the salt by weight'],[269,'加味精','Add MSG'],[271,'糖4克','Weigh 4 g sugar'],[307,'一个蛋黄','One egg yolk']],
    2:[[445,'炸鱼条','Fry the strips'],[447,'沥油','Drain','drain']],
    3:[[450,'化黄油','Melt the butter'],[512,'裹匀香椿蓉','Toss with the toon paste','toss']]
  },
  BV1Wg411x73v:{
    2:[[312,'按成圆饼','Press into a round'],[325,'擀成椭圆形','Roll into an oval','roll'],[334,'糖面朝下','Fry sugar side down'],[370,'捞出糖油饼','Lift out the flatbread','lift']]
  },
  BV1uTsb6tEbz:{
    0:[[12,"3千克羊肉","The lamb weighs 3 kg"],[35,"清水2千克","Measure 2 kg of water"],[41,"水热前澥酱","Loosen the paste before the water gets hot"],[43,"按羊肉重量的4.5%称黄酱","Weigh the paste at 4.5% of the lamb weight"],[45,"本锅用135克黄酱","135 g of soybean paste for this batch"],[66,"垫篦子，开锅撇沫","Add the rack and skim as it boils"]]
  },
  BV11z421h7Tz:{
    0:[[28,"去皮去核","Remove the skin and pit"],[82,"西柚肉拆成细丝","Separate the grapefruit pulp"],[109,"加冰矿泉水","Add ice-cold mineral water"],[111,"两份牛油果配一份水","Two parts avocado to one part water"],[131,"果泥和西柚丝都冷藏","Chill both the purée and grapefruit"],[134,"冷藏40分钟","Refrigerate for 40 minutes"],[140,"片中估计约四五度","The chef estimates about 4–5°C"]],
    1:[[147,"取出轻轻搅匀","Stir gently after chilling"],[161,"用冷藏过的杯子","Use chilled serving cups"],[168,"饼干点缀","Finish with a wafer"]]
  },
  BV15f7t6EEKV:{
    3:[[188,"牛肉压制30分钟","Pressure-cook the beef for 30 minutes"]],
    4:[[168,"面粉一斤","500 g wheat flour"],[171,"糯米粉二两","100 g glutinous rice flour"],[174,"泡打粉原片标注","Original baking powder caption"],[176,"生粉一两","50 g starch"],[178,"澄面一两","50 g wheat starch"],[218,"调至酸奶状","Mix to the consistency of yogurt"]],
    5:[[248,"整块挂糊下锅","Fry the coated beef in large pieces"],[256,"炸至金黄","Golden crust before slicing"]]
  },
  BV1FhMt6KE2U:{
    0:[[26,"面粉中央开窝","Make a well in the flour"],[30,"水温低于30°C","Use water below 30°C"],[32,"面粉二斤","1 kg of flour"],[33,"片中提到的水量","The caption mentions 220–230 g water"],[43,"把干粉拌进来","Draw in the dry flour"]],
    1:[[85,"柳叶形、三棱、两头尖","Willow leaves with a triangular cross section and pointed ends"],[96,"抓捏面絮检查湿度","Squeeze the crumbs to check that they hold together"],[126,"醒面20分钟","Rest for 20 minutes"]],
    2:[[159,"菠菜梗切3厘米段","Cut the spinach stems into 3 cm lengths"],[176,"花椒水加一瓣八角","Add one point of a star anise pod"],[181,"关火浸泡","Steep off the heat"],[195,"笋片厚约2至3毫米","Slice bamboo shoots 2–3 mm thick"],[221,"先焯笋片","Blanch the bamboo first"],[236,"捞出过凉","Lift out and cool in cold water"]],
    3:[[249,"本次用猪通脊","Pork loin in this version"]]
  },
  BV1rc411m7Fz:{
    0:[[67,"鹅毛葱的切法","Cut long diagonal scallion slices"],[81,"剔去筋膜","Remove tough sinew"],[88,"逆纹切稍厚的片","Slice across the grain, a little thicker"],[107,"七八两肉","About 350–400 g of meat"],[257,"品尝时明确说是羊肉","The tasting explicitly identifies lamb"]],
    1:[[113,"姜丝先下，随即放肉","Ginger first, immediately followed by lamb"],[147,"稍停再翻出焦香","Pause between turns to brown the meat"],[167,"调味用量","Season the lamb"],[183,"沿锅边烹黄酒","Pour huangjiu around the edge"],[192,"锅边醋","Splash vinegar around the wok"]],
    2:[[196,"收干后放葱","Add scallions once the liquid cooks off"],[224,"放香菜，快速翻出","Toss briefly with cilantro and serve"]]
  },
  BV1ckn26XEkE:{
    3:[[431,"铺菜叶","Lay greens over the pork"],[435,"翻扣装盘","Invert onto a plate"]],
    4:[[313,"调肉丝面的腐乳酱","Season the tofu paste for the noodles"]],
    5:[[304,"五花肉切丝","Slice the pork into thin strips"]],
    6:[[326,"配菜的粗细","Thickness of the vegetable strips"]],
    7:[[338,"取臭豆腐罐里的红油","Use the oil from the stinky tofu jar"],[360,"用筷子拨散肉丝","Separate the pork with chopsticks"],[378,"加蚝油","Add oyster sauce"]],
    8:[[385,"先放豆丝","Tofu strips first"],[389,"再放木耳丝","Add the wood ear"],[393,"最后放青红椒","Peppers last"],[485,"锅挑面趁热拌","Toss the noodles straight from the pot"]]
  },
  BV17aKw6DEzq:{
    3:[[202,"加糖","Stir in sugar"],[218,"再撒葱末","Add minced scallion"],[248,"面码的切法","How to cut the toppings"],[252,"浇炸酱","Spoon on the sauce"],[256,"挑拌均匀","Toss to coat"]]
  },
  BV1U8ecznE3W:{
    3:[[411,"备好面码","Set out the toppings"],[424,"黄瓜去皮","Peel the cucumber"],[453,"芹菜斜切","Slice celery on the bias"],[455,"心里美萝卜切丝","Julienne watermelon radish"],[457,"浇牛肉炸酱","Spoon on the beef sauce"],[464,"挑起拌匀","Lift and toss"]]
  },
  BV1GqEyzrENM:{
    0:[[55,"横切成段","Cut crosswise"],[62,"中间可再划一刀","Optional score down the middle"],[78,"加盐和葱姜腌半小时","Marinate for half an hour"]],
    1:[[88,"打散一个鸡蛋","Beat one egg"],[112,"蘸蛋液后下锅煎","Pan-fry the egg-coated fish"]]
  },
  BV1P7rfB3EB4:{
    3:[[333,"葱边微黄再放鱼骨","Wait for golden edges on the scallions"],[351,"鱼骨不粘锅再翻面","Turn when the bones release"],[365,"压碎白胡椒粒","Crush the peppercorns"],[377,"冲开水熬汤","Pour in boiling water"],[390,"熬汤15至20分钟","Boil for 15–20 minutes"],[393,"久熬汤色发灰","Why the broth turns gray"]],
    5:[[437,"测汆鱼丸的水温","Check the poaching water temperature"]]
  },
  BV1jEyUB6EK6:{
    1:[[165,"葱姜先下锅","Add scallion and ginger first"],[170,"下排骨和火腿","Add ribs and ham"]],
    2:[[183,"先抓出黏性","Work the meat until sticky"],[189,"按每斤肉计量","Seasoning per 500 g of meat"],[192,"盐和味精的标注","Salt and MSG quantities"],[194,"接下来加糖，2至3克","Sugar comes next, 2–3 g"],[197,"胡椒粉3克","3 g ground pepper"]]
  },
  BV1FTKZ6jE2S:{
    0:[[74,"冬笋切薄片","Slice the shoots thinly"],[84,"香菇和冬笋一起焯水","Blanch mushrooms and shoots together"],[96,"原锅加葱姜焯鸡块","Blanch chicken with scallion and ginger in the same water"]],
    2:[[140,"鸡肉分批下锅炸","Fry the chicken in batches"]],
    4:[[190,"加水后放胡椒粉","Pepper after the water"],[201,"捞出八角","Remove the star anise"]],
    5:[[156,"鸡块铺在香菇和冬笋上","Layer chicken over mushrooms and bamboo"],[205,"确认香菇垫底","Mushrooms underneath the chicken"],[210,"浇热汤","Pour over the hot broth"],[219,"放两粒干贝","Add two dried scallops"],[239,"开锅后再盖盖","Cover once boiling"]],
    6:[[260,"滤出汤汁","Strain the braising liquid"]]
  },
  BV1cRgVzJEa7:{
    0:[[31,"本批用10个蛋","Ten eggs for the batch"],[60,"拌入牛奶","Whisk in milk"],[63,"用小调料勺加盐","Measure salt with the small seasoning spoon"]],
    1:[[81,"用无盐黄油","Use unsalted butter"],[103,"拌入一小勺酸奶油","Stir in sour cream"],[112,"小火不停搅动","Keep whisking over gentle heat"],[150,"蛋液抱团时关火","Stop when soft curds form"]],
    2:[[125,"另起锅煎面包","Toast the bread in a second pan"],[175,"铺上嫩炒蛋","Top with scrambled eggs"]]
  },
  BV1uj411C7cD:{
    0:[[20,"干百合泡发","Soak the dried lily bulb"],[35,"银耳凉水泡约两小时","Soak the snow fungus for about 2 hours"],[52,"冰糖约80克","About 80 g rock sugar"]],
    1:[[89,"切下带蒂的盖子","Reserve the stem end"],[95,"旋转去核","Twist out the core"]],
    2:[[155,"每盅3颗红枣","Three dates per pear"],[168,"每个梨放入一只碗","A bowl for each pear"],[186,"大火蒸","Steam over high heat"],[197,"蒸15分钟","Steam for 15 minutes"],[260,"偏软口感的总时长","Longer total time for softer pears"]]
  },
  BV1rp4y1b79t:{
    0:[[24,"另锅打入整蛋","Poach eggs separately"],[37,"盖盖煮6至7分钟","Cover and poach for 6–7 minutes"],[44,"砂锅另煮醪糟","Cook the rice mixture in a clay pot"]],
    1:[[65,"加红糖","Add brown sugar"],[72,"下枸杞","Add goji berries"],[80,"搅入糖桂花","Stir in osmanthus syrup"],[89,"沥干荷包蛋铺在汤面","Drain and top with the poached eggs"]]
  },
  BV1si4y1V7H1:{
    0:[[103,"蛋液拌入大葱末","Mix chopped scallion into the eggs"],[124,"泡干贝、搓丝、略炸","Soak, shred and fry the scallop"]],
    1:[[41,"海参切丁","Dice the sea cucumber"],[49,"火腿切丁","Dice the ham"],[85,"熟虾仁切丁","Dice cooked shrimp"],[92,"配料先做熟","Pre-cook the mix-ins"]],
    2:[[144,"先炒蛋","Egg first"],[147,"再下熟配料","Cooked mix-ins next"],[149,"再下米饭","Then the rice"],[164,"锅边淋水散饭团","Loosen clumps with steam"],[200,"临出锅放小香葱","Add thin scallions just before plating"],[213,"撒干贝丝","Finish with fried scallop strands"]]
  },
  BV1bA411H7So:{
    0:[[15,"鸡胸肉或鸡里脊","Chicken breast or tenderloin"],[18,"刀背砸茸","Pound with the back of the cleaver"]],
    1:[[28,"鸡茸加葱姜","Add scallion and ginger"],[34,"加盐","Season the mince"],[37,"搅出旋涡","Create a whirlpool"],[42,"先下半碗鸡茸","Pour in half the mixture"]],
    2:[[54,"鸡茸上浮后撇沫","Skim when the chicken rises"],[58,"再倒另一半","Add the rest"],[63,"别让汤大滚","Avoid a rolling boil"],[73,"再撇沫","Skim again"],[85,"浓味可多熬","Optional longer simmer"]]
  },
  BV1ch41147Tq:{
    0:[[10,"麻酱先拌糖","Stir sugar into sesame paste"]],
    1:[[24,"香醋的选择","Choice of vinegar"],[33,"少许老抽调色","Dark soy for color"],[39,"矿泉水澥开","Thin with mineral water"],[44,"加蜂蜜","Mix in honey"],[51,"酱汁浓度","Dressing consistency"]],
    2:[[60,"选黄心白菜","Choose yellow-hearted napa cabbage"],[78,"大盆翻拌","Toss in a large bowl"],[83,"撒白芝麻","Finish with white sesame seeds"]]
  },
  BV1164y1F7hv:{
    0:[[87,"每包3人份","Three servings per packet"],[112,"主料包组成","Ingredients in the sachet"],[119,"冰糖中已配盐","Salt included with rock sugar"],[149,"清洗主料","Rinse the main ingredients"],[152,"装入小料袋","Fill the sachet"]],
    1:[[145,"每包配水1.5升","1.5 L water per packet"],[154,"先煮1小时45分钟","First cook for 1 hour 45 minutes"],[158,"再放冰糖和桂花","Add sugar and osmanthus"],[162,"再煮15分钟","Cook 15 minutes more"],[165,"密封冷藏过夜","Seal and refrigerate overnight"],[168,"饮用前过滤","Strain before serving"]]
  },

  BV1huiXB9EkV:{4:[[497,'第二次煨，加入冬笋和香菇','Bamboo shoots and shiitakes in the second braise']]},
  BV1LJ4m1s78U:{5:[[357,'面团放上托板','Dough on the board'],[370,'往沸水里削面','Shaving noodles into the pot']]},
  BV17nbbzYEWs:[
    [[591,'带皮鱼肉改刀','Cutting the fillet']],
    [[629,'调酱汁','Mixing the sauce']],
    [[738,'烤前刷汁','Brushing on the sauce']],
    [[743,'鳗鱼烤制时间','Baking time for eel']]
  ],
  BV1nU4y1e7ka:[
    [[28,'土豆滚刀块','Roll-cut potato pieces'],[56,'小火炸土豆','Frying the potatoes gently','fry']],
    [[76,'茄子滚刀块','Roll-cutting the eggplant'],[90,'青椒三角块','Cutting pepper triangles','triangle']],
    [[115,'茄子下锅','Frying the eggplant'],[161,'复炸','The second fry','refry']],
    [[189,'调碗芡','Mixing the sauce']],
    [[234,'挂汁','Checking the glaze']]
  ],
  BV1FBsG6AEGA:[
    [[113,'姜切丁','Dicing ginger'],[136,'带鱼横划浅刀','Scoring the hairtail'],[158,'带鱼段和鱿鱼圈','Hairtail sections and squid rings','fishCuts']],
    [[231,'开水烫鱼','Scalding the fish']],
    [[265,'炸香小料','Frying the aromatics']],
    [[270,'下鱼','Adding the fish'],[315,'加盖焖鱼','Covering the wok','fishBraise']],
    [[407,'汤汁收浓','Reducing the sauce'],[429,'成菜的浓度','Sauce on the plate','fishSauce']]
  ],
  BV1kEg6zZEfV:[
    [[98,'五花肉切丁','Dicing the pork belly'],[141,'切葱','Cutting the scallion','chop']],
    [[183,'澥开两种酱','Loosening the two pastes']],
    [[215,'八角入油','Frying the star anise'],[241,'下肉丁开始煸炒','Adding the pork to render its fat','rendered'],[287,'倒酱','Adding the paste','addLiquid']],
    [[304,'熬酱','Simmering the sauce'],[374,'反油','Oil rising to the surface','redOil']],
    [[383,'下葱花','Stirring in the scallion']],
    [[476,'切好的面码','Finished cuts on the noodles'],[486,'面码和青蒜','Toppings and green garlic']],
    [[454,'浇酱','Adding the sauce'],[465,'先拌面','Mixing the noodles','mix'],[481,'再加面码','Adding the toppings','layer']]
  ]
}
// Same subjects as above, found separately in the YouTube player.
const youtubeMoments={
  '7HjQVmqoFys':{0:[,205,223]},
  // Step and shot indices start at zero. Leave shot 0 empty when the step has its own cue.
  iQHCzVS2Yjc:{0:[,11,33],2:[,139,152,192,200]},
  'ld_vO-dNHmQ':{0:[,208,230,266,270,307],2:[,445],3:[,508]},
  YtS5RVcq_r4:{2:[,325,334,370]},
  SP4ikIjmJM4:{0:[,115],1:[,218],3:[,350],4:[,361,395],5:[,438],6:[,9]},
  mJzFaN2Zb8o:[[27,54],[74,91],[115,146],[188],[234]],
  GUmZznK7eZQ:[[113,137,156],[231],[260],[269,316],[406,427]],
  qXuAO6Jes_0:[[123,154],[183],[215,241,285],[306,374],[383],[476,486],[453,463,480]],
  DmAmTIHuOxE:{0:[,30,32,33,43],1:[,96,126],2:[,176,181,195,221,239]},
  vPgUWvmjCRM:{0:[,60,78],1:[,137]},
  h8gDb03RqLU:{4:[,171,174,176,178,220],5:[,256]},
  'I-NO5JNDm6U':{3:[,351,365,377,390,393]},
  'PGBH-yDsTR8':{6:[,363]},
  fgFnTnB7zuA:{1:[,170],2:[,189,192,195,197]},
  dSu3RcS_EmI:{0:[,82],2:[,174],3:[,257],4:[,290],5:[,310]},
  i4g1kQnFpGE:{3:[,426,453,455,457,464]},
  T7qONDNQ7WQ:{1:[,109],2:[,151,174],3:[,252,267,299],4:[,503,513],5:[,584,600]},
  K996hCJHkJY:{3:[,434],7:[,360,378],8:[,388,393,485]},
  '6mm-RuknFIY':{0:[,81],1:[,167],4:[,271,4]},
  vX5ipa94TBI:{4:[,409,453,472,489]},
  GqhXxzdwzTU:{0:[,90,151]},
  'T_L6-I8EkKE':{0:[,84,96],4:[,201],5:[,205,212,219,235]},
  '5aXnQMjLXeY':{0:[,84,109,111,131,134,140],1:[,161,168]},
  UVQwAKil1L0:{0:[,83,88,107,257],1:[,147,167,183,192],2:[,223]},
  P_SvFoGYb3E:{0:[,98],1:[,136]},
  dLCOs8NDROo:{5:[,370]},
  'l-aTFrsIVOA':{0:[,80],1:[,123,198,221],2:[,255],3:[,303],4:[,363],5:[,428],6:[,5]},
  BWl1c8Hy9ls:{3:[,217]},
  'c6WRS8xSA-4':{1:[,367]},
  atBeiY1nHGc:{3:[,218,248,252,256]},
  j2d0ZWCTGoI:{0:[,54]},
  ihLr7GbOm4k:{6:[,595]},
  Mujzb7sd8Tc:{4:[,244]},
  dQqQBkt6DGQ:{0:[,86],1:[,158],2:[,214],3:[,254],5:[,319]},
  '-ZGra58CNM0':{0:[,36,41,43,45,67],3:[,304]}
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
  if(!r.y)return
  if(r.reading)return r.s[i][2]
  const moment=youtubeMoments[r.y]?.[i]?.[shot]
  if(shot)return moment?.preview??moment
  return r.s[i][2]??r.anchors?.[i]??moment??sceneCues[r.y]?.[i]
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
// Original scene and caption marks belong to one upload. Never use a transcript row as a recipe index.
function stepSources(r,i,shot=0){
  // A shorter edit covers only steps independently seen in that upload.
  const bvid=!r.reading&&(!r.bTitle||sceneCues[r.b?.[0]]?.[i]!==undefined)&&r.b?.[0]
  const shots=stepShots(bvid,i)
  const cue=youtubeCue(r,i,shot)
  const draft=!r.reading&&!shot&&cue===undefined?draftCues[r.y]?.[i]:undefined
  const y=cue??draft, b=shots?.[shot]?.[0]??(shot?undefined:sceneCues[bvid]?.[i])
  const duration=r.bSeconds||r.sec
  // A different first cue is not evidence that the later shots line up.
  const first=shot?youtubeCue(r,i):undefined
  const close=r.y&&bvid&&!r.bTitle&&(first===undefined||first===shots?.[0]?.[0])&&
    Math.abs(r.sec-duration)<=Math.min(10,Math.min(r.sec,duration)*.03)
  function source(id,sec,other,length){
    if(!id)return
    const borrowed=sec===undefined&&close&&other<length
    if(borrowed)sec=other
    const preview=!r.reading&&(shot?youtubeMoments[id]?.[i]?.[shot]?.preview!==undefined:previewSteps[id]?.includes(i))
    return {id,sec,kind:sec===undefined?'full':borrowed?'borrowed':id===r.y&&draft!==undefined?'draft':preview?'preview':'direct'}
  }
  return {shots,yt:source(r.y,y,b,r.sec),bili:source(bvid,b,y,duration)}
}
function stepLinks({yt,bili}){
  function link(platform,cue){
    if(!cue)return ''
    const {id,sec,kind}=cue
    const url=platform==='YouTube'?youtube(id,sec):
      'https://www.bilibili.com/video/'+id+'/'+(sec===undefined?'':'?t='+Math.floor(sec))
    const prefix=kind==='draft'?t('字幕草稿 ','Draft cue '):kind==='direct'?'':t('约 ','≈ ')
    return external(url,platform+' · '+(sec===undefined?t('整集','Full episode'):prefix+timestamp(sec)))
  }
  return link('YouTube',yt)+link('Bilibili',bili)
}
function filmButton(r,i,key,inline=true){
  // This panel shows the finished steamed roll, visible in the serving shot.
  if(r.id==='ihLr7GbOm4k'&&i===6&&key==='steam')key='serve'
  const match=key&&!r.reading?stepShots(r.b?.[0],i)?.findIndex(s=>s[3]===key)??-1:-1
  const n=Math.max(0,match)
  const sources=stepSources(r,i,n)
  const {yt,bili}=sources
  if(!yt&&!bili){
    const link=r.credit?external(r.credit,t('字幕档案','Caption archive')+' · '+timestamp(r.anchors[i])):
      r.w?external(r.w,'Weibo'):''
    return link?'<div class="film-links">'+link+'</div>':''
  }
  const name=t('站内播放','Play here')
  const watch=inline&&(bili||canEmbedYT)?`<button class="watch" data-film="${i}" ${n?'data-shot="'+n+'"':''} aria-haspopup="dialog" aria-label="${name}" title="${name}">${icon('SquarePlay',18)}${r.reading?timestamp(yt.sec):''}</button>`:''
  if(r.reading)return watch||external(youtube(yt.id,yt.sec),timestamp(yt.sec))
  const overview=inline?key&&recipePhotos(r,i)?.length>1:timedImages[r.id+'/'+i]
  const whole=match<0&&overview&&(yt?.sec!==undefined||bili?.sec!==undefined)
  return `<div class="film-links">${whole?`<small>${t('整步参考','Whole step')}</small>`:''}${stepLinks(sources)}${watch}</div>`
}
function showFootage(i,shot=0){
  const r=selected, s=r.s[i]
  const sources=stepSources(r,i,shot)
  const {shots,yt,bili}=sources
  const useBili=bili&&(!canEmbedYT||!yt||yt.sec===undefined||bili.sec!==undefined&&bili.kind!=='borrowed')
  const {id,sec,kind}=useBili?bili:yt
  const start=Math.floor(sec??0)
  const src=useBili?`https://player.bilibili.com/player.html?bvid=${id}&t=${start}&autoplay=1&muted=1&danmaku=0`:
    canEmbedYT?`https://www.youtube-nocookie.com/embed/${id}?start=${start}&playsinline=1`:''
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
  if(!src)stage.innerHTML=stepLinks(sources)
  else if(stage.dataset.src!==src||shots){
    stage.innerHTML=`<iframe title="${esc(editionTitle(r))}" src="${esc(src)}" allow="autoplay; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    stage.dataset.src=src
  }
  const note=kind==='full'?t('整集播放 · 本步时间点尚未核实。','Full episode. This step has no confirmed time yet.'):
    kind==='draft'?t('时间点来自字幕草稿，画面可能稍后出现。','The draft caption marks the dialogue. The action may follow later.'):
    kind==='borrowed'?t('时间参照另一平台的同版视频。','Approximate time from the matching edition on the other platform.'):
    kind==='preview'?t('时间参照原片进度条预览。','Approximate time from the original video preview.'):''
  const visuals=findVisuals(r,i)
  $('.film-notes').innerHTML=`
    ${shots?`<div class="film-shots">${shots.map(([sec,z,e],n)=>`<button data-film="${i}" data-shot="${n}" aria-pressed="${n===shot}"><b>${timestamp(sec)}</b>${pair([z,e])}</button>`).join('')}</div>`:''}
    ${note?`<small>${note}</small>`:''}
    <div class="links">${src?stepLinks(sources):''}${visuals.length?action('diagrams',icon('Grid2X2',15)+t('本步图片','Step images'),'compare'):''}</div>
    <small>${t('在 YouTube 设置中选择画质。登录后，可在支持的视频上选择 Premium 画质。','For HD, open YouTube and use Settings → Quality. Sign in for Premium options where available.')}</small>
    <div class="visual-source"><strong>${esc(editionTitle(r))}</strong>${pair(s)}</div>`
  if(!viewer.open)viewer.showModal()
  viewer.scrollTop=0
}
viewer.addEventListener('close',()=>{
  if(!viewer.open&&viewer.querySelector('.film-stage'))viewer.replaceChildren()
})
