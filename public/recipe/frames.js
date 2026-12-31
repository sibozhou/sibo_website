// Seconds in the Bilibili cut. The step numbers here match the printed recipe.
const episodeFrames={
  BV1FBsG6AEGA:{
    1:{fishCuts:156,fishDice:113},2:{fishBlanch:231},3:{fishGold:266},4:{fishBraise:317},5:{fishSauce:429}},
  BV1kEg6zZEfV:{
    1:{dice:241,chop:154},2:{mix:184},3:{rendered:271,addLiquid:286},4:{boil:308,lowFlame:343,redOil:374},5:{redOil:374,stirFry:383},
    6:{julienne:489},7:{drizzle:457,mix:465,layer:481}},
  BV1nU4y1e7ka:{
    1:{roll:28,fry:56},2:{roll:76,triangle:91},3:{fry:117,refry:162},4:{mix:190},5:{mix:222,sauceCoat:234}},
  BV1f5411f725:{
    1:{dice:77,skimFoam:115},2:{smash:164,scent:220},3:{stirFry:310},4:{skimFat:350},
    5:{skimFat:361},6:{braise:397},7:{reduce:455,sauceCoat:9}},
  BV1Sj41157fV:{
    1:{toast:65,groundSpice:84},2:{dice:154,bias:171,mince:184,chop:223},3:{cubes:234,blanch:257},
    4:{heatOil:268,stirFry:305},5:{scent:345,stirFry:370},6:{cubes:410,lowFlame:449},7:{sauceCoat:482,garnish:6}},
  BV1Vh4y1s7ER:{
    1:{dice:209},2:{mix:325,velvet:367},3:{mix:400},4:{fry:513},5:{prep:621},6:{sauceCoat:698},7:{serve:698}},
  BV1zUBDBTEYC:{
    1:{mince:43},2:{doughMix:71,restDough:109},3:{pale:131,strain:153,rollOut:199},
    4:{spread:233,coneRoll:262,seal:280,rollOut:301},5:{foldDough:477,doubleCoil:503,patty:514},6:{lowFlame:337,sear:563,serve:420}},
  BV15P4y1F74j:{
    1:{chunks:110,beat:75},2:{heatOil:145,eggCurds:165},3:{stirFry:234},4:{stirFry:245},5:{stirFry:257,sauceCoat:287,garnish:4}},
  BV1Wc411r7q8:{
    1:{chunks:44,tile:93},2:{slices:149,segments:158},3:{mix:181,soak:222},4:{heatOil:241,scent:254},
    5:{stirFry:268},6:{stirFry:302,serve:325}},
  BV1e5L4zQEta:{1:{slices:90,crosshatch:107,diamond:115},2:{velvet:247},3:{fry:261}},
  BV16M4y187u9:{1:{slices:87,marinate:100},2:{flourCoat:122,crumbs:136}},
  BV1ovGX6GEk1:{1:{mix:32,caramel:56},2:{velvet:87}},
  BV1Mj1yBJExY:{
    5:{portions:390,fillWrapper:425,bun:453,steam:472,serve:489}},
  BV1PW4y127cR:{
    1:{slices:60,strips:89},2:{marinate:99},3:{mix:137,coat:174},4:{fry:195,drain:252},
    5:{mix:278,thicken:290},6:{sauceCoat:330,serve:317}}
}
// These labels describe moments in the optional video player only.
const frameNotes={
  BV1f5411f725_9:['片头成品预览','Finished dish in the opening'],
  BV1Sj41157fV_6:['片头成品预览','Finished dish in the opening'],
  BV15P4y1F74j_4:['片头成品预览','Finished dish in the opening'],
  BV15P4y1F74j_75:['鸡蛋打入碗中，搅打前','Eggs in the bowl before beating'],
  BV15P4y1F74j_257:['鸡蛋回锅','Returning the eggs to the wok'],
  BV1Sj41157fV_65:['查看花椒','Checking the peppercorns'],
  BV1Sj41157fV_410:['豆腐保持块形','Tofu cubes holding their shape'],
  BV1nU4y1e7ka_91:['青椒剖开，切三角块前','Halved pepper before cutting triangles'],
  BV1ovGX6GEk1_32:['糖加水炒化','Dissolving the sugar in water'],
  BV1ovGX6GEk1_56:['糖色和气泡','Caramel color and bubbles'],
  BV1kEg6zZEfV_241:['已切好的肉丁下锅','Diced pork going into the wok'],
  BV1zUBDBTEYC_420:['烙好的葱油饼层次','Layers of the finished pancake']
}

