// Seconds in the Bilibili cut. The step numbers here match the printed recipe.
const episodeFrames={
  BV1agmozUEJ3:{5:{garnish:246}},
  BV18aC7z4EEo:{1:{chunks:26}},
  BV1H91azxETj:{7:{mix:225}},
  BV1HV1FzYEFm:{4:{drizzle:253}},
  BV1uTsb6tEbz:{4:{fry:4,serve:306}},
  BV1nwsz6rES4:{3:{stirFry:299}},
  BV1GpWd6uEVA:{4:{season:269},7:{rollUp:511,serve:589}},
  BV14PWE6dEUq:{6:{season:204},7:{cold:231,chunks:365}},
  BV1DdxT6MEby:{2:{fry:63},4:{layer:202,serve:219}},
  BV1SeHw6VErn:{4:{slices:544}},
  BV1R7Jk68Eow:{3:{slices:160}},
  BV1yvpi6eEj8:{6:{serve:352}},
  BV1N6an6EEx8:{5:{serve:244}},
  BV1oceP6oE2w:{1:{segments:38},2:{flourCoat:115}},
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
    1:{dice:209},2:{mix:325,velvet:367},3:{mix:400},4:{fry:513},5:{prep:621},7:{serve:698}},
  BV1zUBDBTEYC:{
    1:{mince:43},2:{doughMix:71,restDough:109},3:{pale:131,strain:153,rollOut:199},
    4:{spread:233,coneRoll:262,seal:280,rollOut:301},5:{foldDough:477,doubleCoil:503,patty:514},6:{lowFlame:337,sear:563,serve:600}},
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
  BV1agmozUEJ3_246:['撒青蒜片','Green garlic over the rice'],
  BV18aC7z4EEo_26:['猪蹄斩段','Chopped trotter sections'],
  BV1uTsb6tEbz_4:['片头预览：大块炸制','Frying large slabs in the opening'],
  BV1nwsz6rES4_299:['炙子烤羊肉','Lamb on the hot griddle'],
  BV1DdxT6MEby_202:['紫洋葱垫底','Red onion under the tofu'],
  BV1oceP6oE2w_38:['豆角切寸段','Bean segments, about 3 cm'],
  BV1oceP6oE2w_115:['裹玉米淀粉','Coating with cornstarch'],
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
// Select pictures only by edition. A dish name or a technique can span very different recipes.
const dishPortraits=new Set('_IlxnazefTU LEGbkmB8s8k oQcvTxXNkp0 --LrrJiVBE4 42vG_dVEBQg hBE12wsl2Tc ENkAK0gNN2A 5fDpdYnFh1E Tx6PZtPEKVQ MfGxxMrUwNI u9XrtajClEU -ZGra58CNM0 AnggK-7GLpQ GUmZznK7eZQ ihLr7GbOm4k PGBH-yDsTR8 BWl1c8Hy9ls dnoWUwlPJ_k Gy7eBSU0BkU I5onuDpOgxQ _-IKULcCFM0 Mujzb7sd8Tc 6Rm7cEd5_yw jg3lN1hga8U mKMRaR7tpy4 lJ0MoUG-6oE IfLkHgIAsg4 K4Ny3jSC7EI'.split(' '))
function dishArt(r){
  return r.pic || (dishPortraits.has(r.id)?r.id:null)
}
function photoPanels(sheet,keys){
  const panels=keys.split(' ')
  const rows=panels.length/3
  return panels.map((_,i)=>({sheet,x:i%3*50,y:Math.floor(i/3)*100/(rows-1),rows}))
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
  'steps-veg':['mJzFaN2Zb8o','1:roll 1:drain 2:flourCoat 2:triangle 3:fry 3:drain 4:mix 5:scent 5:sauceCoat'],
  'fishsteps':['GUmZznK7eZQ','1:fishCuts 1:fishDice 2:fishBlanch 3:fishGold 4:fishBraise 5:fishSauce'],
  'steps-yuxiang-v2':['_IlxnazefTU','1:beat 2:mince 2:slices 3:chop - 4:sear 4:chunks 5:scent 5:drizzle'],
  'steps-octopuspork-v2':['LEGbkmB8s8k','1:blanch 2:chunks 2:blanch 3:nutmeg 3:star 4:scent 4:golden 5:pressure 6:reduce'],
  'steps-currybeef-v2':['oQcvTxXNkp0','1:chunks 1:blanch 1:skimFoam 2:pressure 3:boil 3:fry 4:pale 4:thick 5:thick'],
  'steps-claybelly':['--LrrJiVBE4','1:blanch 2:smash 3:spiceBag 4:chunks 4:rendered 5:stirFry 5:boil 6:braise 7:thick'],
  'steps-scallopeggs':['42vG_dVEBQg','1:prune 2:julienne 2:beat 3:blanch - 4:eggSet - 5:drizzle 5:eggSet'],
  'steps-trotterchunks':['hBE12wsl2Tc','1:chunks 1:skimFoam 2:scent 3:stirFry 3:spiceBag 4:pressure 4:pickOut 5:reduce 5:drizzle'],
  'steps-beefcrisps':['ENkAK0gNN2A','1:mixBatter 2:mix 3:slices 3:soak 4:julienne 5:coat 5:refry 6:thick 6:stirFry'],
  'steps-crabcurd':['5fDpdYnFh1E','1:drizzle 1:mash 1:puree 1:strain 2:boil 3:eggSet 3:boil 3:drizzle 3:garnish'],
  'steps-shank':['MfGxxMrUwNI','1:poke 1:soak 2:boil 2:skimFoam 2:pressure 3:pressure 3:slices 4:dip 4:drizzle'],
  'steps-twicepork':['u9XrtajClEU','1:boil 1:slices 2:bias 2:roll 3:scent 3:stirFry 3:strain 3:sauceCoat 4:stirFry'],
  'steps-beijinglamb':['-ZGra58CNM0','1:boil 1:skimFoam 1:chunks 2:star 2:cassia 2:spiceBag 3:spiceBag 3:braise 4:fry'],
  'steps-griddlelamb':['AnggK-7GLpQ','1:mince 1:segments 1:slices 2:marinate 3:drizzle 3:spread 3:scent 3:stirFry 3:garnish'],
  'steps-lanlong':['ihLr7GbOm4k','1:doughMix 2:mix 3:mix 4:season 5:chop 6:mix 7:layer 7:rollUp 7:steam'],
  'steps-poach':['PGBH-yDsTR8','1:star 1:cassia 1:spiceBag 2:season 3:blanch 3:cold 4:spiceBag 4:boil 5:slices'],
  'steps-dipsteam':['PGBH-yDsTR8','5:strain 6:season 7:drizzle 7:cold 7:chunks 8:soak 8:chunks 9:chunks 10:steam'],
  'steps-stonecurd':['BWl1c8Hy9ls','1:steam 2:fry 2:star 2:scent 2:addLiquid 3:boil 3:braise 3:garnish 4:layer'],
  'steps-masterbeef':['dnoWUwlPJ_k','1:star 1:cassia 1:clove 1:tsaoko 1:nutmeg 2:strain 3:skimFoam 3:boil 4:pressDown'],
  'steps-flank':['Gy7eBSU0BkU','1:marinate 2:skimFoam 3:pressure 3:slices 4:scent 5:steam 6:strain 7:skimFat 8:thicken'],
  'steps-matsutake':['I5onuDpOgxQ','1:dice 2:bind 3:chill 3:slices 4:ball 4:braise 5:strain 5:skimFoam 6:steam'],
  'steps-blackpepper':['_-IKULcCFM0','1:slices 1:segments 1:prep 2:marinate 3:heatOil 3:scent - 3:highFlame 3:stirFry'],
  'steps-scallop':['Mujzb7sd8Tc','1:julienne 1:soak 2:puree 3:ovalFood 3:skimFoam 4:scent 4:pickOut 5:boil 5:thicken'],
  'steps-fishbread-v3':['6Rm7cEd5_yw','1:marinate 1:score 2:slices 2:blanch 3:scent 4:drizzle 4:reduce 5:thicken 6:garnish'],
  'steps-blackbeanbeef':['jg3lN1hga8U','1:prep 2:blanch 2:skimFoam 3:braise 4:chop 4:sear 5:scent 6:boil 7:layer'],
  'steps-duckbeans':['mKMRaR7tpy4','1:segments 1:blanch 1:mash 2:cold 2:flourCoat 3:fry 3:refry 4:scent 4:stirFry'],
  'steps-moonpair':['lJ0MoUG-6oE','1:knead 2:knead 3:mix 4:mix 5:rollUp 5:portions 6:fillWrapper 7:poke 8:serve'],
  'steps-tomatorice':['IfLkHgIAsg4','1:pressure 2:dice 3:translucent 3:stirFry 4:addLiquid 5:mix 5:stirFry 5:garnish 5:serve'],
  'steps-cuttlefish':['K4Ny3jSC7EI','1:score 1:blanch 2:chop 2:slices 2:segments 3:mix 4:drain 5:scent 5:stirFry'],
})){
  const photos=photoPanels(sheet,keys)
  keys.split(' ').forEach((key,i)=>{
    if(key!=='-')dishSteps.set(id+':'+key,photos[i])
  })
}
function stepArt(r,i,key){
  return dishSteps.get(r.id+':'+(i+1)+':'+key)
}