// The generated artwork is independent of the video timestamps above.
const stillSrc=id=>typeof pictures==='undefined'?'photos/'+id+'.webp':pictures[id]
const dishPortraits=new Set('-ZGra58CNM0 42vG_dVEBQg 5fDpdYnFh1E AnggK-7GLpQ BWl1c8Hy9ls ENkAK0gNN2A GUmZznK7eZQ LEGbkmB8s8k MfGxxMrUwNI PGBH-yDsTR8 Tx6PZtPEKVQ _IlxnazefTU hBE12wsl2Tc ihLr7GbOm4k oQcvTxXNkp0 u9XrtajClEU'.split(' '))
const dishImages={
  '红烧肉':'pork','葱油饼':'pancakes','麻婆豆腐':'tofu','宫保鸡丁':'chicken','地三鲜':'vegetables',
  '糖醋里脊':'sweetpork','醋溜白菜':'cabbage','西红柿炒鸡蛋':'eggs','老北京炸酱面':'noodles',
  '非遗小包子':'bao','白切鸡':'PGBH-yDsTR8','老式回锅肉':'u9XrtajClEU','牛肉焖饭':'Tx6PZtPEKVQ'
}
function dishArt(r){
  return r.pic || (dishPortraits.has(r.id)?r.id:dishImages[r.z])
}
function sectionArt(r){
  const name=r.z
  if(/饺子|水饺|煎饺|蒸饺|锅贴/.test(name))return 'dumplings'
  if(/包子|小笼包|肉包|汤包/.test(name))return 'bao'
  if(/粽|糯米|八宝饭|米饭|炒饭|烩饭|焖饭|抓饭|盖饭/.test(name))return 'rice'
  if(/月饼|烧饼|锅盔|烙饼|酥饼|糖饼|馒头|花卷/.test(name))return 'dough'
  if(/豆腐|豆花/.test(name)&&!/豆腐皮|日本豆腐|臭豆腐|冻豆腐|豆腐丝|河蟹|蟹豆腐|内酯豆腐/.test(name))return 'tofu-cubes'
  if(/鸡蛋|炒蛋|蒸蛋|蛋黄|蛋清|蛋花/.test(name))return 'eggbasket'
  if(/面条|面$|拌面|拉面|汤面|汆面/.test(name)&&!name.includes('和面'))return 'fresh-noodles'
  if(/鱼头|蟹|蛤蜊|蛏|扇贝|鲜贝|八带|八爪|鲍鱼|海参|龙虾|海鲜|鱿鱼|墨鱼|乌鱼花|乌贼/.test(name))return 'seafood'
  if(r.c===8)return /饼|酥|包子|和面/.test(name)?'dough':'sweets'
  if(r.c===7)return 'broth'
  if(/蒸|烧麦|烧卖|发糕/.test(name))return 'steamer'
  if(/红烧|黄焖|炖|砂锅|焖|煲/.test(name))return 'braise'
  if(/五香|卤|香料|十三香|酱香|香辣/.test(name))return 'spices'
  if(r.c===6)return /米|粥|饭/.test(name)?'rice':'dough'
  if(r.c===4)return /炒|爆|煎/.test(name)?'wok':/拌|蒜|葱|辣/.test(name)?'aromatics':'produce'
  if(/虾/.test(name)&&!/龙虾|虾皮|虾酱|虾籽|虾油/.test(name))return 'shrimp'
  if(/羊/.test(name))return 'lamb'
  if(/排骨|小排|猪排/.test(name))return 'ribs'
  if(/肉丸|肉馅|肉末|肉糜|狮子头|四喜丸子/.test(name))return 'mince'
  if(/鸭/.test(name)&&r.c===2)return 'poultry'
  if(/牛肉|牛肋|牛柳|牛排|牛腩|牛里脊|肥牛/.test(name))return 'beef'
  if(r.c===2&&/鸡/.test(name)&&!/鸡爪|凤爪|鸡肝|鸡心|鸡胗/.test(name))return 'chicken-raw'
  if(/五花肉|红烧肉|扣肉|回锅肉|东坡肉|白肉|粉蒸肉/.test(name))return 'pork-belly'
  if(r.c===3)return /鱼|鲈|鳜|鲤/.test(name)?'fish':'seafood'
  if(/蛋/.test(name))return 'eggbasket'
  if(/姜|椒|蒜|葱|香辣|麻辣|酱|香料/.test(name))return 'aromatics'
  if(/肉/.test(name)&&r.i.some(([n])=>/五花|猪肉/.test(n)))return 'pork-belly'
  return 'wok'
}
function photoPanels(sheet,keys){
  const panels=keys.split(' ')
  const rows=panels.length/3
  return panels.map((_,i)=>({sheet,x:i%3*50,y:Math.floor(i/3)*100/(rows-1),rows}))
}
const teachingPhotos=new Map()
for(const [sheet,keys] of Object.entries({
  knifeboard:'julienne strips dice slices bias roll mince scallion segments',
  prepboard:'cubes diamond triangle smash crosshatch shrimpBack ball patty crumbs',
  doughboard:'doughMix knead proof doughRope portions rollOut fillWrapper pleat bun',
  wokboard:'velvet flourCoat coat fry drain sear scent stirFry steam',
  sauceboard:'simmer rolling skimFoam skimFat redOil caramel thinGlaze thicken thick',
  spiceboard:'star cassia bay peppercorn chile clove fennel tsaoko nutmeg',
  fishsteps:'fishCuts fishDice fishBlanch fishGold fishBraise fishSauce',
  waterboard:'boil blanch braise strain pressure soak reduce cool addLiquid',
  flavorboard:'mix marinate drizzle garnish season golden spiceBag chunks prep',
  handling:'chop spread chill refry layer restDough bake score cold',
  process:'dry bind puree peel halve pickOut mash dip rollUp',
  pastry:'pale coneRoll seal foldDough doubleCoil scallionKnot - toast moonMold',
  cookboard:'heatOil eggCurds beat rendered groundSpice mixBatter lowFlame highFlame sauceCoat'
})){
  const photos=photoPanels(sheet,keys)
  keys.split(' ').forEach((key,i)=>{
    if(key!=='-')teachingPhotos.set(key,photos[i])
  })
}
const dishSteps=new Map()
for(const [sheet,[id,keys]] of Object.entries({
  'steps-cabbage':['dQqQBkt6DGQ','1:chunks 1:tile 2:slices 2:segments 3:soak 4:scent 5:stirFry 6:stirFry 6:serve'],
  'steps-chicken':['c6WRS8xSA-4','1:dice 2:velvet 3:mix 4:fry 4:drain 5:scent 5:stirFry 6:sauceCoat 7:serve'],
  'steps-eggs':['6mm-RuknFIY','1:chunks 1:scallion 1:beat 2:eggCurds 3:scent 3:stirFry 4:thinGlaze 5:stirFry 5:garnish'],
  'steps-noodles':['qXuAO6Jes_0','1:dice 2:mix 3:rendered 3:addLiquid 4:redOil 5:stirFry 6:julienne 7:mix 7:layer'],
  'steps-pancakes':['T7qONDNQ7WQ','1:mince 2:knead 3:pale 4:spread 4:coneRoll 5:doubleCoil 5:patty 6:sear 6:serve'],
  'steps-pork':['SP4ikIjmJM4','1:dice 1:skimFoam 2:scallionKnot 3:stirFry 4:skimFat 5:braise 6:pickOut 7:reduce 7:sauceCoat'],
  'steps-rice':['Tx6PZtPEKVQ','1:chunks 2:chunks 3:star 4:scent 5:skimFoam 6:pressure 7:soak 7:boil 7:drizzle'],
  'steps-sweetpork':['dSu3RcS_EmI','1:score 1:strips 2:marinate 2:mixBatter 3:coat 4:fry 4:drain 5:thicken 6:sauceCoat'],
  'steps-tofu':['l-aTFrsIVOA','1:toast 1:groundSpice 2:dice 3:cubes 3:blanch 4:stirFry 5:stirFry 6:cubes 7:garnish'],
  'steps-veg':['mJzFaN2Zb8o','1:roll 1:drain 2:flourCoat 2:triangle 3:fry 3:drain 4:mix 5:scent 5:sauceCoat']
})){
  const photos=photoPanels(sheet,keys)
  keys.split(' ').forEach((key,i)=>{
    if(key!=='-')dishSteps.set(id+':'+key,{...photos[i],step:true})
  })
}
function stepArt(r,i,key){
  const photo=dishSteps.get(r.id+':'+(i+1)+':'+key)
  if(photo)return photo
  const dish=dishArt(r)
  if(dish && i===r.s.length-1 && /^(serve|garnish|sauceCoat|layer)$/.test(key) && findVisuals(r,i).at(-1)[0]===key)return {id:dish,dish:true}
  if(key==='cubes'&&r.z.includes('豆腐'))return {id:'tofu-cubes'}
  if(key==='bun')return {id:'bao'}
  if(key==='knead'&&r.c===6)return {id:'dough'}
  return teachingPhotos.get(key)
}
