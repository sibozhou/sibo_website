// [Recipe ID, Chinese comparison note, English comparison note, optional Bilibili duration in seconds].
const VERSIONS = [
  {name:["红烧肉","Red-Braised Pork Belly"], aliases:"紅燒肉 hongshaorou hong shao rou braised pork belly", editions:[
    ["LEGbkmB8s8k","先压五花肉，再加八带鱼同压7分钟。","Pressure-cook the pork first, then add octopus for another 7 minutes.",367],
    ["--LrrJiVBE4","加香料包焖约35分钟，再大火收汁。","Braise with a spice sachet for about 35 minutes, then reduce over high heat.",510],
    ["h8RbEHn1UEs","红烧肉撒桂花，另配山楂汁松鼠桂鱼。","Serve osmanthus-topped pork alongside squirrel-cut mandarin fish with hawthorn sauce.",670],
    ["VwdacN0z6l8","五花肉摆在盘中间，碎肉、蜜饯金桔、莴笋球和萝卜球围在四周。","Center the pork belly and surround it with the trimmings, candied kumquats, celtuce and daikon balls.",425],
    ["mQWCk12V2MY","五花肉用高压锅最多压22分钟，再用青蒜和小米辣炒香。","Pressure-cook the pork for no more than 22 minutes, then stir-fry with green garlic and bird’s eye chiles.",541],
    ["oaYjZj2cGr0","葱姜垫底炖肉，鲍鱼另用高压锅压3分钟。","Braise the pork over scallions and ginger. Pressure-cook the abalone separately for 3 minutes.",555],
    ["44oKw1AswBc","肉和山楂、西瓜皮、梨、苹果一起压25分钟。","Pressure-cook the pork with hawthorn, watermelon rind, pear and apple for 25 minutes.",496],
    ["VMWr-GkiamM","用白糖上色，不放酱油，小火慢炖两小时。","Brown the pork with sugar and simmer for 2 hours without soy sauce.",769],
    ["NypR05ltjW8","茶树菇和肉同烧，八爪鱼另用肉汁压3分钟。","Braise pork with tea tree mushrooms. Pressure-cook octopus in the juices for 3 minutes.",654],
    ["SP4ikIjmJM4","砂锅炖一小时，分两次撇油。","Braise in a clay pot for an hour, skimming twice.",629],
    ["MySMkITPZq4","同场示范两种做法，可加盖慢炖，也可用高压锅压20分钟。","Choose between a covered stovetop braise and 20 minutes in a pressure cooker.",906],
    ["8kBl5KVoDYw","樱桃萝卜拍裂后单独过油，最后与肉一起收汁。","Crack the red radishes, fry them separately, then reduce the sauce with the pork and radishes together."],
    ["vs98GFHlXVg","带皮五花肉切厚方块，和葱姜一起烧至软糯。","Braise thick cubes of skin-on pork belly with scallions and ginger until tender."],
    ["BV1Tf4y1q7gW","五花肉先切宽条再切厚块，和大段葱一起翻炒。","Cut pork belly into wide strips, then thick cubes, and toss with large scallion sections."],
    ["BV1th411o7UT","肉块先煸至微黄，再烧到汤汁浓、肉色亮。","Lightly brown the pork cubes, then braise until the sauce forms a glossy glaze."]
  ]},
  {name:["香辣猪蹄","Spicy Pork Trotters"], aliases:"香辣豬蹄 xianglazhuti", editions:[
    ["hBE12wsl2Tc","猪蹄压25分钟，加辣椒油收汁，撒上青蒜。","Pressure-cook the trotters for 25 minutes, reduce with chile oil and top with green garlic.",254],
    ["oTL1AO-XBMY","用红曲米给猪蹄上色，再炒香冰糖和豆瓣酱。","Color the trotters with red yeast rice, then fry rock sugar and chile bean paste until fragrant.",394]
  ]},
  {name:["烧羊肉","Crisp Braised Lamb"], aliases:"燒羊肉 shaoyangrou", editions:[
    ["-ZGra58CNM0","羊肉先用黄酱水煮，再添老汤慢炖，最后炸至微酥。","Simmer the lamb in diluted soybean paste, add master stock and braise, then fry until lightly crisp.",375],
    ["2EA1uP-3_Z4","羊肉焖一小时后短炸，蘸现焙的花椒盐吃。","Braise the lamb for an hour, briefly deep-fry and serve with freshly toasted Sichuan pepper salt.",498]
  ]},
  {name:["炙子烤肉","Beijing Griddle Barbecue"], aliases:"zhizikaorou", editions:[
    ["AnggK-7GLpQ","羊肉薄片用花椒水腌，先烤香葱片再铺肉。","Marinate thin lamb slices in Sichuan pepper water and grill the scallions first.",431],
    ["mci2wKuCDU0","大葱分两次放，一半垫底，另一半等羊肉熟了再加。","Lay half the scallions under the lamb and add the rest once the meat is cooked.",312],
    ["4_MC2BxaG8E","选肥中带瘦的羊肉，保留烤出来的脂香。","Choose a fatty cut of lamb streaked with lean meat for griddle cooking."]
  ]},
  {name:["白切鸡","White-Cut Poached Chicken"], aliases:"白切雞 baiqieji", editions:[
    ["PGBH-yDsTR8","白切鸡配葱姜汁，另示范香菇蒸滑鸡。","Pair poached chicken with ginger-scallion sauce or try the steamed chicken with shiitakes.",448],
    ["tkKORKF-g-g","鸡用沙姜粉和盐冷藏腌两小时，备两种蘸汁。","Chill the chicken with sand ginger and salt for 2 hours and prepare two dipping sauces.",568]
  ]},
  {name:["石锅豆腐","Stone-Pot Tofu"], aliases:"石鍋豆腐 shiguodoufu", editions:[
    ["BWl1c8Hy9ls","豆腐用手掰开，加鸡汤和海米蒸两小时。","Break the tofu by hand and steam with chicken stock and dried shrimp for 2 hours.",290],
    ["AslY-5omfPU","大片豆腐用芝麻酱、花生酱和黄豆酱炖5分钟。","Simmer broad tofu slices with sesame paste, peanut butter and soybean paste for 5 minutes.",486]
  ]},
  {name:["臭鳜鱼","Fermented Mandarin Fish"], aliases:"臭鱖魚 chouguiyu", editions:[
    ["aLyOvLuyH-E","鱼煎至两面焦黄，再和五花肉、香菇丁、笋丁同烧。","Brown the fish on both sides, then braise with pork belly, diced shiitakes and bamboo shoots.",488],
    ["dV-maUnMQwU","用臭豆腐腌鱼，烧制时加紫苏和泡椒。","Marinate the fish with stinky tofu, then braise with perilla and pickled chiles.",877]
  ]},
  {name:["扬州炒饭","Yangzhou Fried Rice"], aliases:"揚州炒飯 yangzhouchaofan", editions:[
    ["6pWP6cy8BZI","先用蛋黄拌匀米饭，出锅前沿锅边淋少许鸡汤。","Coat the rice with egg yolks first. Drizzle chicken stock around the wok near the end.",483],
    ["BV1si4y1V7H1","先炒蛋，再放熟配料和米饭，出锅撒炸干贝丝。","Scramble the egg, add the cooked mix-ins and rice, then finish with fried scallop strands."]
  ]},
  {name:["沙琪玛","Sachima"], aliases:"沙琪瑪 shaqima", editions:[
    ["2AekUU8CL8w","橙汁和麦芽糖熬成糖浆，再拌入金桔粒。","Simmer orange juice and maltose into a syrup, then stir in diced kumquat.",701],
    ["7ScEUrKunjY","用全蛋和面，不加水，糖浆里加蜂蜜熬到能拉丝。","Mix the dough with whole eggs and no water. Cook the honey syrup until it forms threads.",384]
  ]},
  {name:["刀削面","Knife-Shaved Noodles"], aliases:"刀削麵 daoxiaomian", editions:[
    ["DmAmTIHuOxE","面削成柳叶形，煮好后浇上山西过油肉。","Shave willow-leaf noodles and top them with Shanxi-style stir-fried pork.",830],
    ["dLCOs8NDROo","猪肉末加五香粉和辣椒粉，小火炖25分钟做臊子。","For the topping, simmer minced pork with five-spice powder and ground chile for 25 minutes.",601]
  ]},
  {name:["酱爆鸡丁","Diced Chicken in Bean Sauce"], aliases:"醬爆雞丁 jiangbaojiding", editions:[
    ["j2d0ZWCTGoI","用水炒糖色，配黄豆酱和黄酒炒鸡胸肉丁。","Make caramel with water, then toss diced chicken breast with the caramel, soybean paste and rice wine.",350],
    ["W0oYFBG-FNs","黄酱炒香后加鲜姜汁和黄酒，再下鸡丁和桃仁。","Fry the soybean paste, add fresh ginger juice and rice wine, then toss in the chicken and walnuts.",309],
    ["kYgkRNVqnxs","鸡腿去骨切丁后上浆，桃仁用油慢炸。","Debone and dice chicken thighs, coat them for velveting and slowly fry the walnuts."]
  ]},
  {name:["羊肉饺子","Lamb Dumplings"], aliases:"羊肉餃子 yangroujiaozi", editions:[
    ["3eeIz7PoRRw","羊腰窝肉剁馅，拌入八角炸香的葱油。","Mince lamb flank and mix in scallion oil infused with star anise.",341],
    ["dugcZPi6VGE","羊后腿肉拌手切白菜，白菜不提前杀水。","Mix minced leg of lamb with finely sliced napa cabbage, leaving its juices intact.",472]
  ]},
  {name:["糖醋排骨","Sweet and Sour Pork Ribs"], aliases:"tangcupaigu sweet and sour ribs sweet & sour ribs sweet & sour pork ribs", editions:[
    ["1xNAUaDDCGU","排骨先炖半小时，再挂糊炸两遍，最后裹糖醋汁。","Braise the ribs for 30 minutes, then batter, fry twice and glaze.",584],
    ["b9LmxWNNltc","用话梅粉腌一小时，包锡纸空气炸，再刷蜂蜜烤。","Marinate with preserved plum powder for an hour. Air-fry in foil, then brush with honey and crisp.",412],
    ["kKGoeBkxcoc","排骨和冰糖炒至金黄，再加话梅炖50分钟。","Brown the ribs with rock sugar, then simmer with preserved plums for 50 minutes."],
    ["qXH_6_KrrAs","排骨先炸再炖，炖10分钟后补一次醋。","Fry the ribs before braising and add a second splash of vinegar after 10 minutes.",455],
    ["mysEwCOC5X4","排骨裹上糖色再炒香蒜瓣，黄冰糖和米醋按三比二配。","Toss caramel-coated ribs with garlic. Use three parts yellow rock sugar to two parts rice vinegar."]
  ]},
  {name:["孜然羊肉","Cumin Lamb"], aliases:"ziranyangrou", editions:[
    ["Gs-3EIYsG0w","羊腿肉切片，孜然现炒现碾，分次撒入。","Slice the lamb leg and add freshly toasted, crushed cumin in stages.",564],
    ["SYf3Wx9GW8w","羊肉丁拌芝麻，炸两遍后再和孜然、辣椒同炒。","Coat diced lamb with sesame, fry twice, then stir-fry with cumin and chiles.",408],
    ["BdAlZDLRk5o","羊肉粒用鲜姜汁腌，出锅前拌入香菜梗。","Marinate lamb cubes in fresh ginger juice and toss with cilantro stems at the end.",470]
  ]},
  {name:["宫保虾球","Kung Pao Prawns"], aliases:"宮保蝦球 gongbaoxiaqiu kung pao shrimp", editions:[
    ["X_dRuCDdpjY","虾球炸两遍，碗芡分两次下锅。","Fry the shrimp twice and add the premixed sauce in two stages.",616],
    ["o2qJWK_sj3s","宫保汁按克称量，米醋和饺子醋各用17克。","Weigh the sauce ingredients, using 17 g each of rice vinegar and dumpling vinegar."]
  ]},
  {name:["疙瘩汤","Dough Drop Soup"], aliases:"疙瘩湯 gedatang", editions:[
    ["hIOHFSY0Ycw","面粉里滴水搅出疙瘩，盛碗后浇热花椒油。","Drip water into flour to form dumplings and finish the soup with hot Sichuan pepper oil.",413],
    ["DkC42AlLKn0","番茄汤里煮小面疙瘩，加菠菜和鸡蛋，碗底铺葱花香菜。","Cook small dumplings in tomato broth with spinach and egg. Ladle over scallions and cilantro."]
  ]},
  {name:["盐焗鲍鱼","Salt-Baked Abalone"], aliases:"鹽焗鮑魚 yanjubaoyu", editions:[
    ["_Hc6D3Qsp8U","鲍鱼放回壳里，码在砂锅的粗盐上焗制。","Return the abalone to their shells and cook on a bed of coarse salt in a clay pot.",253],
    ["AoTH20041HA","鲍鱼先压后烤，配蒜香松仁烤面包。","Pressure-cook the abalone, finish in the oven and serve with garlic and pine nut toast.",708]
  ]},
  {name:["香酥鸡","Crispy Spiced Chicken"], aliases:"香酥雞 xiangsuji crispy chicken", editions:[
    ["SBL3YQRC1HA","整鸡蒸熟去骨，抹上马蹄冬笋鸡肉馅。","Steam and debone the chicken, then spread with a chicken, water chestnut and bamboo shoot filling.",444],
    ["yonhqq8HtXc","童子鸡先炸，再蒸半小时，最后复炸。","Fry a young chicken, steam for 30 minutes, then fry again.",399],
    ["aBaKcpYXgm0","鸡腿加香料炖约半小时，裹玉米粉后炸两遍。","Braise chicken legs with spices for about 30 minutes, coat with corn flour and fry twice.",484]
  ]},
  {name:["猪肉炖粉条","Pork and Glass Noodle Stew"], aliases:"豬肉燉粉條 zhuroudunfentiao", editions:[
    ["Io7kWKR4SVA","五花肉加山楂炖20分钟，再下粉条煮10分钟。","Simmer pork belly with hawthorn for 20 minutes. Add glass noodles for the final 10 minutes.",609],
    ["o6tGK7iqyDY","五花肉加柠檬压15分钟，再配泡发的干豆角。","Pressure-cook pork belly with lemon for 15 minutes and pair with rehydrated dried green beans.",340]
  ]},
  {name:["清炖牛肉","Clear-Broth Beef Stew"], aliases:"清燉牛肉 qingdunniurou", editions:[
    ["1gCsr_CwYmU","牛肋肉先炖20分钟，再加山药和胡萝卜炖15分钟。","Cook the beef rib meat for 20 minutes, then add Chinese yam and carrots for 15 minutes more.",426],
    ["mcgxfeVME2c","用蛋清澄清汤汁，最后加冬瓜再压5分钟。","Clarify the broth with egg white and add winter melon for the final 5 minutes under pressure.",611]
  ]},
  {name:["葱烧海参","Scallion-Braised Sea Cucumber"], aliases:"蔥燒海參 congshaohaishen", editions:[
    ["nntdfAg1if8","葱段炸至枣红再蒸，海参切片慢煨10分钟。","Fry the scallions until deep amber, then steam them. Simmer sliced sea cucumber for 10 minutes.",782],
    ["-Toa6bh87x0","煸香葱条后倒入白汤，小火焖海参约20分钟。","Fry scallion strips, add milky stock and gently braise the sea cucumber for about 20 minutes.",979],
    ["Ope_ow82QKU","炸葱泡水滤出葱汤，用来慢煨海参。","Steep fried scallions in water, strain and simmer the sea cucumber in the infusion.",418],
    ["fV9QuJOh0gw","葱段先炸后蒸，糖用得多，成菜却不应显甜。","Fry the scallions before steaming. Even with generous sugar, the finished dish should taste savory."]
  ]},
  {name:["土豆炖牛肉","Beef and Potato Stew"], aliases:"土豆燉牛肉 tudoudunniurou", editions:[
    ["k2AlIU2Vavk","牛肉加沙葱和牛骨同炖，最后放咖喱块收汁。","Braise the beef with wild desert onions and beef bones, then thicken with curry roux.",562],
    ["5Oki_9G8obs","土豆先煸黄，再另用牛肉汤烧入味。","Brown the potatoes and simmer them separately in the beef broth.",355]
  ]},
  {name:["五仁月饼","Five-Nut Mooncakes"], aliases:"五仁月餅 wurenyuebing", editions:[
    ["aT-5iomrlK8","五仁馅加玫瑰和冰肉，可做80克或500克两种大小。","Add rose petals and candied pork fat to the nut filling. Make 80 g or 500 g mooncakes.",471],
    ["04C3ll-BaEw","用白豆沙拌五仁馅，每个饼皮和馅各50克。","Bind the nuts with white bean paste. Use 50 g each of dough and filling."]
  ]},
  {name:["西湖醋鱼","West Lake Fish in Vinegar Sauce"], aliases:"西湖醋魚 xihucuyu", editions:[
    ["2PxJjbdWecQ","取煮鱼的汤调镇江香醋汁，用藕粉勾芡。","Make the sauce with fish broth and Zhenjiang vinegar, then thicken with lotus root starch.",1278],
    ["j7ZW8Qfm8uk","草鱼用葱姜水小火煮，醋汁用玉米淀粉勾芡。","Poach grass carp with scallions and ginger. Thicken the vinegar sauce with cornstarch.",453]
  ]},
  {name:["熘肝尖","Stir-Fried Pork Liver"], aliases:"liuganjian", editions:[
    ["_BhvZmu_WAw","猪肝配玉兰片和木耳，临出锅加香菜梗。","Stir-fry pork liver with bamboo shoots and wood ear mushrooms, then add cilantro stems.",855],
    ["1TxRp4Jnhi0","借热油余温烫熟莴笋片，留少许碗汁按需补加。","Use the residual heat of the oil to cook the celtuce slices. Reserve a little sauce to add as needed.",397],
    ["Jf83DkzFjik","猪肝切薄柳叶片，出锅前加葱油和醋。","Cut the liver into thin willow-leaf slices and finish with scallion oil and vinegar."]
  ]},
  {name:["九转大肠","Nine-Turn Braised Pork Intestines"], aliases:"九轉大腸 jiuzhuandachang", editions:[
    ["mi0a-o9W2QU","大肠里填山药，切段固定后炸至上色。","Stuff the intestines with Chinese yam, cut into sections, secure and fry until browned.",537],
    ["VqpRL_s-HEU","肥肠翻套成双层，切成厚圈，收汁后撒肉桂粉。","Double the intestines back on themselves, cut into thick rings and finish with ground cinnamon.",624]
  ]},
  {name:["麻酱凉面","Cold Sesame Noodles"], aliases:"麻醬涼麵 majiangliangmian cold sesame noodles", editions:[
    ["D2RX1-Xd2Mg","面条先蒸9分钟再煮，拌葱油放凉，撒芝麻盐。","Steam the noodles for 9 minutes before boiling. Cool with scallion oil and top with sesame salt.",676],
    ["euYcPE71vzk","用花椒炸香酱油，再和澥开的二八酱调成面汁。","Flavor the soy sauce with sizzling Sichuan pepper and blend with thinned sesame and peanut paste.",402]
  ]},
  {name:["啫啫鸡煲","Sizzling Chicken Clay Pot"], aliases:"啫啫雞煲 zhezhejibao", editions:[
    ["dYk5QUHtr0E","去骨鸡腿肉在砂锅里煸至七八成熟，再下鲜鲍鱼。","Sear boneless chicken thighs in a clay pot and add fresh abalone when the chicken is mostly cooked.",502],
    ["Z8Rb3j2QJuA","每10份鸡肉，广东做法配1份酱，北方做法配1.2份。","For 10 parts chicken, use 1 part sauce in the Cantonese version or 1.2 in the northern version.",430],
    ["j750lbydUtA","等量鲜沙姜末和洋葱末泼热油，再用沙茶酱调味。","Pour hot oil over equal parts minced sand ginger and onion, then season with shacha sauce."]
  ]},
  {name:["烤鸡翅","Roasted Chicken Wings"], aliases:"烤雞翅 kaojichi", editions:[
    ["48qp32flKlU","鸡翅加红糖冷藏腌一小时，蘸蛋黄裹粉后空气炸。","Chill wings in a brown sugar marinade for an hour, coat in yolk, flour and starch, then air-fry.",318],
    ["WeZDxAtxixA","整翅用现焙孜然和洋葱腌3小时，烤时不刷油。","Marinate whole wings with toasted cumin and onion for 3 hours, then roast without brushing on oil."]
  ]},
  {name:["油焖大虾","Oil-Braised Prawns"], aliases:"油燜大蝦 youmendaxia oil braised shrimp", editions:[
    ["5e30mwnE2Eo","大虾先收汁装盘，余汁再收浓一遍浇回虾身。","Reduce the sauce with the prawns, then plate them and reduce it further before pouring it over.",1040],
    ["xVDZ7G6oTbg","葱姜丝腌虾，小火煎出虾油后再焖。","Marinate the prawns with scallion and ginger, then gently pan-fry to release their oil before braising.",492],
    ["__MTbkI8vNw","大明虾用黄酒和白胡椒小火焖，收汁前再加糖。","Braise the prawns gently with rice wine and white pepper, adding sugar just before reducing the sauce.",1037],
    ["cWOaGoVBIWA","现炸葱椒油，花椒、姜、葱按一比二比六配。","Make aromatic oil with one part Sichuan pepper, two parts ginger and six parts scallion.",474],
    ["OCvXHVAzuv4","整虾留头带壳煎红，焖熟后收汁裹匀。","Pan-fry head-on prawns in their shells, then braise and reduce the sauce to a glaze."]
  ]},
  {name:["干炒牛河","Beef Chow Fun"], aliases:"幹炒牛河 ganchaoniuhe", editions:[
    ["RToKejePRJ8","空气炸锅分三段烤，每段4分钟，最后一段加配菜。","Air-fry in three 4-minute stages, adding the vegetables for the last stage.",247],
    ["108YqrjQ17I","家用灶这次炒了近10分钟才出锅气，时间随火力而变。","On this home stove, the noodles took nearly 10 minutes to develop wok hei. Timing varies with heat."]
  ]},
  {name:["葱爆羊肉","Scallion Lamb Stir-Fry"], aliases:"蔥爆羊肉 congbaoyangrou lamb stir-fried with scallions", editions:[
    ["gjUJuDtxcA4","羊后腿肉切柳叶片，六两肉配二两半葱。","Cut lamb into willow-leaf slices and pair 300 g of meat with 125 g of scallions.",884],
    ["r7Pb6sxQ0jg","八两羊肉配二两半葱，锅边醋分两次烹入。","Use 125 g of scallions for 400 g of lamb. Splash vinegar around the wok twice.",283],
    ["M22HTBln9_0","先下蒜末炒香，临出锅再加蒜片和香油。","Stir-fry with minced garlic and finish with sliced garlic and sesame oil.",681],
    ["DmafXVqOTnw","粗长葱白斜切成长椭圆厚片，和羊肉一起爆炒。","Cut thick scallion whites on a slant into long ovals and stir-fry with the lamb."]
  ]},
  {name:["蒜香排骨","Garlic Pork Ribs"], aliases:"suanxiangpaigu", editions:[
    ["RUb7aCG3udc","排骨加蒜末和蒜粉腌两小时，空气炸时翻一次面。","Marinate ribs with minced garlic and garlic powder for 2 hours, then air-fry, turning once.",287],
    ["9CUgLtwZ1g4","排骨用蔬菜汁腌，炸两遍后拌入金黄的炸蒜蓉。","Marinate in vegetable juice, fry the ribs twice and toss with golden fried garlic.",433]
  ]},
  {name:["干炸里脊","Crispy Dry-Fried Pork Loin"], aliases:"幹炸裏脊 ganzhaliji", editions:[
    ["zg1vuihEfDk","里脊切厚片，裹蛋黄玉米淀粉糊，炸好蘸花椒盐。","Coat thick pork slices in egg yolk and cornstarch, fry and serve with Sichuan pepper salt.",395],
    ["O4E-oXgFG2M","里脊切菱形块，裹红薯淀粉，复炸上色。","Cut the pork into diamonds, coat with sweet potato starch and fry twice for color.",517]
  ]},
  {name:["软炸里脊","Tender Battered Pork Loin"], aliases:"軟炸裏脊 ruanzhaliji", editions:[
    ["GqhXxzdwzTU","里脊薄片打十字花刀，炸好蘸蒜香甜面酱。","Crosshatch thin pork slices, fry and dip in sweet bean sauce mixed with garlic.",429],
    ["8Rx1Q7Qa4_w","五个蛋清打成糊，拌入玉米淀粉，炸好蘸花椒盐。","Whip five egg whites, then mix in cornstarch for the batter. Serve with Sichuan pepper salt.",409]
  ]},
  {name:["熏鱼","Smoked-Style Fish"], aliases:"燻魚 xunyu", editions:[
    ["djKuRnVBfqA","草鱼片炸两遍，回锅裹糖醋汁，撒上姜末。","Fry grass carp slices twice, then toss with sweet and sour sauce and minced ginger.",465],
    ["QNWtQ_BB2CE","鱼条复炸后稍晾，浸入放凉的五香汁30秒。","Fry the fish strips twice, cool briefly, then soak in cold five-spice sauce for 30 seconds.",617],
    ["OHAE8fGxonQ","鱼先蒸熟，再用熟米饭、白糖和甘蔗熏香。","Steam the fish, then smoke it over cooked rice, sugar and sugarcane."]
  ]},
  {name:["粉蒸肉","Steamed Meat with Ground Rice"], aliases:"fenzhengrou 米粉肉", editions:[
    ["EAPxGXQ6Hgc","五花肉蒸一个半小时，想吃脆皮还可包春卷皮再炸。","Steam pork belly for 90 minutes. For a crisp shell, wrap in spring roll wrappers and fry.",687],
    ["QgBR_5jbtvc","大米和糯米炒香碾成粗粉，裹肉蒸两个半小时。","Toast rice and sticky rice, grind coarsely and coat the pork before steaming for 2½ hours.",507],
    ["3O6cx9IKKzk","牛肉用郫县豆瓣酱腌，拌碎糙米，围上白薯同蒸。","Marinate beef in Pixian chile bean paste, coat with crushed brown rice and steam with sweet potatoes."]
  ]},
  {name:["珊瑚白菜","Coral-Cut Napa Cabbage"], aliases:"shanhubaicai", editions:[
    ["Du4-GauB1QQ","白菜上铺香菇丝，浇热花椒油，冷藏腌至少6小时。","Top the cabbage with shredded shiitakes and hot Sichuan pepper oil. Refrigerate for at least 6 hours.",617],
    ["wnOCSeWBBGo","白菜帮切条，留一端相连，浇白醋调的凉汁冷藏一夜。","Leave the cabbage strips joined at one end. Marinate overnight in chilled white vinegar dressing."]
  ]},
  {name:["辣子鸡","Chili Chicken"], aliases:"辣子雞 laziji chongqing chicken sichuan chicken la zi ji", editions:[
    ["nJVsYKO9WBM","鸡丁配脆荸荠，用泡椒和豆瓣酱炒出香味。","Pair diced chicken with crunchy water chestnuts, pickled chiles and chile bean paste.",547],
    ["8ZyKS0jioPY","笋鸡切块炸两遍，干辣椒用白酒和香油拌过再炒。","Fry young chicken pieces twice. Moisten dried chiles with baijiu and sesame oil before stir-frying.",486],
    ["HzqrmwiYsFI","鸡块用少许酱油上色，和干辣椒段炒至金黄酥脆。","Tint the chicken with a little soy sauce, then stir-fry with dried chiles until golden and crisp."]
  ]},
  {name:["全家福","Happy Family"], aliases:"quanjiafu 什锦砂锅", editions:[
    ["CAfk3T43MoA","鲍鱼、鱼肚和鸽蛋分别烧入味，再码入砂锅蒸5分钟。","Season abalone, fish maw and pigeon eggs separately in broth, then steam together in a clay pot for 5 minutes.",793],
    ["vU7hmK1eQQg","白肉、猪肚和鸡肉切片码入砂锅，顶上摆眉毛丸子和蛋饺。","Layer pork, pork stomach and chicken in a clay pot. Top with curved meatballs and egg dumplings.",346],
    ["wb-JDN3I62r4","这版讲究白肉、猪肚、白鸡和蔬菜的刀工与摆放。","This version focuses on cutting and arranging pork, pork stomach, poached chicken and vegetables."]
  ]},
  {name:["乌鱼蛋汤","Cuttlefish Roe Soup"], aliases:"烏魚蛋湯 wuyudantang", editions:[
    ["8jxlot6aE0k","清鸡汤用酸黄瓜汁调酸，烧热后冲入盛乌鱼蛋的碗里。","Season clear chicken broth with pickle brine and pour it hot over the cuttlefish roe.",347],
    ["GpQvYkGVgcU","用鸡蓉吊清汤，绿豆淀粉勾芡后加米醋。","Make clear broth with minced chicken, thicken with mung bean starch and finish with rice vinegar.",482]
  ]},
  {name:["豆瓣鱼","Fish in Chili Bean Sauce"], aliases:"豆瓣魚 doubanyu douban fish", editions:[
    ["DZTxP7i9UGM","鱼汤里加豆豉，勾芡后再放葱和青蒜。","Add fermented black beans to the braising broth and stir in scallions and green garlic after thickening.",590],
    ["hgN4RnKhH1E","鲜鱼煎炸定型后烧约20分钟，另配一道宝石虾球。","Fry the fish to set its shape, then braise for about 20 minutes. This episode also covers jeweled shrimp balls.",889],
    ["jRSjhCewH3Y","鳜鱼半煎半炸定型，再用剁细的郫县豆瓣酱烧。","Shallow-fry mandarin fish to set its shape, then braise with finely chopped Pixian chile bean paste.",562]
  ]},
  {name:["担担面","Dan Dan Noodles"], aliases:"擔擔麵 dandanmian", editions:[
    ["XcSBFG_hBCE","四川黄金芽菜、葱花和红油放碗底，面条从下往上挑拌。","Put Sichuan golden ya cai, scallion and chile oil in each bowl, then lift and toss the noodles from the bottom.",336],
    ["p14_3HovbyI","宜宾芽菜略洗不炒，先用滚热的面汤冲开碗料。","Rinse the Yibin mustard greens and add straight to the bowl. Ladle in boiling noodle water.",269]
  ]},
  {name:["糖油饼","Sweet Sugar-Crusted Fried Flatbread"], aliases:"糖油餅 tangyoubing", editions:[
    ["bYP6xQyLJXo","裁下面团边角揉入糖，炸时糖面朝下。","Knead sugar into the dough trimmings to make the topping. Fry sugar-side down first.",553],
    ["YtS5RVcq_r4","鸡蛋和温水和面，醒20分钟后揉入糖和干面粉。","Mix the dough with eggs and warm water. Rest for 20 minutes before kneading in sugar and extra flour.",563],
    ["nH1czWvmY9o","啤酒和面，红糖麻酱做糖面，冷藏发酵一天。","Make the dough with beer and chill the brown sugar and sesame paste topping for a day.",794]
  ]},
  {name:["三杯鸡","Three-Cup Chicken"], aliases:"三杯雞 sanbeiji", editions:[
    ["gIQ8MKvw2Xg","鸡肉用茅台、红酒和米酒炖，收汁时再补红酒。","Braise the chicken with Moutai, red wine and rice wine. Add more red wine as the sauce reduces.",534],
    ["xTlNLLaaKh4","香油、米酒、生抽按三比二比一调配，最后加九层塔。","Use three parts sesame oil, two parts rice wine and one part light soy sauce. Finish with basil."]
  ]},
  {name:["侉炖鱼","Rustic Fish Stew"], aliases:"侉燉魚 kuadunyu", editions:[
    ["A4_Il3EG0H4","鲶鱼切斜片，挂糊炸黄，再放入鱼骨汤里煮。","Slice catfish on the diagonal, coat in batter, fry until golden and finish in fish bone broth.",654],
    ["wuvBSN5aXlA","一鱼两吃，一半煮熟凉拌，另一半挂糊炸后用鱼汤炖8分钟。","Cook and chill half the carp for a salad. Batter and fry the rest, then braise in fish broth for 8 minutes.",805],
    ["OhA1SWdtuoA","豆瓣酱煮汤焖鱼，捞出鱼后把汤自然收浓。","Braise the fish in chile bean broth, then lift it out and reduce the broth without starch.",337]
  ]},
  {name:["拆烩鱼头","Boneless Fish Head Stew"], aliases:"拆燴魚頭 chaihuiyutou", editions:[
    ["fDHyq0eD3PI","鱼头用水煮约40分钟，放凉水里拆骨，嫩豆腐垫底。","Simmer the fish head for about 40 minutes, debone in cool water and serve over soft tofu.",722],
    ["tl_S0c3Fw7Q","鱼头蒸好后冰镇拆骨，配火腿、笋片和香菇。","Steam the fish head and chill in ice water before deboning. Serve with ham, bamboo shoots and shiitakes.",518]
  ]},
  {name:["盐煎肉","Sichuan Salt-Fried Pork"], aliases:"鹽煎肉 yanjianrou", editions:[
    ["f9FrFfvQ9T4","二刀肉切薄片，先放豆豉和豆瓣酱，再加少许甜面酱。","Stir-fry thin pork rump slices with fermented black beans and chile bean paste, then add a little sweet bean sauce.",429],
    ["BV1h54y1D7Bp","肉片煸到肥肉透亮、锅底出油，再下剁细的豆瓣酱。","Fry the pork until the fat turns translucent and starts to render, then add finely chopped chile bean paste."]
  ]},
  {name:["水煮牛肉","Sichuan Boiled Beef in Chile Broth"], aliases:"shuizhuniurou", editions:[
    ["Pxq4hBIyyL4","牛肉片用全蛋上浆，最后把猪油、香油和植物油混合烧热，浇在肉上。","Coat the beef with whole egg and starch. Finish with a hot blend of lard, sesame oil and vegetable oil.",627],
    ["ijJF4M0Es88","用骨汤煮牛肉片，撒上煸香的二荆条和花椒碎。","Cook the beef slices in bone broth and top with toasted erjingtiao chiles and crushed Sichuan pepper.",534]
  ]},
  {name:["四喜丸子","Four Joys Meatballs"], aliases:"sixiwanzi", editions:[
    ["OnLc51bBZFE","猪肉馅里拌入虾丁和海参丁，丸子先炸后蒸。","Mix diced shrimp and sea cucumber into the pork. Fry the meatballs before steaming.",513],
    ["be5Ln2tfYMU","一盘四种丸子，分别用咸蛋黄肉馅、杂粮、蔬菜和海鲜做成。","Serve four kinds of balls together, made with salted yolk and meat, mixed grains, vegetables and seafood."],
    ["BV1fF411N7na","三分肥七分瘦的肉馅拌马蹄丁，丸子炸上色再烧。","Add diced water chestnuts to a mix of 30% fat and 70% lean meat. Fry the meatballs until browned, then braise."]
  ]},
  {name:["腊八蒜","Laba Pickled Garlic"], aliases:"臘八蒜 labasuan", editions:[
    ["duuIiF0YyGA","腊八用米醋泡整瓣蒜，除夕开封。","Soak whole garlic cloves in rice vinegar on Laba and open the jar on Lunar New Year’s Eve.",241],
    ["e2592QD24pg","同一集教做腊八蒜和酸辣汤，汤里的醋分放在锅里和碗底。","This episode pairs Laba garlic with hot and sour soup, dividing the vinegar between pot and bowl.",221],
    ["BV1Jy4y1p7KL","蒜瓣剥皮后保持完整，倒入深色醋没过蒜瓣再封罐。","Keep the peeled cloves whole and cover them with dark vinegar before sealing the jar."]
  ]},
  {name:["养生羊排","Lamb Ribs in Broth"], aliases:"養生羊排 yangshengyangpai", editions:[
    ["-OLL3Ks9OUg","羊排加无花果和陈皮煲汤，最后放乌梅。","Simmer the ribs with figs and dried mandarin peel, adding smoked sour plums near the end.",667],
    ["Vdl6BY-Eh20","栗子和山药配红枣、当归，出锅再摆上虫草花。","Pair chestnuts and Chinese yam with red dates and angelica root, then top with cordyceps flowers.",470]
  ]},
  {name:["麻婆豆腐","Mapo Tofu"], aliases:"mapodoufu mapo doufu 麻婆豆腐", editions:[
    ["19CjUyxZVgM","韧豆腐加少许老抽煮一分钟，牛肉末用红油煸香。","Simmer firm tofu with dark soy sauce for a minute and fry minced beef in chili oil.",291],
    ["l-aTFrsIVOA","牛肉切丁，出锅撒上现磨花椒粉和斜切的青蒜。","Dice the beef and finish with freshly ground Sichuan pepper and sliced green garlic.",570],
    ["kpA7rFpNE7Q","嫩豆腐多留些汤汁，水淀粉分两三次加。","Leave plenty of sauce around the soft tofu, adding the starch slurry in two or three stages.",393],
    ["8d2F9vBASxo","现炸油条切段垫底，吸足豆腐的麻辣芡汁。","Set the tofu over freshly fried pieces of youtiao to soak up the spicy sauce."]
  ]},
  {name:["阳春面","Yangchun Noodles"], aliases:"陽春麵 yangchunmian", editions:[
    ["aRvk20MHF9Y","虾籽先炒香再熬汤，碗底撒青蒜花。","Fry the shrimp roe before making the broth and ladle it over chopped green garlic.",386],
    ["yD4paDTCpjU","虾籽浸泡后煮开，直接下面，出锅撒小香葱。","Soak the shrimp roe and bring it to a boil. Cook the noodles in the broth and finish with scallions.",251]
  ]},
  {name:["京酱肉丝","Beijing Shredded Pork in Sweet Bean Sauce"], aliases:"京醬肉絲 jingjiangrousi", editions:[
    ["MfMOvOGmbjE","黄酱和甜面酱等量下锅，小火炒香再裹肉丝。","Fry equal parts yellow soybean paste and sweet bean sauce over low heat before tossing with the pork.",761],
    ["u5Ddvkq8qxM","里脊切成筷子头粗的丝，炒好铺在细葱丝上。","Cut the tenderloin into strips as thick as chopstick tips and serve over shredded scallions."]
  ]},
  {name:["三不沾","San Bu Zhan"], aliases:"sanbuzhan", editions:[
    ["oi2w5d5pKd4","十个蛋黄配绿豆粉，入锅后用炒勺搅约四百下。","Combine ten yolks with mung bean starch and stir about 400 times in the wok.",419],
    ["C6E0p0cF5NI","五个蛋黄加六十克糖，炒约十分钟至成团不粘勺。","Cook five yolks with 60 g of sugar for about ten minutes until the mixture comes away from the spoon."]
  ]},
  {name:["罐焖牛肉","Pot-Braised Beef"], aliases:"罐燜牛肉 guanmenniurou", editions:[
    ["Pygw9oz0uXI","牛肉用红酒和白兰地腌过，最后盖酥皮烘烤。","Marinate the beef in red wine and brandy, then bake the stew under puff pastry.",616],
    ["1WzIicKBCxs","牛五花和红枣入砂锅焖，最后添黄油炒香的洋葱。","Braise beef belly with red dates in a clay pot and finish with butter-sautéed onions.",730]
  ]},
  {name:["椒麻鸡","Sichuan Pepper Chicken"], aliases:"椒麻雞 jiaomaji", editions:[
    ["D642hlF-Fpc","大红袍花椒泡过后和葱一起剁成蓉，用凉鸡汤调开。","Mince soaked Dahongpao peppercorns with scallions and loosen with cooled chicken broth.",731],
    ["nqHMWAbLldU","自炼香料红油，调汁时再加藤椒油和现焙花椒粉。","Blend homemade spiced chili oil with green peppercorn oil and freshly toasted Sichuan pepper.",426]
  ]},
  {name:["鱼香肉丝","Yuxiang Shredded Pork"], aliases:"魚香肉絲 yuxiangrousi fish fragrant shredded pork yu xiang rou si", editions:[
    ["Yuq5-OwyXJ8","豆瓣酱三份配泡椒酱一份，碗汁分三次下。","Mix three parts chili bean paste with one part pickled chili paste, then add the sauce in three stages.",798],
    ["xSrx6KRGTtc","鱼香汁用糖和米醋各二十五克，配冬笋丝和木耳丝。","Use 25 g each of sugar and rice vinegar in the sauce, with shredded bamboo shoots and wood ear mushrooms.",485]
  ]},
  {name:["松鼠桂鱼","Squirrel-Shaped Mandarin Fish"], aliases:"松鼠桂魚 songshuguiyu 松鼠鳜鱼 松鼠鱖魚 squirrel fish", editions:[
    ["h8RbEHn1UEs","红烧肉撒桂花，另配山楂汁松鼠桂鱼。","Serve osmanthus-topped pork alongside squirrel-cut mandarin fish with hawthorn sauce.",670],
    ["Ev4LcA-xXjs","鱼肉斜剞交叉花刀，裹干粉后炸两遍。","Score the fish diagonally in both directions, dust it with dry starch and fry twice.",827],
    ["Qm5aDAN2Cmo","买不到鳜鱼时可换虹鳟，花刀纹路也清楚。","Rainbow trout can stand in for mandarin fish and still show the scored pattern clearly."],
    ["Ap6fAd6PFEo","摆盘时让鱼头仰起、鱼尾上翘，突出整鱼造型。","Arrange the whole fish with its head raised and its tail curving upward."]
  ]},
  {name:["木须肉","Moo Shu Pork"], aliases:"木須肉 muxurou 木樨肉 木须肉 mu shu pork", editions:[
    ["BV13V2Tz6E6Z","瘦肉和肥膘分别片薄，叠齐后用刀剁成细条。","Stack thin slices of lean pork and pork fat, then chop them into fine strips."],
    ["1kKqdA6CkU0","去皮五花肉切丝，和油菜、木耳、炒蛋一起翻炒。","Stir-fry strips of skinless pork belly with bok choy, wood ear mushrooms and scrambled egg.",483],
    ["Tr8_fnZgeAU","肥瘦相间的猪肉切丝，鸡蛋先炒成松散的小块再回锅。","Slice marbled pork into strips and cook the eggs in loose curds before folding them back in."]
  ]},
  {name:["宫保鸡丁","Kung Pao Chicken"], aliases:"宮保雞丁 gongbaojiding gong bao ji ding 宫爆鸡丁 kung po chicken kungpao chicken 宮保雞丁", editions:[
    ["c6WRS8xSA-4","鸡丁用红薯淀粉上浆，碗芡分三次加。","Coat the chicken in sweet potato starch and add the thickened sauce mixture in three stages.",978],
    ["OzOG0MFRo4E","去皮鸡腿肉配二荆条，葱姜蒜分两次下锅。","Pair skinless chicken thigh with Erjingtiao chilies and add the aromatics in two stages."],
    ["yqwE6zO-hUA","鸡丁抓入葱姜水，不放辣椒面，最后拌入花椒油。","Massage scallion and ginger water into the chicken, skip the chili powder and finish with Sichuan pepper oil."],
    ["BV14b421E7dx","鸡丁先过油滑散，成菜配干辣椒和花生。","Briefly fry the diced chicken in oil to separate the pieces, then serve with dried chilies and peanuts."]
  ]},
  {name:["罗汉大虾","Luohan Prawns"], aliases:"羅漢大蝦 luohandaxia", editions:[
    ["bYSG-NMy7a0","大虾配鹌鹑蛋和猴头菇，猴头菇先用鸡汤蒸透。","Serve the prawns with quail eggs and lion’s mane mushrooms steamed in chicken broth.",1191],
    ["7KL0DRKuKm8","虾尾复炸，酱汁只浇虾头，保留虾尾的酥脆。","Fry the tails twice and spoon the sauce only over the heads to keep the tails crisp.",583]
  ]},
  {name:["涮羊肉小料","Dipping sauce for lamb hot pot"], aliases:"shuanyangrouxiaoliao", editions:[
    ["6yLdreIBtk4","花生酱三份配芝麻酱七份，用香料水澥开。","Mix three parts peanut paste with seven parts sesame paste and thin with a spice infusion.",465],
    ["H2jN-HhbRTI","麻酱蘸料配四小碟糖蒜、香菜、葱花和雪菜。","Serve the sesame dip with separate dishes of pickled garlic, cilantro, scallions and pickled mustard greens."]
  ]},
  {name:["糖醋里脊","Sweet and Sour Pork Tenderloin"], aliases:"tangculiji sweet and sour pork loin sweet sour pork sweet & sour pork", editions:[
    ["dSu3RcS_EmI","姜末炒香后调汁，用五十克糖配三十克醋。","Fry minced ginger until fragrant, then make the sauce with 50 g of sugar and 30 g of vinegar.",517],
    ["T3WYy55clgs","蛋清和淀粉调糊，糖醋汁里不放番茄酱。","Make the batter with egg whites and starch and leave ketchup out of the sweet and sour sauce.",363],
    ["n4gBdGRfBGY","肉条炸至金黄酥脆，再裹上米醋和酱油调的糖醋汁。","Fry the pork until crisp and golden, then glaze it with a sweet and sour rice vinegar and soy sauce blend."]
  ]},
  {name:["回锅肉","Twice-Cooked Pork"], aliases:"回鍋肉 huiguorou", editions:[
    ["u9XrtajClEU","五花肉煮约半小时，切成四毫米厚的片，煸到打卷。","Simmer the pork belly for about half an hour, slice it 4 mm thick and fry until the slices curl.",283],
    ["QSvTigarmBI","猪肉煮半小时，泡椒绞碎拌豆瓣酱，出锅前点醋。","Simmer the pork for half an hour, mix minced pickled chilies with chili bean paste and finish with vinegar.",420],
    ["7bdzWAu3VPk","素版用斜切的豆腐干薄片代替肉，配青蒜和青红椒。","This vegetarian version replaces pork with thin slices of pressed tofu, green garlic and peppers.",224],
    ["kvLep5XDwcE","带皮坐板肉切片，煸到中间凹下、边缘卷起。","Fry slices of skin-on pork rump until the edges curl into shallow cups.",300],
    ["DiX_aFtO67Y","猪肉先腌再蒸熟，回锅时加豆豉和蒜苗炒香。","Marinate and steam the pork before stir-frying it with fermented black beans and green garlic."]
  ]},
  {name:["菜团子","Vegetable dumplings"], aliases:"菜糰子 caituanzi", editions:[
    ["UIbBrjRTyww","玉米面和豆面用牛奶和匀，包入圆白菜、鸡蛋和虾皮。","Mix cornmeal and soybean flour with milk, then fill with cabbage, egg and tiny dried shrimp.",453],
    ["xXVPqDovdcc","萝卜丝拌入炸松的粉丝碎吸水，水开后蒸十五分钟。","Mix crushed fried glass noodles into the shredded radish to absorb moisture, then steam for 15 minutes.",448]
  ]},
  {name:["焦溜丸子","Crispy meatballs in sauce"], aliases:"jiaoliuwanzi", editions:[
    ["kKtPtnsQt0w","黄酱调肉馅，丸子复炸后再回锅裹汁。","Season the filling with yellow soybean paste and fry the meatballs twice before glazing.",377],
    ["QYSplJVuxVo","用葱姜水调馅，肉馅里不留葱姜碎粒。","Flavor the filling with scallion and ginger water for a smooth texture without bits of aromatics."]
  ]},
  {name:["开水白菜","Napa cabbage in clear consommé"], aliases:"開水白菜 kaishuibaicai boiled cabbage", editions:[
    ["b_mSBsXBJto","鸡蓉澄清鸡汤，灌入白菜后再蒸二十分钟。","Clarify the broth with minced chicken, pour it into the cabbage and steam for 20 minutes.",510],
    ["Pn0PyUe5tx8","鸡肉、猪肉和猪骨高压煮二十五到三十分钟，再用鸡蓉清汤。","Pressure-cook chicken, pork and pork bones for 25 to 30 minutes before clarifying with minced chicken."]
  ]},
  {name:["羊蝎子","Lamb Spine Stew"], aliases:"羊蠍子 yangxiezi", editions:[
    ["pD8rrp6ijP0","南姜和白芷入料包，羊脊骨大火炖八十分钟再添原汤。","Season with galangal and angelica root, then add reserved broth after 80 minutes over high heat.",399],
    ["0JpkDkTVOgI","带骨鸡块与香料装袋入汤同炖，文字做法最后转砂锅加土豆。","Simmer the lamb with a sachet of bone-in chicken and spices. The written method finishes the stew with potatoes in a clay pot.",563],
    ["1iVyvqEiuKU","羊脊骨先压三十分钟，再用黄豆酱和柱侯酱烧入味。","Pressure-cook the lamb spine for 30 minutes, then braise with soybean paste and chu hou sauce."]
  ]},
  {name:["香椿鱼","Xiangchun Yu · Chinese Toon"], aliases:"香椿魚 xiangchunyu", editions:[
    ["AlKLJnrFa_Y","黑鱼片卷香椿挂糊炸，鱼骨另炸后和香椿末同炒。","Fry battered snakehead rolls filled with Chinese toon, then fry the bones separately and toss with chopped toon.",247],
    ["BV1WGdfByEu4","挑香椿时掐开嫩茎，闻断口的香气。","Snap a tender stem and smell the fresh break to judge the aroma of the Chinese toon."]
  ]},
  {name:["大煮干丝","Simmered shredded dried tofu"], aliases:"大煮乾絲 dazhugansi", editions:[
    ["AhXUsVBc_uo","扬州豆干平刀片薄再切丝，配鸡汤、火腿汤和海米同煮，汤开再下虾仁。","Slice pressed tofu horizontally, shred and simmer with chicken stock, ham broth and dried shrimp. Add fresh shrimp at the boil.",525],
    ["CQLXxubpG6E","干丝用开水烫两遍，最后加猪油大火煮到汤色浓白。","Blanch the tofu shreds twice, then add lard and boil until the broth turns milky."]
  ]},
  {name:["烙饼摊鸡蛋","Flatbread and Pan-Fried Eggs"], aliases:"烙餅攤雞蛋 laobingtanjidan", editions:[
    ["rUs2d_SKmgM","烙饼抹咖喱油酥，夹入鸡蛋、酱肘子和葱丝。","Layer the flatbread with curry paste made with butter and scallion oil, then fill with egg, braised pork hock and scallions.",456],
    ["sub-al193-q0Ljw","一半面粉烫面，一半凉水和面，烙好抹酱卷鸡蛋和葱丝。","Scald half the flour and mix the rest with cool water, then wrap the egg, sauce and scallions in the cooked flatbread."]
  ]},
  {name:["酱牛肉","Soy-Braised Beef"], aliases:"醬牛肉 jiangniurou soy braised beef shank", editions:[
    ["dnoWUwlPJ_k","牛肉先用黄酱水煮约一小时，再添老汤和香料。","Boil the beef in diluted yellow soybean paste for about an hour before adding master stock and spices.",560],
    ["kOC6tWMmUPY","牛腱用黄酒兑水浸泡两小时，再高压煮五十分钟。","Soak beef shank in water with yellow rice wine for two hours, then pressure-cook for 50 minutes.",491],
    ["Z9hjl67Uk1w","牛肉和猪蹄、肘子分锅卤，牛肉锅里另放炒香的料包。","Braise the beef separately from the pork trotters and hocks, adding a sachet of toasted spices to the beef.",505],
    ["yRk3KUumIn8","鸡汤配九味香料，牛肉压四十分钟再焖一小时。","Use chicken broth and nine spices, pressure-cooking the beef for 40 minutes and resting it covered for an hour.",783],
    ["478_IKg9ISc","牛腱用肉桂粉和黄酱腌二十四小时再卤。","Marinate the beef shank in ground cinnamon and yellow soybean paste for 24 hours before braising.",434],
    ["Nu4bz77rI4E","牛腱子酱好后裹紧定型，放凉切片。","Wrap the braised shank tightly to hold its shape and slice once cool."],
    ["BV18v4y1f7nU","牛肉先拌匀腌料，葱姜另炒出香味再入卤锅。","Coat the beef in marinade and fry the scallions and ginger separately before adding them to the braising pot."]
  ]},
  {name:["鸡豆花","Chicken Custard in Clear Broth"], aliases:"雞豆花 jidouhua", editions:[
    ["k_NFS-lWoh8","鸡蓉过筛后入汤，小火煨约四十分钟，让豆花成团。","Sieve the chicken paste and cook it gently in broth for about 40 minutes until it sets into curds.",632],
    ["IKCLukES7-s","鸡蓉压过六十目细筛，另锅用水小火汆八到十分钟。","Press the chicken paste through a 60-mesh sieve and poach in water for eight to ten minutes.",676],
    ["B7mGZeQwNHo","八个蛋清配五十克绿豆粉调糊，鸡蓉入鸡汤汆成豆花。","Use eight egg whites and 50 g of mung bean starch in the chicken mixture, then poach in chicken broth."]
  ]},
  {name:["面包虾排","Breaded shrimp cutlets"], aliases:"麵包蝦排 mianbaoxiapai", editions:[
    ["pF0W66WuYFg","无糖面包手切小粒，虾排依次蘸面粉、蛋液和面包粒。","Dice unsweetened bread by hand, then coat the prawns in flour, beaten egg and bread cubes in turn."],
    ["BV1Vg4y1v7Yu","虾身剖开摊平，露出虾尾，轻拍面包粒使其贴牢。","Butterfly the prawns and gently press the bread cubes into place, leaving the tails exposed."]
  ]},
  {name:["软炸鱼条","Tender battered fish strips"], aliases:"軟炸魚條 ruanzhayutiao", editions:[
    ["Rev4LJsvpfo","面粉两份配玉米淀粉一份调糊，鱼条炸两遍。","Mix two parts flour with one part cornstarch for the batter and fry the fish twice."],
    ["BV17z4y1Q71Y","海鱼白肉切成匀条，逐条裹稠糊炸至浅金色。","Cut white sea fish into even strips, coat each in thick batter and fry until pale gold."]
  ]},
  {name:["乾隆白菜","Qianlong Cabbage Salad"], aliases:"qianlongbaicai 麻酱拌白菜", editions:[
    ["CvU8cmkxOUA","麻酱里加镇江香醋和蜂蜜，拌到菜叶挂汁、盆底不积汁。","Blend sesame paste with Zhenjiang vinegar and honey, then toss until the dressing coats the leaves without pooling."],
    ["BV1ch41147Tq","麻酱先拌白糖，加香醋，用矿泉水澥开，最后加蜂蜜。","Stir sugar and vinegar into sesame paste, thin with mineral water and finish with honey."],
    ["BV1Aa1WzBEfN","改良版用手轻拌嫩白菜叶，装盘时向上堆起。","In this variation, gently dress the tender leaves by hand and pile them high on the plate."],
    ["BV1i1s26sEm9","原版顺着叶片纵向分开，麻酱加酱油调匀。","The original version separates the leaves lengthwise and blends sesame paste with soy sauce."],
    ["BV1c5DvBtEQU","白菜叶手撕小片，拌入香醋、蜂蜜和酱油调的麻酱汁。","Tear the leaves into small pieces and toss with a sesame dressing flavored with vinegar, honey and soy sauce."]
  ]},
  {name:["芝麻豌豆蓉","Sesame and pea purée"], aliases:"zhimawandourong", editions:[
    ["UvNSfrE3LbM","白芝麻小火焙黄擀碎，豌豆蓉先勾芡再加糖。","Toast and crush the sesame seeds, then thicken the pea purée before adding sugar."],
    ["BV1sT4y1j7m3","煮软的豌豆打成蓉，用勺子压过细筛再撒芝麻碎。","Press the cooked pea purée through a fine sieve with a spoon and top with crushed sesame seeds."]
  ]},
  {name:["翡翠虾球","Jade shrimp balls"], aliases:"翡翠蝦球 feicuixiaqiu", editions:[
    ["uMpS86rHhFo","另用菠菜制成浓汁，给青虾染出翠绿色。","Prepare a concentrated spinach coloring separately to give the shrimp their jade hue."],
    ["BV17k4y1m7y1","绿汁加热后用细筛滤出浓浆，再抓拌到虾仁表面。","Heat the green juice, strain out the thick green paste and rub it over the shrimp."]
  ]},
  {name:["刺猬丸子","Hedgehog meatballs"], aliases:"刺蝟丸子 ciweiwanzi", editions:[
    ["Dz1VF664Ogo","肉馅里加马蹄添脆感，外面滚上米粒。","Mix water chestnuts into the filling for crunch and roll the meatballs in rice."],
    ["BV1C5411a7mQ","糯米先泡一小时，裹在丸子上蒸熟，配辣酱油。","Soak glutinous rice for an hour, coat and steam the meatballs, then serve with Chinese Worcestershire sauce."]
  ]},
  {name:["金牌醋肘","Vinegar-braised pork hock"], aliases:"jinpaicuzhou", editions:[
    ["PotvfmSm4Xc","肘子用不加酱油的白卤水卤熟，另制红油炒豆瓣酱。","Braise the hock in a stock without soy sauce and make chili oil separately to fry the chili bean paste."],
    ["BV1XA411i7a5","葱姜和豆瓣酱先炒香，入汤后加少许糖和胡椒粉烧软肘子。","Fry scallions, ginger and chili bean paste before braising the hock with a little sugar and pepper."]
  ]},
  {name:["蚂蚁上树","Glass noodles with minced pork"], aliases:"螞蟻上樹 mayishangshu ants climbing a tree", editions:[
    ["VlFDKEE1hwc","郫县豆瓣酱炒肉末至红亮，加四川芽菜和粉丝同烧。","Fry the minced meat with Pixian chili bean paste until glossy red, then add Sichuan preserved mustard greens and glass noodles."],
    ["BV1ut4y1D7oJ","粉丝剪短后入汤，收汁时翻动让肉末粘在粉丝上。","Snip the noodles shorter and toss them as the broth reduces so the minced meat clings to the strands."]
  ]},
  {name:["牡丹鱼","Peony-Shaped Fish"], aliases:"牡丹魚 mudanyu", editions:[
    ["BV12eM7zaEf9","鱼片层层弯叠成花，细签固定后垫绿叶上锅蒸。","Fold the fish slices into overlapping petals, secure with picks and steam on a bed of green leaves."],
    ["BV1Sm411f7Dd","鱼片围着红椒丝做成花，砂锅垫姜和干葱小火焗。","Wrap fish slices around red pepper strips and cook gently in a clay pot over ginger and shallots."]
  ]},
  {name:["炸酱面","Zhajiang Noodles"], aliases:"炸醬麵 zhajiangmian 老北京炸酱面 炸醬麵 zha jiang mian", editions:[
    ["atBeiY1nHGc","五花肉肥瘦分炒，黄豆酱直接下锅干炒，不另加水。","Render the fat first, brown the lean pork, then fry the soybean paste without adding water.",353],
    ["xoVNPMH9XaY","酱料先蒸熟，再和牛肉馅小火熬一小时。","Steam the sauce mixture before simmering it with ground beef for an hour.",514],
    ["yCaNRoPY65w","现炸葱油熬肉酱，配手擀面和黄瓜丝。","Cook the pork sauce in freshly made scallion oil and serve with hand-rolled noodles and shredded cucumber.",610],
    ["132oRT7o918","香油煸炒五花肉丁，干黄酱用热水分次澥开。","Fry diced pork belly in sesame oil and gradually loosen the dry soybean paste with hot water.",612],
    ["i4g1kQnFpGE","牛肉切成一点五毫米的薄片，熬好酱再淋香油。","Slice the beef 1.5 mm thick and finish the sauce with sesame oil.",511],
    ["qXuAO6Jes_0","小火熬酱约一小时，油浮到表面后再放葱。","Simmer the sauce for about an hour, then add the scallions once the oil surfaces.",547],
    ["GjOEQoxTw-I","黄豆酱先蒸四十分钟，葱分两次放，后一半留到淋完香油再加。","Steam the soybean paste for 40 minutes and save half the scallions to add after the sesame oil.",436],
    ["Dc0qyHXeKRc","用泡海米的水澥开干黄酱，沸腾2–3分钟后转小火熬至浓稠，再拌入海米和炒鸡蛋。","Thin the soybean paste with the shrimp soaking liquid. Boil for 2–3 minutes and simmer over low heat until thick, then stir in the dried shrimp and scrambled eggs.",341],
    ["2-bexVlEXxg","干黄酱、黄豆瓣酱和黄豆酱合用，半小时内炒好。","Fry a blend of three soybean pastes in half an hour or less.",423],
    ["VgXbZspMnd8","面码配得齐，除了黄瓜和豆芽，还有青蒜、香椿和芹菜丁。","The toppings range from cucumber and bean sprouts to green garlic, Chinese toon and diced celery.",297],
    ["iCFTNH4MlAg","三种酱用黄酒和酱油澥开，熬到舀起能缓缓流下。","Thin three pastes with yellow rice wine and soy sauce, then cook until the sauce flows slowly off a spoon.",355],
    ["tb0h3GJ4ciY","黄酱分三次炒透，小火慢㸆到酱裹住肉、油析出来。","Fry the soybean paste in three batches, then cook gently until it coats the pork and releases its oil."],
    ["BV1Yp4y1R7aQ","肥肉丁和葱花一起煸，等肉丁出油再下澥好的酱。","Fry the diced pork fat with scallions and wait for the fat to render before adding the thinned paste."]
  ]},
  {name:["狮子头","Lion’s Head Meatballs"], aliases:"獅子頭 shizitou lion head meatballs shizi tou", editions:[
    ["I5onuDpOgxQ","狮子头配松茸片和鸡汤，分装小盅加盖蒸五分钟。","Steam the meatballs with sliced matsutake and chicken broth in covered individual bowls for five minutes.",398],
    ["4yTcKc_nIIA","海参丁拌入肉馅，丸子挂糊炸定型后再蒸一小时。","Mix diced sea cucumber into the filling, fry the battered meatballs to set their shape and steam for an hour.",593],
    ["I-NO5JNDm6U","鲈鱼做狮子头，可配白汤或番茄汤。","Make the balls with sea bass and serve in either a milky broth or tomato soup.",778],
    ["fgFnTnB7zuA","蟹肉入馅，蟹黄点顶，盖上白菜慢炖两个半到三个小时。","Mix crabmeat into the filling, top with crab roe and braise under cabbage leaves for 2½ to 3 hours.",611],
    ["nnbAuEKvxSM","马蹄用量是鳜鱼肉的四分之一，汆煮时盖上焯过的白菜。","Use one part water chestnuts to four parts mandarin fish and poach under blanched cabbage leaves.",570],
    ["xwJf2J5SFd0","五花肉切粒拌马蹄，配清鸡汤和蒸好的虫草花。","Combine diced pork belly and water chestnuts, then serve in clear chicken broth with steamed cordyceps flowers.",867],
    ["QLEXwYdIgoU","猴头菇配松茸做丸子，最后浇清鸡汤烧两分钟。","Make the balls with lion’s mane and matsutake mushrooms and finish with two minutes in clear chicken broth.",725],
    ["H2BEYa4bVJc","虾肉配春笋和马蹄，放进椰盅蒸，最后点上鱼子酱。","Steam shrimp, bamboo shoot and water chestnut balls in coconut shells and top with caviar.",701],
    ["aj2g92zwPK8","梨丁和马蹄丁各用一百五十克，盖上白菜叶焖两到三小时。","Use 150 g each of diced pear and water chestnuts and braise under cabbage leaves for two to three hours.",501],
    ["zYhDeWNxa_0","肉馅里拌藕丁添脆感，挤成一口大小的小丸子水汆。","Fold in diced lotus root for crunch and poach the meatballs in bite-sized portions.",271],
    ["4-unNNxyOd0","猪肉切成石榴籽大小，粗剁到起黏，还能看见肉粒。","Dice the pork to the size of pomegranate seeds and chop just until sticky, keeping the pieces visible.",723],
    ["4WUAPRoorcI","红烧狮子头配时令白菜，用白菜的清甜平衡肉香。","The natural sweetness of seasonal napa cabbage balances the richness of the red-braised meatballs."],
    ["BV1wp4y1J7nW","猪肉馅打到起黏，做成水汆小丸子，另锅煸香八角和桂皮。","Beat the pork until sticky, poach small meatballs and toast star anise and cinnamon in a separate pan."],
    ["BV1754y1U7Mq","五花肉切细粒，双手团成大丸子，下油锅炸定型。","Finely dice the pork belly, shape large meatballs with both hands and fry to set their shape."]
  ]},
  {name:["炸鸡","Fried Chicken"], aliases:"炸雞 zhaji", editions:[
    ["0S14lJBbUoA","去皮鸡腿肉炸好，和草菇一起包进生菜叶。","Wrap fried skinless chicken thigh and straw mushrooms in lettuce leaves.",441],
    ["fSyNoyLnc7c","鸡腿和鸡翅用啤酒腌，炸好后一半原味，一半裹韩式辣酱。","Marinate chicken thighs and wings in beer, fry them and coat half with Korean chili sauce.",454],
    ["BV19v411B7K2","鸡块炸前再裹一层干淀粉，炸好拌白色沙拉酱。","Dust the chicken with dry starch just before frying, then toss with a white salad dressing."],
    ["9jGg8lsGlfY","炸鸡腿肉裹青芥汁，关火拌草莓，盛在面包上。","Coat fried chicken thigh in green mustard sauce, fold in strawberries off the heat and serve on bread."]
  ]},
  {name:["干㸆大虾","Dry-Braised Prawns"], aliases:"乾㸆大蝦 gankaodaxia 干靠大虾 干靠大明虾 干㸆大明虾", editions:[
    ["GocGdeL2ahc","大虾先带壳煎再剥壳，最后熬汁浇在虾上。","Sear the prawns in their shells, peel them and spoon the reduced sauce over the top."],
    ["rcXXZNjZz3I","大虾带壳煎到卷起，加葱姜丝㸆到甜咸汁裹住虾壳。","Sear shell-on prawns until they curl, then reduce the sweet and savory sauce with shredded scallions and ginger."],
    ["BV1jA411Y7uf","剪去虾须，带壳烧到橙红，裹上亮汁围成一圈。","Trim the whiskers, cook the shell-on prawns until orange-red and arrange the glazed prawns in a ring."]
  ]},
  {name:["西红柿炒鸡蛋","Tomato and Eggs"], aliases:"西紅柿炒雞蛋 xihongshichaojidan 西红柿炒蛋 番茄炒鸡蛋 番茄炒蛋 蕃茄炒蛋 scrambled eggs with tomatoes tomato and egg stir fry tomato & scrambled eggs tomato and scrambled eggs 番茄炒雞蛋", editions:[
    ["6mm-RuknFIY","西红柿先勾薄芡，鸡蛋再回锅轻翻裹汁。","Lightly thicken the tomatoes before folding the eggs back in to coat them with sauce.",467],
    ["lZlxOoIpm1Q","西红柿烫过剥皮，配四个全蛋，装盘用黄瓜片点缀。","Blanch and peel the tomatoes, cook with four whole eggs and garnish with cucumber slices."]
  ]},
  {name:["锅包肉","Guo Bao Rou"], aliases:"鍋包肉 guobaorou", editions:[
    ["ENkAK0gNN2A","牛上脑切片炸酥，裹上橙汁调的糖醋芡。","Fry slices of beef chuck until crisp and coat them in a sweet and sour orange glaze.",318],
    ["oN0IeNenNIU","里脊分三遍炸，分别定型、炸脆、上色，调汁用白醋和米醋。","Fry the pork three times to set, crisp and color it, then glaze with white and rice vinegars."]
  ]},
  {name:["三汁焖锅","Three-Sauce Braise"], aliases:"三汁燜鍋 sanzhimenguo", editions:[
    ["u2wd3dJfypI","鸡翅、虾和鳕鱼同入砂锅，最后撒香菜和小米辣。","Cook chicken wings, prawns and cod together in a clay pot and finish with cilantro and bird’s eye chilies.",597],
    ["5NC1JCHCQ-c","蔬菜先拌橄榄油，用平底锅焖，淋汁后加盖再焖两分钟。","Toss the vegetables with olive oil and cook in a skillet, then add the sauce and cover for two more minutes.",555]
  ]},
  {name:["栗子烧鸡","Chicken with Chestnuts"], aliases:"栗子燒雞 lizishaoji 板栗烧鸡", editions:[
    ["4uyNshu8SUo","栗子煮熟去皮再炸黄，配去骨鸡块，用红薯淀粉勾芡。","Boil, peel and fry the chestnuts until golden, pair with boneless chicken and thicken with sweet potato starch.",696],
    ["Ji6WmQ9zWcw","鸡腿肉和栗子用三种酱焖半小时，最后撒木鱼花。","Braise chicken thigh and chestnuts in a blend of three sauces for half an hour and top with bonito flakes.",788]
  ]},
  {name:["小炒牛肉","Quick-Fried Beef"], aliases:"xiaochaoniurou", editions:[
    ["_-IKULcCFM0","牛肉薄片用红酒腌，黄油煸香黑胡椒和蒜粒。","Marinate thin beef slices in red wine and fry black pepper and garlic in butter.",340],
    ["vnoJ90CkQWQ","牛外脊切大片，配泡姜、泡椒和少许豆豉。","Pair broad slices of beef striploin with pickled ginger, pickled chilies and a little fermented black bean.",438],
    ["9gjY2JtGRAM","牛通脊切丝配野山椒，最后下青蒜、芹菜和香菜。","Stir-fry strips of beef loin with pickled mountain chilies and finish with green garlic, celery and cilantro.",537]
  ]},
  {name:["小炒肉","Quick-Fried Pork with Chiles"], aliases:"xiaochaorou 辣椒炒肉", editions:[
    ["ntllsS_vmoQ","螺丝椒先大火煸香，去皮肉片不加油干煸。","Blister the wrinkled green peppers over high heat, then dry-fry the skinless pork slices.",527],
    ["KM5oWXYR4SY","这版小炒肉调味时不另加盐。","This version seasons the pork without adding extra salt."],
    ["BV1bfXPYeETG","猪肉带皮切片，青椒单独煸炒后再和肉片合炒。","Keep the skin on the pork slices and cook the green peppers separately before combining."]
  ]},
  {name:["麻豆腐","Stir-Fried Mung Bean Pulp"], aliases:"madoufu", editions:[
    ["-G8BXjnh0_o","羊后腿肉切丁，配雪里蕻和青豆，出锅淋热辣椒油。","Pair diced lamb leg with preserved mustard greens and peas, then drizzle with hot chili oil.",304],
    ["CwM_CO_l8Ls","羊尾油炼香，毛豆仁先用八角和花椒煮十五分钟。","Render lamb tail fat for flavor and simmer the edamame with star anise and Sichuan pepper for 15 minutes."]
  ]},
  {name:["肉饼","Chinese Meat Pies"], aliases:"肉餅 roubing", editions:[
    ["osRx9baGP3U","温水和软面，肉馅用豆豉和炸酱调味。","Make a soft dough with warm water and season the filling with fermented black beans and fried bean sauce.",579],
    ["pmIfnnGAUqw","三分之一面粉用开水烫，包入五花肉丁，电饼铛烙熟。","Scald a third of the flour with boiling water, fill with diced pork belly and cook on an electric griddle.",476],
    ["-TiCfXyCzzQ","牛上脑拌葱卷进面皮，封好三边再压扁烙熟。","Roll beef chuck and scallions into the dough, seal three edges and flatten before griddling.",535],
    ["D4_0QdgNolM","发面饼包猪肉海米馅，配一碗小米粥。","Fill the yeasted flatbread with pork and dried shrimp and serve with millet porridge.",723],
    ["085dZmraG4M","凉水和软面，饧约二十分钟，包入三肥七瘦的猪肉馅。","Make a soft dough with cool water, rest for about 20 minutes and fill with 70% lean ground pork."],
    ["sub-4qCMXhi-3Wo","牛肉馅二肥八瘦，面比饺子面略软，便于做薄皮大馅。","Use 80% lean ground beef and a slightly softer dough than dumpling dough for a thin wrapper and generous filling."]
  ]},
  {name:["抓饭","Pilaf"], aliases:"抓飯 zhuafan 手抓饭 羊肉抓饭 抓飯", editions:[
    ["6Pf7LaLRSVY","羊排配鹰嘴豆和红黄两种胡萝卜，米饭分两段焖。","Cook the rice in two stages with lamb ribs, chickpeas and red and yellow carrots.",747],
    ["I52nN86uhO0","羊腰窝肉配少许孜然，转入电饭锅焖一小时。","Season lamb flank with a little cumin and cook with the rice in a rice cooker for an hour.",500],
    ["VAItuGYzlUc","羊腿肉切大丁，炒入番茄酱，饭焖好后再加葡萄干。","Fry large cubes of lamb leg with tomato paste and add raisins after the rice finishes cooking.",376],
    ["ccHSTTEaqoM","大块羊后腿肉配紫白两种洋葱，饭焖好再把肉切丁。","Cook large pieces of lamb leg with red and white onions and dice the meat once the rice is done."]
  ]},
  {name:["红烧鲤鱼","Red-Braised Carp"], aliases:"紅燒鯉魚 hongshaoliyu", editions:[
    ["WIB_lPOX5PQ","鲤鱼配冬菇和冬笋，汤汁收浓勾芡后再拌入葱油。","Braise the carp with shiitakes and winter bamboo shoots, then stir scallion oil into the thickened sauce.",844],
    ["gqN5GB4xdqI","鲤鱼横切成带头和带尾的两段，并排煎定形后红烧。","Cut the carp crosswise into head and tail sections. Pan-fry the two pieces side by side before braising."]
  ]},
  {name:["黄酒鸡","Chicken in Huangjiu"], aliases:"黃酒雞 huangjiuji", editions:[
    ["3v8Y4DNXg4M","花雕酒和啤酒同入砂锅焖鸡，收汁时再添花椒油。","Braise the chicken with Huadiao rice wine and beer in a clay pot and add Sichuan pepper oil as the sauce reduces.",642],
    ["p10-LFulik4","嫩鸡先炸，配豆瓣酱和黄酒调的汤汁，入砂锅炖一小时。","Fry the chicken before braising it for an hour in a clay pot with chili bean paste and yellow rice wine.",512]
  ]},
  {name:["酸辣汤","Hot and Sour Soup"], aliases:"酸辣湯 suanlatang", editions:[
    ["jmAz5FWez7U","豆腐和猪血按三比一切丝，胡椒粉和米醋放碗底。","Use three parts shredded tofu to one part sliced pork blood curd, with pepper and rice vinegar in the bowl.",418],
    ["f_rQGFWl8-g","海参剞花刀，配鸡片摆碗，临上桌再冲入滚烫鸡汤。","Score the sea cucumber, arrange it with sliced chicken and pour boiling chicken broth over both just before serving.",424],
    ["e2592QD24pg","同一集教做腊八蒜和酸辣汤，汤里的醋分放在锅里和碗底。","This episode pairs Laba garlic with hot and sour soup, dividing the vinegar between pot and bowl.",221]
  ]},
  {name:["香酥鸭","Crispy Duck"], aliases:"香酥鴨 xiangsuya", editions:[
    ["EQW8cIommM8","整鸭剖半，腌足12小时，蒸熟后再炸。","Marinate the duck halves for 12 hours, then steam and fry them.",348],
    ["bw4qFvc1eCU","鸭腿蒸凉再拆骨，挂糊炸两次。","Steam and cool the duck legs before deboning, battering and frying twice."],
    ["BV16V411B79k","花椒先炒香，再和葱一起剁细。","Toast the Sichuan peppercorns, then chop them finely with scallions."],
    ["NmG6KB5NQ4o","整鸭可蒸也可压，复炸后切成菱形。","Steam or pressure-cook the duck, then fry twice and cut into diamonds."]
  ]},
  {name:["豌豆黄","Beijing Yellow Pea Cake"], aliases:"豌豆黃 wandouhuang", editions:[
    ["HiNnrWGZ_6U","豌豆瓣和小枣分别蒸透，合煮后放凉切块。","Steam split peas and dates separately, then simmer together, cool and cut into squares.",287],
    ["hAeH8SEyIiY","只加白糖，靠豌豆自然凝固。","The peas set on their own, with just sugar for sweetness."]
  ]},
  {name:["茄汆面","Eggplant Noodles"], aliases:"茄汆麵 qiecuanmian 茄子汆儿面 茄子拌面 茄子面", editions:[
    ["QP7np4FjlT4","茄子、土豆和猪肉切丁，做手擀面的浇头。","Top hand-rolled noodles with diced eggplant, potato and pork.",630],
    ["vWiHxErHKyk","黄豆和茄子同烧，出锅前现泼花椒油。","Braise soybeans with eggplant and finish with hot Sichuan pepper oil.",392],
    ["wfnlqd1neAI","茄子汆儿面配醋蒜，同集还介绍西瓜露。","Beijing eggplant noodles with vinegar-soaked garlic share the episode with watermelon jelly.",327]
  ]},
  {name:["西瓜露","Watermelon Dessert"], aliases:"xigualu", editions:[
    ["wfnlqd1neAI","茄子汆儿面配醋蒜，同集还介绍西瓜露。","Beijing eggplant noodles with vinegar-soaked garlic share the episode with watermelon jelly.",327],
    ["BV1T5411W74R","西瓜汁加琼脂冷藏定型，配砂板糖汁，原方做12小碗。","Set the juice with agar and serve with cane sugar syrup. The recipe makes 12 small bowls."],
    ["BV1Gi4y1x7Wd","只展示分碗和点缀，每碗中央放一小片绿叶。","The serving demonstration shows a small green leaf placed in the center of each bowl."],
    ["BV1Di4y1s7Cq","琼脂液过筛冲入西瓜汁，撇沫后分碗，成品呈软冻状。","Strain the agar solution into the watermelon juice, skim the foam and portion into bowls for a soft set."]
  ]},
  {name:["醋溜白菜","Vinegar Stir-Fried Cabbage"], aliases:"culiubaicai 醋熘白菜", editions:[
    ["dQqQBkt6DGQ","白菜帮斜切成瓦片状，用猪油旺火快炒。","Cut the cabbage ribs into thin, curved slices and stir-fry in lard over high heat.",485],
    ["-duq0FIfowk","白菜帮先用盐杀水，配蒜和干辣椒，不放姜。","Salt the cabbage ribs first, then cook with garlic and dried chiles, without ginger.",181]
  ]},
  {name:["佛跳墙","Buddha Jumps Over the Wall"], aliases:"佛跳牆 futiaoqiang", editions:[
    ["tWua45ypfe0","用上期的金汤做底，装盅后再蒸一小时。","Start with the previous episode’s golden broth and steam the filled jars for an hour.",411],
    ["Ealk_a4Hdho","南瓜、金瓜和胡萝卜打成泥，调出金黄汤色。","Purée two kinds of squash with carrots to give the broth its golden color.",748],
    ["jTImkHK-l3I","老母鸡和肘子高压熬汤，汤汁勾薄芡再入罐。","Pressure-cook a mature hen and pork hock for the broth, then thicken it lightly before filling the jars."]
  ]},
  {name:["醉蟹","Drunken Crab"], aliases:"zuixie", editions:[
    ["X0DLAIM6O8s","熟蟹用乌梅、黄酒和白兰地调的醉汁冷藏浸泡12小时。","Chill cooked crabs for 12 hours in a marinade of smoked plums, rice wine and brandy.",274],
    ["kAkRdSMVBLQ","香料先干焙，醉汁放凉后再加黄酒和白酒。","Dry-toast the spices and cool the marinade before adding rice wine and baijiu.",396],
    ["kLDeMxXRf5w","花雕酒配XO酒，熟蟹冷藏浸泡至少4小时。","Chill the cooked crabs in Huadiao wine and XO brandy for at least 4 hours.",523],
    ["gH9cEcwXW44","一次备50只蟹，演示如何用剪刀修整熟蟹腿。","This batch of 50 includes a demonstration of trimming cooked crab legs with shears.",534]
  ]},
  {name:["大盘鸡","Big Plate Chicken"], aliases:"大盤雞 dapanji 新疆大盘鸡 da pan ji", editions:[
    ["ZQNWhSgi8gI","三种辣椒打成酱，鸡肉连汁浇在皮带面上。","Make a paste from three kinds of chiles and spoon the saucy chicken over wide belt noodles.",423],
    ["TyHP0vlzZUI","鸡肉用玉米淀粉腌，土豆烧到入味又不散。","Marinate the chicken with cornstarch and braise the potatoes until flavorful but still intact."]
  ]},
  {name:["卤肉饭","Braised Pork Rice"], aliases:"滷肉飯 luroufan 滷肉飯 lu rou fan", editions:[
    ["FU9otRZ2dkM","金钩海米和香菇增鲜，另加台湾高粱酒。","Dried shrimp and shiitakes give the pork depth, with a splash of Taiwanese kaoliang liquor.",598],
    ["RRgDVvskHIM","五花肉留两大块和肉条同炖，沙嗲酱调味。","Braise two large pieces of pork belly alongside the strips and season with satay sauce.",204]
  ]},
  {name:["干烧鱼","Dry-Braised Fish"], aliases:"乾燒魚 ganshaoyu", editions:[
    ["VoKHk7v9iB0","鲈鱼配雪菜、冬笋和香菇，出锅前点陈醋。","Braise the bass with pickled mustard greens, winter bamboo shoots and shiitakes. Finish with aged vinegar.",392],
    ["v-T0-O5IYYo","黄鱼配榨菜丁、火腿丁和海米，大火收干。","Braise yellow croaker with preserved mustard stem, ham and dried shrimp until the sauce reduces away.",543],
    ["vfe0rreAEFw","海鲈鱼先炸出酥皮，再用醪糟添酒香。","Fry the sea bass until the skin crisps, then add sweet fermented rice for aroma."],
    ["g4xlpf8IS2o","选用鲤鱼，做成麻辣口，鱼肉仍要细嫩。","A numbing, spicy braise with carp cooked just until tender."],
    ["sub--PIiY48tA2Y","鲳鱼两面划不同花刀，用甜面酱收浓，不勾芡。","Score each side of the pomfret differently and reduce the sweet bean sauce without starch."]
  ]},
  {name:["糖火烧","Sweet Sesame Flatbreads"], aliases:"糖火燒 tanghuoshao", editions:[
    ["UT-2b3APLZo","麻酱和粗砂糖卷进面皮，入油锅炸约6分钟。","Roll sesame paste and coarse sugar into the dough and deep-fry for about 6 minutes.",427],
    ["OWitdw0j0S4","桂花、红糖拌麻酱做馅，先烙后烤。","Fill with sesame paste, brown sugar and osmanthus, then griddle and bake.",607]
  ]},
  {name:["炝锅面","Noodles in Sizzling Aromatic Broth"], aliases:"熗鍋麵 qiangguomian", editions:[
    ["-UZI8tbAzrM","和面加蛋清，白菜帮先下锅，菜叶最后煮30秒。","Make the dough with egg white. Cook the cabbage ribs first and add the leaves for the last 30 seconds.",621],
    ["xEVmqj4hwR4","炒蛋加开水熬汤，配香菇、番茄煮方便面。","Make a broth from scrambled eggs and boiling water, then add shiitakes, tomatoes and instant noodles.",299]
  ]},
  {name:["东坡肉","Dongpo Pork"], aliases:"東坡肉 dongporou", editions:[
    ["dqYYVIdjwdU","五花肉高压焖半小时，再转砂锅慢慢收汁。","Pressure-cook the pork belly for 30 minutes and reduce the sauce gently in a clay pot.",445],
    ["Tgf3OzLID2o","五花肉整块先煮约一小时，切方后用一颗八角提香。","Simmer the pork belly whole for about an hour, then cut into squares and season with one star anise.",608]
  ]},
  {name:["萝卜炖羊排","Lamb Ribs with Radish"], aliases:"蘿蔔燉羊排 luobodunyangpai", editions:[
    ["ijbgDMerZ4M","萝卜分两次下锅，第一批炖一小时后换成焯过的萝卜。","Simmer the first batch of daikon for an hour, then replace it with blanched pieces.",382],
    ["N4aolRJ-LxA","萝卜摔裂掰块，羊排压熟后换清鸡汤同煮。","Crack the daikon into chunks and simmer with pressure-cooked lamb ribs in clarified chicken broth.",330]
  ]},
  {name:["炒酱瓜","Stir-Fried Pickled Melon"], aliases:"炒醬瓜 chaojianggua", editions:[
    ["T2ttE8KSwJQ","酱瓜切丁冲洗去盐，再和五花肉丁、花生同炒。","Rinse the diced pickles to remove excess salt, then stir-fry with pork belly and peanuts.",452],
    ["6CHFIu5OBYY","葱香调和酱瓜的咸味，花生配黄酒，适合佐粥。","Scallions balance the salty pickles. Peanuts and rice wine round out this side for plain congee."]
  ]},
  {name:["糖醋鱼","Sweet and Sour Fish"], aliases:"糖醋魚 tangcuyu sweet & sour fish", editions:[
    ["duk8IOYzz5I","鲈鱼切条，挂绿豆粉和玉米粉调的糊。","Coat strips of bass in a batter of mung bean flour and corn flour.",455],
    ["MnBCeY45xBg","黄鱼用葱姜汁腌约15分钟，挂糊炸好再浇汁。","Marinate the croaker with scallion and ginger for 15 minutes before battering and frying.",1320],
    ["xHVWLsaLvGA","鱼片分两次上浆，卷成鱼卷再炸。","Coat the fish slices in two stages, then roll them up and fry."],
    ["W4NT46UVeSo","带鱼配糖醋汁，原方用糖110克、醋50克。","The sweet and sour sauce for this hairtail uses 110 g of sugar and 50 g of vinegar.",480],
    ["D6XF8uxwwJg","鲤鱼炸好后，浇上加了醪糟、西柚和百香果的糖醋汁。","Top the fried carp with a sweet and sour sauce of fermented rice, grapefruit and passion fruit."]
  ]},
  {name:["酱油汆面","Soy Sauce Noodles"], aliases:"醬油汆麵 jiangyoucuanmian 酱油汆儿面", editions:[
    ["oDoQrjTkD9M","面上码香椿、黄瓜和小萝卜，淋花椒油酱油汆和麻酱。","Top the noodles with Chinese toon shoots, cucumber, radish, peppercorn-infused soy sauce and sesame paste.",285],
    ["wb-J387b9wAI","这版酱油汆儿面配老北京麻酱。","Beijing-style sesame paste accompanies these soy sauce noodles."]
  ]},
  {name:["盆菜","Poon Choi"], aliases:"pencai", editions:[
    ["gMuI7xEB2EA","干鲍提前冷藏泡48小时，各样食材先用鲍汁煨入味。","Soak the dried abalone in the fridge for 48 hours. Simmer the ingredients in abalone sauce before assembly.",475],
    ["mw6H9ZHRobw","新疆风味，从备好的食材开始，分区码放再加汤合煮。","This Xinjiang-style version arranges prepared ingredients in sections, then simmers them together in broth."]
  ]},
  {name:["咕咾虾球","Sweet and Sour Shrimp"], aliases:"咕咾蝦球 gulaoxiaqiu", editions:[
    ["fG9boBo9OQg","虾仁开背后攥成球，复炸后裹番茄甜酸汁。","Butterfly and shape the shrimp into balls, fry twice and coat with sweet and sour tomato sauce."],
    ["BV1rK4y147dg","虾球复炸，黄瓜和胡萝卜在咕咾汁里煮到起泡。","Fry the shrimp balls twice and cook the cucumber and carrot in the sauce until it bubbles."]
  ]},
  {name:["无锡排骨","Wuxi Pork Ribs"], aliases:"無錫排骨 wuxipaigu", editions:[
    ["ThRKmNs8UK4","港式排骨先炸后压25分钟，另做桂花果子干。","Pressure-cook the fried ribs for 25 minutes. The episode also covers dried fruit with osmanthus.",296],
    ["wb-JhTub7xOm","排骨讲究酥软多汁，浓酱咸甜中带酸。","The ribs should be tender and juicy, with a rich, savory-sweet sauce and a touch of acidity."]
  ]},
  {name:["果子干","Beijing Dried Fruit Compote"], aliases:"果子乾 guozigan", editions:[
    ["ThRKmNs8UK4","港式排骨先炸后压25分钟，另做桂花果子干。","Pressure-cook the fried ribs for 25 minutes. The episode also covers dried fruit with osmanthus.",296],
    ["wb-Ji2DM49nw","老北京果子干的微博原帖，做法尚未核实。","The Weibo post features Beijing-style dried fruit dessert. The method is unconfirmed."]
  ]},
  {name:["干锅花菜","Dry Pot Cauliflower"], aliases:"乾鍋花菜 ganguohuacai 干锅菜花", editions:[
    ["uomoUkMCGQQ","花菜不焯水，先撒盐，和煸香的五花肉同炒。","Lightly salt the cauliflower and stir-fry it with browned pork belly, skipping the blanching step.",247],
    ["wb-IEdr5qS8B","家常干锅菜花的微博原帖，做法尚未核实。","The Weibo post features home-style dry-pot cauliflower. The method is unconfirmed."]
  ]},
  {name:["炸油饼","Fried Flatbread"], aliases:"炸油餅 zhayoubing", editions:[
    ["8-p6cq6s8Ts","500克面粉配一个鸡蛋，蛋液加水共270克。","For 500 g of flour, add water to one beaten egg to make 270 g of liquid."],
    ["BV1za4y1h76z","面饼中间划两道平行长口，边缘不断，炸到鼓起。","Make two parallel slits without cutting through the edges, then fry until puffed."]
  ]},
  {name:["炸油条","Youtiao"], aliases:"炸油條 zhayoutiao 油条 fried dough sticks", editions:[
    ["fUZ3AynK0Wg","低筋面粉加牛奶和鸡蛋，用酵母、泡打粉和小苏打发面。","Mix low-protein flour with milk and eggs, using yeast, baking powder and baking soda for lift."],
    ["BV13C4y1t7YB","面片切成等宽的条，叠好拉长再下油锅。","Cut even strips of dough, stack them and stretch before frying."]
  ]},
  {name:["蒸武昌鱼","Steamed Wuchang Fish"], aliases:"蒸武昌魚 zhengwuchangyu", editions:[
    ["elLmU66TU-A","鱼肉摊成扇形，配肥膘、黄花菜、木耳和红枣。","Fan out the fish slices with pork fat, dried daylily buds, wood ear mushrooms and red dates."],
    ["wb-ICQLxpbiz","古法蒸武昌鱼的微博原帖，做法尚未核实。","The Weibo post features traditionally steamed Wuchang bream. The method is unconfirmed."]
  ]},
  {name:["烤羊排","Roast Lamb Ribs"], aliases:"kaoyangpai", editions:[
    ["Q24pqe4X5L4","苹果、梨榨汁加蜂蜜腌羊排，烤前撒现磨香料。","Marinate the ribs in apple and pear juice with honey, then coat with freshly ground spices before roasting."],
    ["BV1ov411z7eY","羊排沿骨切开，用洋葱丝和姜片腌，再铺在锡纸上烤。","Separate the ribs, marinate with onion and ginger, then roast on a foil-lined tray."]
  ]},
  {name:["杏汁桃胶煮奶芋","Peach Gum and Taro in Apricot Kernel Milk"], aliases:"杏汁桃膠煮奶芋 xingzhitaojiaozhunaiyu 杏汁桃胶煮艿芋", editions:[
    ["e5RWjsJP3Ng","甜杏仁现磨成浆，配红腰豆和芒果丁，冷热皆可。","Freshly ground sweet almond milk, red kidney beans and diced mango make a dessert to serve warm or chilled.",182],
    ["wb-JeGy4eo1g","杏汁桃胶煮芋头的微博原帖，做法尚未核实。","The Weibo post features taro and peach gum in almond milk. The method is unconfirmed."]
  ]},
  {name:["酸梅汤","Sour Plum Drink"], aliases:"酸梅湯 suanmeitang", editions:[
    ["BV1PX4y1n7Ht","酸梅汤加冰，插一小枝迷迭香点缀。","Serve over ice with a small sprig of rosemary."],
    ["BV1164y1F7hv","一包配1.5升水，最后15分钟加桂花和冰糖，冷藏浸泡一夜。","Use 1.5 L water per packet. Add osmanthus and rock sugar for the final 15 minutes, then steep overnight in the refrigerator."]
  ]},
  {name:["葱油","Scallion Oil"], aliases:"蔥油 congyou", editions:[
    ["BV1ZMopBvEdJ","小葱先下，蒜粒后放，还用大葱、紫洋葱和香菜。","Fry scallions before the garlic, with bunching onions, red onion and cilantro in the mix."],
    ["BV1c54y127TP","一法炸细葱丝，另一法用切碎的葱料。","Compare frying thin scallion shreds with frying chopped scallions."]
  ]},
  {name:["三鲜饺子","Three-Delicacy Dumplings"], aliases:"三鮮餃子 sanxianjiaozi", editions:[
    ["ngBCZxri3-s","海参切丁，虾仁留些颗粒，临包才拌韭菜。","Dice the sea cucumber, leave some shrimp chunky and add Chinese chives just before wrapping.",486],
    ["CBobkCtVtKU","鲜虾和海米搭配手剁猪肉馅，用现成饺子皮。","Fill store-bought wrappers with hand-chopped pork and both fresh and dried shrimp."]
  ]},
  {name:["葱油饼","Scallion Pancakes"], aliases:"蔥油餅 congyoubing 葱花饼", editions:[
    ["9aq1JX7orbo","葱白和葱叶各一半，拌入面粉后浇热油调酥。","Mix equal parts scallion whites and greens with flour, then pour in hot oil to make the filling.",543],
    ["T7qONDNQ7WQ","半烫面有两种做法，可抹葱油卷起，也可刷黄油折叠。","Shape the partly scalded dough two ways, rolled with scallion oil or folded with butter.",666]
  ]},
  {name:["炒咸菜丝","Stir-Fried Pickle Strips"], aliases:"炒鹹菜絲 chaoxiancaisi", editions:[
    ["BpnnE498GfA","咸菜丝和黄豆同炒，出锅前淋香油。","Stir-fry the shredded pickles with soybeans and finish with sesame oil.",367],
    ["32Gf4DAnpJg","桂皮、八角和干辣椒煸香，吃前再拌芝麻和香菜。","Fry cinnamon, star anise and dried chiles until fragrant. Add sesame seeds and cilantro just before serving."]
  ]},
  {name:["爆肚","Flash-Cooked Tripe"], aliases:"baodu", editions:[
    ["Y-jBkvODIMs","水中加粽叶，分13个部位演示不同水温的用法。","The chef adds zongzi leaves to the water and varies the temperature for 13 different cuts.",571],
    ["5WyF0onJEfs","麻酱蘸料里调入腐乳和虾油，可配白菜、粉丝。","Blend fermented tofu and shrimp oil into the sesame dip and serve with optional cabbage and glass noodles.",439]
  ]},
  {name:["炸冰激凌","Deep-Fried Ice Cream"], aliases:"zhabingjiling 炸雪糕", editions:[
    ["3dBs_spFEqg","两片面包夹冰淇淋，用杯口压圆，裹面包糠炸。","Sandwich ice cream between bread slices, press out rounds with a glass, then coat in crumbs and fry.",221],
    ["NF30CVGHYAQ","巧克力冰淇淋球裹吉士粉脆皮糊，快炸到外酥内凉。","Briefly fry chocolate ice cream balls in a custard powder batter for a crisp shell and cold center.",298]
  ]},
  {name:["扣肉","Steamed Pork Belly"], aliases:"kourou", editions:[
    ["K996hCJHkJY","五花肉先煮约25分钟，用臭豆腐和红腐乳调酱。","Simmer the pork belly for about 25 minutes. The sauce combines stinky tofu and red fermented tofu.",538],
    ["Q7hjg9_GYmg","炸芋片和肉片相间码碗，肉皮朝下，蒸好再倒扣。","Alternate fried taro and pork slices skin-side down, then steam and invert onto a plate.",919],
    ["mYhbY1UQ-Zw","五花肉铺上梅干菜蒸两小时，带汁扣盘。","Steam pork belly under preserved mustard greens for two hours and invert it with the juices."]
  ]},
  {name:["山东炒鸡","Shandong Chicken Stir-Fry"], aliases:"山東炒雞 shandongchaoji", editions:[
    ["-Ar32umP72Q","鸡腿肉用黄豆酱和蚝油调味，面条同锅焖熟。","Season chicken thighs with soybean paste and oyster sauce, then cook the noodles in the same wok.",575],
    ["CwXtVakrS3o","小公鸡配青红花椒，收汁后再下螺丝椒和红辣椒。","Cook young rooster with green and red Sichuan peppercorns. Add fresh chiles after the sauce reduces.",609]
  ]},
  {name:["滑溜里脊","Velveted Meat Slices"], aliases:"滑溜裏脊 hualiuliji", editions:[
    ["S403Plc0VgA","羊腿肉用蛋清和淀粉上浆，配荸荠片和摊鸡蛋。","Coat sliced lamb leg in egg white and starch, then stir-fry with water chestnuts and egg.",462],
    ["8YRl53ZEszY","里脊薄片和芹菜、洋葱、胡萝卜同泡，再配冬笋滑炒。","Soak thin tenderloin slices with celery, onion and carrot before stir-frying with winter bamboo shoots.",534]
  ]},
  {name:["酱猪蹄","Spice-Braised Pork Trotters"], aliases:"醬豬蹄 jiangzhuti", editions:[
    ["Fx0wUgMQWSo","红曲米煮水上色，猪蹄高压炖一个半小时。","Color the trotters with strained red yeast rice water and pressure-cook for 90 minutes.",500],
    ["L4DQ1HBfqG8","先炒糖色，最后用白糖、茶叶和松枝熏香。","Caramelize sugar for color, then smoke the trotters over sugar, tea leaves and pine twigs.",756]
  ]},
  {name:["羊肉串","Lamb Skewers"], aliases:"yangrouchuan", editions:[
    ["84mKugr-wfA","羊腿肉配羊尾油，用洋葱末腌，另备辣和不辣两种撒料。","Marinate lamb leg with minced onion, skewer with tail fat and choose a hot or mild spice blend.",772],
    ["s6CMSTQcrmw","猴头菇代替羊肉，裹蛋糊加孜然，穿串后半煎半炸。","Use lion’s mane mushrooms instead of lamb. Coat with egg batter and cumin, skewer and shallow-fry.",315]
  ]},
  {name:["炒方便面","Stir-Fried Instant Noodles"], aliases:"炒方便麵 chaofangbianmian", editions:[
    ["Y7KolMqdsZQ","面条拌葱油，煎成外脆内软的面饼，配炒肉丝。","Pan-fry scallion-oil noodles into a crisp-edged cake and top with stir-fried strips of meat.",259],
    ["Zs5QwiL0YOY","面条煮到刚散开就捞，留点硬度再和蔬菜、鸡蛋炒。","Drain the noodles while still firm, just as they separate, then stir-fry with vegetables and egg.",266]
  ]},
  {name:["番茄牛肉","Beef and Tomato Soup"], aliases:"fanqieniurou", editions:[
    ["qkjLHArTEHY","牛肋条和牛上脑等量，清汤配蘸汁吃。","Use equal parts beef rib meat and chuck. Serve the clear broth with a dipping sauce for the beef.",734],
    ["G4CBtbGBy8Q","牛腩从冷水开始焯，汤里加蔬菜泥，出锅配牛油果。","Start the brisket in cold water, simmer with puréed vegetables and finish with avocado.",252]
  ]},
  {name:["焦溜肉片","Crisp Meat Slices in Sauce"], aliases:"jiaoliuroupian", editions:[
    ["RTLN8KKt1Pk","牛肉切厚片，玉米粉、土豆粉和糯米粉调糊。","Coat thick beef slices in a batter made with corn, potato and glutinous rice flours.",1305],
    ["K5J5zD7rs2g","猪肉切长方片，留肥边，挂生熟糊炸出浅色酥壳。","Leave a strip of fat on each pork slice and fry in a partly cooked batter for a pale, crisp crust.",422]
  ]},
  {name:["花生酪","Peanut Pudding"], aliases:"huashenglao 花生奶酪", editions:[
    ["1HWv9EfTYP4","糯米泡12小时后和花生打浆，还可加枣泥。","Soak glutinous rice for 12 hours and blend it with peanuts. Date paste is optional.",310],
    ["gX5KsCIcloc","花生先炸再打浆，加牛奶同煮，最后勾薄芡。","Fry the peanuts before blending, simmer with milk and thicken lightly with starch.",276]
  ]},
  {name:["拌三文鱼","Dressed Salmon"], aliases:"拌三文魚 bansanwenyu", editions:[
    ["bVzZgpeE1K8","鱼露和罗望子酱调汁，加香茅、青柠和薄荷。","The dressing combines fish sauce and tamarind with lemongrass, lime and mint.",227],
    ["BV1cU9KBpEvc","鱼腥草留嫩茎和叶子，配红辣椒和酸辣汁。","Pair fish mint leaves and tender stems with red chile and a tangy, spicy dressing."]
  ]},
  {name:["煎三文鱼","Pan-Seared Salmon"], aliases:"煎三文魚 jiansanwenyu 香煎三文鱼", editions:[
    ["Tw3avL6jKWk","香槟既用来煮配菜，也加进黄油白汁里。","Cook the vegetables with a splash of Champagne and add more to the buttery white sauce.",631],
    ["BV14i7nzcEiH","三文鱼带皮切厚块，两面煎黄，原锅炒紫洋葱末。","Brown thick, skin-on salmon portions on both sides, then sauté minced red onion in the same pan."]
  ]},
  {name:["鸡肉串","Chicken Skewers"], aliases:"雞肉串 jirouchuan", editions:[
    ["hRCFDhaTdKc","鸡腿肉拌蛋清后穿串，煎到金黄，铺在炒香的洋葱上。","Mix chicken thigh pieces with egg white, pan-fry on skewers and serve over sautéed onions.",366],
    ["K95brJD1fns","鸡串煎好回锅烹汁，靠收汁裹匀，不另勾芡。","Return the pan-fried skewers to the wok and reduce the sauce to a glaze without adding starch.",259]
  ]},
  {name:["咯吱","Tangshan Gezhi Bean Sheets"], aliases:"gezhi", editions:[
    ["NrD65NBya4c","咯吱切菱形，两面煎黄，再裹上陈醋调的薄芡。","Cut the bean pancakes into diamonds, brown both sides and glaze with a lightly thickened aged vinegar sauce.",247],
    ["BV1RuRQBzEoX","一法在厚块上划交叉刀纹，另一法切长条炸至金黄。","One method scores a crosshatch on thick pieces. Another fries long strips until golden."]
  ]},
  {name:["麻酱糖饼","Sesame paste sugar pancakes"], aliases:"大爷糖饼 大爷家糖饼 majiang tangbing", editions:[
    ["TxfiUieKrm4","低筋面粉和面，擀开先抹二八酱，再铺四川红糖。","Roll out a low-protein flour dough, spread with sesame and peanut paste, then layer on Sichuan brown sugar.",408],
    ["wb-K76tvaC77","饼皮外酥内软，糖馅要滑润、不外溢。","Look for a crisp crust, a soft interior and a smooth sugar filling that stays inside."]
  ]},
  {name:["手搓冰粉","Hand-rubbed ice jelly"], aliases:"气泡冰粉 气泡手搓冰粉 bingfen", editions:[
    ["aqsjcXLtvIE","原味和红心火龙果冰粉分开手搓，配四川红糖浆。","Hand-rub the seeds in separate bowls for plain and red dragon fruit jellies. Serve with Sichuan brown sugar syrup.",358],
    ["wb-JfBqKlTl0","气泡冰粉的微博原帖，做法尚未核实。","The Weibo post features bubble-filled ice jelly. The method is unconfirmed."]
  ]},
  {name:["粽子","Zongzi"], aliases:"糉子 zongzi", editions:[
    ["KR4ikcdPuKM","糯米先泡4小时，红枣小粽和豆沙粽各有一种包法。","Soak the rice for 4 hours. The date and red bean paste dumplings use different folds.",410],
    ["V95DfBcN0J8","酱油糯米裹长条瘦肉、肥膘和梅干菜，包成长粽。","Wrap long dumplings of soy-seasoned rice, lean pork strips, pork fat and preserved mustard greens.",477],
    ["VIziQ3iuowM","糯米和枣一起泡，用两片苇叶包，可加核桃。","Soak the rice and dates together and wrap in two reed leaves, with optional walnuts.",532],
    ["1Oo2nKa2obQ","鸡腿肉丁用豆瓣酱腌，拌入马蹄丁和糯米，包成三角粽。","Marinate diced chicken thigh in bean paste, then wrap it with water chestnuts and rice in triangles.",311]
  ]}
];

// Independent episode credits. Full name, English name, optional on-screen name.
const chefsByEdition = {
  "-ZGra58CNM0":["李师傅","Li"],
  "UVQwAKil1L0":["徐萌","Xu Meng"],
  "u9XrtajClEU":["杜伯伯","Du Bobo"],
  "LE0hdsuBI-Y":["七爷","Qi Ye"],
  "jg3lN1hga8U":["七爷","Qi Ye"],
  "FhY3Xjp-iM8":["孙立新","Sun Lixin","二伯"],
  "S8tkhKd3TeI":["侯玉瑞","Hou Yurui","侯老师"],
  "1fPsrbj94b8":["孙立新","Sun Lixin","二伯"],
  "atBeiY1nHGc":["于老师","Yu"],
  "xoVNPMH9XaY":["徐萌","Xu Meng","萌叔"],
  "yCaNRoPY65w":["孙立新","Sun Lixin","二伯"],
  "Gs-3EIYsG0w":["马志和","Ma Zhihe","马爷"],
  "U34_ZqrSrMc":["杜师娘","Du Shiniang"],
  "osRx9baGP3U":["赵大师","Zhao"],
  "19CjUyxZVgM":["徐萌","Xu Meng","萌主"],
  "DtDAhEM1oYM":["孙立新","Sun Lixin","二伯"],
  "0qTgvM4wgG4":["欧锦和","Ou Jinhe","欧老师"],
  "PW7Rp9t6ITg":["欧锦和","Ou Jinhe","欧老师"],
  "3Evpw4PPhNU":["孙立新","Sun Lixin","二伯"],
  "dYk5QUHtr0E":["欧锦和","Ou Jinhe","欧老师"],
  "MJZZlFUW7dA":["胡桃生","Hu Taosheng"],
  "1gCsr_CwYmU":["马志和","Ma Zhihe","马爷"],
  "nntdfAg1if8":["程伟华","Cheng Weihua","程大师"],
  "5NC1JCHCQ-c":["黄耕","Huang Geng"],
  "2PxJjbdWecQ":["杜师爷","Du Shiye"],
  "i4ULds3CL1w":["杜师娘","Du Shiniang"],
  "mi0a-o9W2QU":["程伟华","Cheng Weihua","程大师"],
  "TJGNxppL8AE":["师奶","Shi Nai"],
  "ApBPSc6k54U":["师娘","Shiniang"],
  "Z8Rb3j2QJuA":["欧锦和","Ou Jinhe","欧老师"],
  "oDatWR2K_mc":["欧锦和","Ou Jinhe","欧老师"],
  "qXuAO6Jes_0":["郝保力","Hao Baoli","郝老师"],
  "xVDZ7G6oTbg":["郝师娘","Hao Shiniang"],
  "jBvuSv5pbmw":["师娘","Shiniang"],
  "zg1vuihEfDk":["程伟华","Cheng Weihua","程大师"],
  "GqhXxzdwzTU":["程伟华","Cheng Weihua"],
  "BXW0MD9Hk8c":["马志和","Ma Zhihe"],
  "lgFstYGqqGU":["马志和","Ma Zhihe","马爷"],
  "pmIfnnGAUqw":["师娘","Shiniang"],
  "08fRFMSfc5s":["侯玉瑞","Hou Yurui","侯老师"],
  "psfT4l4LYxs":["马志和","Ma Zhihe","马爷"],
  "kLvwwNhAV40":["马志和","Ma Zhihe","马爷"],
  "zEMjMQ_43pY":["马志和","Ma Zhihe","马爷"],
  "Tw3avL6jKWk":["郝保力","Hao Baoli"],
  "I3ZJqH4l0Tw":["肥福","Feifu"],
  "WdosQpttnlI":["大妈","Da Ma"],
  "DiduYeEfu-c":["孙立新","Sun Lixin","二伯"],
  "X0DLAIM6O8s":["孙立新","Sun Lixin","二伯"],
  "kAkRdSMVBLQ":["徐萌","Xu Meng","盟主"],
  "kLDeMxXRf5w":["侯爷","Hou Ye"],
  "Axu6AL7qcEw":["孙立新","Sun Lixin","二伯"],
  "d4vzmqyX8Bg":["孙立新","Sun Lixin","二伯"],
  "gH9cEcwXW44":["侯玉瑞","Hou Yurui","侯老师"],
  "9-eHZs2VTjI":["孙立新","Sun Lixin","二伯"],
  "9LCPpysQvGw":["侯玉瑞","Hou Yurui","侯老师"],
  "sl1nqmec6Gc":["侯玉瑞","Hou Yurui","侯老师"],
  "P_SvFoGYb3E":["孙立新","Sun Lixin","二伯"],
  "Dc0qyHXeKRc":["马志和","Ma Zhihe","马爷"],
  "uuw0eT1fkSE":["孙立新","Sun Lixin","二伯"],
  "7HjQVmqoFys":["胡桃生","Hu Taosheng","胡大师"],
  "OWitdw0j0S4":["冯怀申","Feng Huaishen","冯大师"],
  "gYtLWDwjOwc":["徐萌","Xu Meng","萌主"],
  "ld_vO-dNHmQ":["侯玉瑞","Hou Yurui","侯老师"],
  "aWOgzwSN5Rk":["马志和","Ma Zhihe","马爷"],
  "kLBSE3DFp3k":["孙立新","Sun Lixin","二伯"],
  "Ik1ASY8R7Mg":["徐萌","Xu Meng","萌主"],
  "SGQ-5nPLGYg":["孙立新","Sun Lixin","二伯"],
  "KIJz3kufUjE":["徐萌","Xu Meng","萌主"],
  "ztVO3kMCPCo":["孙立新","Sun Lixin","二伯"],
  "7pug9s6Dia8":["侯玉瑞","Hou Yurui","侯老师"],
  "5eOiPhPWlRU":["徐萌","Xu Meng","萌主"],
  "wM5IHXMQnhw":["孙立新","Sun Lixin","二伯"],
  "gK8bu-yvzHc":["徐萌","Xu Meng","萌主"],
  "L23fVjRgilw":["刘师","Liu"],
  "aj2g92zwPK8":["徐萌","Xu Meng","萌主"],
  "v-T0-O5IYYo":["胡桃生","Hu Taosheng","胡大师"],
  "Q7hjg9_GYmg":["侯玉瑞","Hou Yurui","侯老师"],
  "kbWCJiuPx0E":["馍法师","Mo Fashi"],
  "DCPXNugmyk8":["徐萌","Xu Meng"],
  "acB6eNH71Bk":["孙立新","Sun Lixin","二伯"],
  "mbstbxyLi64":["孙立新、徐萌","Sun Lixin & Xu Meng","二伯、萌主"],
  "MzgRXjgKA5g":["徐萌","Xu Meng","萌主"],
  "qxJSZyZVrHY":["丁厨","Ding"],
  "6yLdreIBtk4":["宋军","Song Jun"],
  "o6tGK7iqyDY":["常亮","Chang Liang"],
  "Tty1GKgpxGM":["孙立新","Sun Lixin","二伯"],
  "rjnsZO-2-ak":["徐萌","Xu Meng","晚餐大师"],
  "CXlsrmP9rC4":["侯百科","Hou Baike"],
  "Vdl6BY-Eh20":["孙立新","Sun Lixin","二伯"],
  "s4_Z0-qr398":["冯怀申","Feng Huaishen"],
  "oN-XHCryszw":["侯玉瑞","Hou Yurui","侯老师"],
  "RNE3CoKRpCA":["孙立新、徐萌","Sun Lixin & Xu Meng","二伯、萌主"],
  "iuzLjyN4Dg4":["徐萌","Xu Meng","萌主"],
  "Y4vZj-_57S8":["孙立新","Sun Lixin","二伯"],
  "-Toa6bh87x0":["胡桃生","Hu Taosheng","胡大师"],
  "genZWQytOe8":["徐萌","Xu Meng","萌主"],
  "Y9o3ylVCPi8":["马志和","Ma Zhihe","马爷"],
  "dgjHS2eIti8":["马志和","Ma Zhihe","马爷"],
  "D4_0QdgNolM":["侯玉瑞","Hou Yurui","侯老师"],
  "r2B5tU8dzo4":["徐萌","Xu Meng","萌主"],
  "mcgxfeVME2c":["孙立新","Sun Lixin","二伯"],
  "ThrRgoNZL_I":["侯玉瑞","Hou Yurui","侯老师"],
  "h18CcvASg8Q":["芦笛","Lu Di"],
  "dfH8Z27zFPg":["徐萌","Xu Meng","萌主"],
  "2zyn0zXh51g":["徐萌","Xu Meng","萌主"],
  "wuvBSN5aXlA":["丁厨","Ding"],
  "LhuV2UfUNmE":["赵会连","Zhao Huilian"],
  "Sdu_lSSiie4":["金厨","Jin"],
  "ntllsS_vmoQ":["侯玉瑞","Hou Yurui","侯老师"],
  "txfT0Pjq2zs":["马志和","Ma Zhihe","马爷"],
  "5cuiMNSo3Dg":["孙立新","Sun Lixin","二伯"],
  "DEZsdcTLVMY":["金厨","Jin"],
  "fZWBo297uMk":["李党","Li Dang"],
  "hLJV6P6RyZs":["孙立新、徐萌","Sun Lixin & Xu Meng","二伯、萌主"],
  "dwI1TzmGT-8":["丁厨","Ding"],
  "AV6HVcfPTbQ":["赵会连","Zhao Huilian"],
  "SYS2OcRQBCI":["马志和","Ma Zhihe","马爷"],
  "nLFuXzPoOu0":["金厨","Jin"],
  "ckxHflanrPk":["孙立新","Sun Lixin","二伯"],
  "0NHHyyGnm0E":["徐萌","Xu Meng","晚餐大师"],
  "mJzFaN2Zb8o":["丁老师","Ding"],
  "YjJEl27rHGc":["马志和","Ma Zhihe","马爷"],
  "XdWZ8OZ7e6M":["孙立新","Sun Lixin","二伯"],
  "M22HTBln9_0":["马志和","Ma Zhihe","马爷"],
  "dSu3RcS_EmI":["刘帅","Liu Shuai"],
  "Cjz1mp5TCgY":["贾磊","Jia Lei"],
  "eFzMXem7pRY":["侯玉瑞","Hou Yurui","侯老师"],
  "9CJ6Cxde_s0":["孙立新","Sun Lixin","二伯"],
  "JsqguotTmZ4":["赵会连","Zhao Huilian"],
  "a9zF22MUj1c":["徐萌","Xu Meng","晚餐大师"],
  "tPIF0pH8dzc":["侯玉瑞","Hou Yurui","侯老师"],
  "6p4kwOoKGSs":["侯玉瑞","Hou Yurui","侯老师"],
  "RPkVHo88GZA":["侯玉瑞","Hou Yurui","侯老师"],
  "bfo-SHs2IYM":["侯玉瑞","Hou Yurui","侯老师"],
  "K-3zi0JuBpQ":["侯玉瑞","Hou Yurui","侯老师"],
  "L_zaED5p3lU":["侯玉瑞","Hou Yurui","侯老师"],
  "K9Dekmgz5h4":["侯玉瑞","Hou Yurui","侯老师"],
  "YC8T_CbWrvU":["侯玉瑞","Hou Yurui","侯老师"],
  "OhA1SWdtuoA":["徐萌","Xu Meng"],
  "i_hOO2G-apc":["侯玉瑞","Hou Yurui","侯老师"],
  "6mm-RuknFIY":["徐老师","Xu"],
  "t3zZXE1JAo0":["侯玉瑞","Hou Yurui","侯老师"],
  "zGPD4iRdQPs":["徐老师","Xu"],
  "7h8AcEOXRLE":["丁福军","Ding Fujun"],
  "__MTbkI8vNw":["郑秀生、孙立新","Zheng Xiusheng & Sun Lixin","大爷、二伯"],
  "0AYDTzSvnls":["孙立新","Sun Lixin","二伯"],
  "w_Ae-V8AyEw":["孙立新","Sun Lixin","二伯"],
  "TG8ZNB6YKPg":["郑秀生","Zheng Xiusheng","大爷"],
  "t7w49-atqPE":["胡桃生","Hu Taosheng","胡大师"],
  "D4_u2qDXAqM":["郑秀生","Zheng Xiusheng","大爷"],
  "GpQvYkGVgcU":["刘建民","Liu Jianmin","刘老师"],
  "MCnekERMgHU":["刘建民","Liu Jianmin","刘老师"],
  "Oau9Ei7ZxZY":["张新伟","Zhang Xinwei"],
  "7rmDbRguS-k":["郑秀生","Zheng Xiusheng","大爷"],
  "juyAZzo5Z4A":["郑秀生、孙立新","Zheng Xiusheng & Sun Lixin","大爷、二伯"],
  "gI-JRGfUjZs":["徐萌","Xu Meng"],
  "qIxQSAYlv6U":["亮子","Liangzi"],
  "MySMkITPZq4":["郑秀生、大妈","Zheng Xiusheng & Da Ma","大爷、大妈"],
  "xBfHOOU7RiI":["郑秀生","Zheng Xiusheng","大爷"],
  "wj1jcH_USNA":["郑秀生","Zheng Xiusheng","大爷"],
  "J9RDr5biw-g":["孙立新","Sun Lixin","二伯"],
  "nD5QmPy_POQ":["郑秀生","Zheng Xiusheng","大爷"],
  "k_BUKH2xMPE":["梅广明","Mei Guangming","梅师傅"],
  "Jf83DkzFjik":["魏刚强","Wei Gangqiang","刚强"],
  "jaiyl1Cmds0":["郑秀生","Zheng Xiusheng","大爷"],
  "YDO7vtiFAYA":["孙立新","Sun Lixin","二伯"],
  "ji9H45GbJC8":["郑秀生","Zheng Xiusheng","大爷"],
  "C5g24D1-FEs":["杨兵","Yang Bing"],
  "Y7KolMqdsZQ":["孙立新","Sun Lixin","二伯"],
  "cWOaGoVBIWA":["刘建民","Liu Jianmin"],
  "AlKLJnrFa_Y":["孙立新","Sun Lixin","二伯"],
  "MHe4hqYycbA":["孙立新","Sun Lixin","二伯"],
  "oTL1AO-XBMY":["冯小亮","Feng Xiaoliang","冯肉肉"],
  "AhXUsVBc_uo":["郑秀生","Zheng Xiusheng","大爷"],
  "CxVeSP1r840":["孙立新","Sun Lixin","二伯"],
  "zYhDeWNxa_0":["郑秀生","Zheng Xiusheng","大爷"],
  "T3WYy55clgs":["郑秀生、孙立新","Zheng Xiusheng & Sun Lixin","大爷、二伯"],
  "7bdzWAu3VPk":["郑秀生","Zheng Xiusheng","大爷"],
  "K76m-QBEPoY":["孙立新","Sun Lixin","二伯"],
  "o2qJWK_sj3s":["孙立新","Sun Lixin","二伯"],
  "iMqlVJc-dhY":["郑秀生","Zheng Xiusheng","大爷"],
  "mqHXG-BI33Q":["郑秀生","Zheng Xiusheng","大爷"],
  "4LnrpnX7pWo":["孙立新","Sun Lixin","二伯"],
  "W4NT46UVeSo":["孙立新","Sun Lixin","二伯"],
  "zRvtA0Hqzpc":["史中占","Shi Zhongzhan"],
  "t2ybQd_0mgk":["四弟","Si Di"],
  "DZJ9HStdLk8":["郑秀生","Zheng Xiusheng","大爷"],
  "TxfiUieKrm4":["郑秀生","Zheng Xiusheng","大爷"],
  "Zt6ARLXgzwA":["魏刚强、杨兵","Wei Gangqiang & Yang Bing"],
  "rDPlZTBzP-M":["孙立新","Sun Lixin","二伯"],
  "Zs5QwiL0YOY":["郑秀生","Zheng Xiusheng","大爷"],
  "BIxjLqBrH8A":["孙立新","Sun Lixin","二伯"],
  "lffLyvf2HsI":["魏刚强","Wei Gangqiang","小魏师傅"],
  "ELlHNUTYOxE":["孙立新","Sun Lixin","二伯"],
  "pOFaEChAzBM":["元国师傅","Yuanguo"],
  "CULo4nUgrP0":["杨兵","Yang Bing"],
  "rUs2d_SKmgM":["冯小亮","Feng Xiaoliang","冯肉肉"],
  "kkDMedK6B1k":["孙立新","Sun Lixin","二伯"],
  "44m3d8HeKqg":["郑秀生","Zheng Xiusheng","大爷"],
  "2-bexVlEXxg":["郑秀生、孙立新","Zheng Xiusheng & Sun Lixin","大爷、二伯"],
  "RGOnbsVqfiU":["冯小亮","Feng Xiaoliang","冯肉肉"],
  "0yU12JYTPY0":["孙立新","Sun Lixin","二伯"],
  "b2o_WEuktbM":["孙立新","Sun Lixin","二伯"],
  "e2592QD24pg":["郑秀生","Zheng Xiusheng","大爷"],
  "E0yTmVx4j8o":["隋坡","Sui Po"],
  "vU7hmK1eQQg":["郑秀生","Zheng Xiusheng","大爷"],
  "248xwUT6QEg":["郑秀生","Zheng Xiusheng","大爷"],
  "lVq8-9W7WhU":["郑秀生","Zheng Xiusheng","大爷"],
  "OtebqOG_BYk":["杨兵","Yang Bing"],
  "RRgDVvskHIM":["魏刚强","Wei Gangqiang","小魏师傅"],
  "-duq0FIfowk":["隋坡","Sui Po"],
  "7KL0DRKuKm8":["郑秀生","Zheng Xiusheng","大爷"],
  "478_IKg9ISc":["冯小亮","Feng Xiaoliang","小亮师傅"],
  "G4CBtbGBy8Q":["孙立新","Sun Lixin","二伯"],
  "hgN4RnKhH1E":["郑秀生、孙立新","Zheng Xiusheng & Sun Lixin","大爷、二伯"],
  "N4aolRJ-LxA":["孙立新","Sun Lixin","二伯"],
  "Mx7rSbsE3-s":["隋坡","Sui Po"],
  "GJH4nGlZcnI":["郑秀生","Zheng Xiusheng","大爷"],
  "GO-30usPuQU":["隋坡","Sui Po"],
  "q2SHY1RBcl4":["孙立新","Sun Lixin","二伯"],
  "xXVPqDovdcc":["郑秀生","Zheng Xiusheng","大爷"],
  "x64DnBAef0Y":["魏刚强","Wei Gangqiang","小魏师傅"],
  "EPgZcyqO_mI":["魏刚强","Wei Gangqiang","小魏师傅"],
  "qkNhxqsPWZ4":["隋坡","Sui Po"],
  "4aCrwDtTlfo":["隋坡","Sui Po"],
  "K5J5zD7rs2g":["魏刚强","Wei Gangqiang","小魏师傅"],
  "IKCLukES7-s":["孙立新","Sun Lixin","二伯"],
  "dugcZPi6VGE":["郑秀生","Zheng Xiusheng","大爷"],
  "38YCGhR42BU":["郑秀生","Zheng Xiusheng","大爷"],
  "gX5KsCIcloc":["郑秀生","Zheng Xiusheng","大爷"],
  "Tgf3OzLID2o":["隋坡","Sui Po"],
  "P-N0x8sJ9Ig":["冯小亮","Feng Xiaoliang","冯肉肉"],
  "RT9tmSnpziI":["隋坡","Sui Po","隋师傅"],
  "uFizmfmLkaw":["孙立新","Sun Lixin","二伯"],
  "1ZQaWTyra2E":["郑秀生","Zheng Xiusheng","大爷"],
  "j3djtbkLcHA":["杨兵","Yang Bing"],
  "u0Jjk9RAdgQ":["孙立新","Sun Lixin","二伯"],
  "oKqSZtRm0NM":["魏刚强","Wei Gangqiang","小魏师傅"],
  "ngBCZxri3-s":["郑秀生","Zheng Xiusheng","大爷"],
  "dAtfRRDv5K0":["杨兵","Yang Bing"],
  "Mlcc3edREa0":["冯小亮","Feng Xiaoliang","冯肉肉"],
  "Tt959-hPKh0":["孙立新","Sun Lixin","二伯"],
  "qDKmbwiCmNE":["魏刚强","Wei Gangqiang","小魏师傅"],
  "K95brJD1fns":["郑秀生","Zheng Xiusheng","大爷"],
  "MILPPXQ_JCk":["孙立新","Sun Lixin","二伯"],
  "kvLep5XDwcE":["杨兵","Yang Bing"],
  "nqHMWAbLldU":["杨兵","Yang Bing"],
  "kTrz1ByMTeU":["孙立新","Sun Lixin","二伯"],
  "jF3bthfjbRQ":["郑秀生","Zheng Xiusheng","大爷"],
  "ri1ovCTCkVI":["大师姐","Da Shijie"],
  "oWu0k8YrHDY":["小亮","Xiao Liang"],
  "XIFhuncNUQk":["孙立新","Sun Lixin","二伯"],
  "-gBr0T4HXzk":["郑秀生","Zheng Xiusheng","大爷"],
  "tev7R7qtpEk":["冯小亮","Feng Xiaoliang","老冯"],
  "04C3ll-BaEw":["大师姐","Da Shijie"],
  "ThRKmNs8UK4":["孙立新、大师姐","Sun Lixin & Da Shijie","二伯、大师姐"],
  "DcpbK5BffQc":["王志强","Wang Zhiqiang","大大爷"],
  "bqKiCta9Yr0":["四民","Simin"],
  "SyJ9J4WKFkI":["李师傅","Li"],
  "7ScEUrKunjY":["王志强","Wang Zhiqiang","大大爷"],
  "5AvjaNFSvP0":["大师姐","Da Shijie"],
  "8cVmzTx_jeI":["郑秀生","Zheng Xiusheng","大爷"],
  "aqsjcXLtvIE":["杨兵","Yang Bing"],
  "whZFfKtkrzM":["魏刚强","Wei Gangqiang","刚强"],
  "e5RWjsJP3Ng":["孙立新","Sun Lixin","二伯"],
  "0RY7dX4iXKA":["郑秀生","Zheng Xiusheng","大爷"],
  "-q4dKbHWbfw":["宋军","Song Jun"],
  "IljXmwSD2TQ":["大师姐","Da Shijie"],
  "kpA7rFpNE7Q":["郑秀生","Zheng Xiusheng","大爷"],
  "8bXzEg8RZ8I":["孙立新","Sun Lixin","二伯"],
  "J3Hfyjeaxpk":["郑秀生、孙立新","Zheng Xiusheng & Sun Lixin","大爷、二伯"],
  "Ope_ow82QKU":["孙立新","Sun Lixin","二伯"],
  "lBbFpfyAV7M":["小焦师傅","Xiao Jiao"],
  "_ybXYdvgTME":["孙立新","Sun Lixin","二伯"],
  "VqpRL_s-HEU":["魏刚强","Wei Gangqiang"],
  "gWEh87L7T5M":["王志强","Wang Zhiqiang","大大爷"],
  "v3nZmhE-zbQ":["孙立新","Sun Lixin","二伯"],
  "d_FmTf3cv-k":["大师姐","Da Shijie"],
  "0d8LFALXv_U":["郑秀生","Zheng Xiusheng","大爷"],
  "GNM98pBx_m0":["王志强","Wang Zhiqiang","大大爷"],
  "tce5vWlXGa8":["孙立新","Sun Lixin","二伯"],
  "zAUAGep3PcQ":["黄国辉","Huang Guohui"],
  "wfnlqd1neAI":["郑秀生","Zheng Xiusheng","大爷"],
  "p14_3HovbyI":["孙立新","Sun Lixin","二伯"],
  "32Gf4DAnpJg":["大师姐","Da Shijie"],
  "YrK7oHWjHD4":["小焦","Xiao Jiao"],
  "VgXbZspMnd8":["郑秀生","Zheng Xiusheng","大爷"],
  "NF30CVGHYAQ":["隋坡","Sui Po"],
  "BdAlZDLRk5o":["冯小亮","Feng Xiaoliang","老冯"],
  "oDoQrjTkD9M":["魏刚强","Wei Gangqiang","小魏"],
  "jRSjhCewH3Y":["孙立新","Sun Lixin","二伯"],
  "1K495_8FTy8":["孙立新","Sun Lixin","二伯"],
  "4-unNNxyOd0":["郑秀生","Zheng Xiusheng","大爷"],
  "4r-HsmBhoFE":["郑秀生","Zheng Xiusheng","大爷"],
  "udVWvKrKBa0":["郑秀生","Zheng Xiusheng","大爷"],
  "FAH1mCZNRIg":["孙立新","Sun Lixin","二伯"],
  "1ZYCZAa30Bc":["郑秀生","Zheng Xiusheng","大爷"],
  "iCFTNH4MlAg":["孙立新","Sun Lixin","二伯"],
  "pF0W66WuYFg":["郑秀生","Zheng Xiusheng","大爷"],
  "S169ctV_Dvc":["郑秀生","Zheng Xiusheng","大爷"],
  "uomoUkMCGQQ":["孙立新","Sun Lixin","二伯"],
  "8-p6cq6s8Ts":["郑秀生","Zheng Xiusheng","大爷"],
  "9jGg8lsGlfY":["孙立新","Sun Lixin","二伯"],
  "Rev4LJsvpfo":["郑秀生","Zheng Xiusheng","大爷"],
  "OHAE8fGxonQ":["孙立新","Sun Lixin","二伯"],
  "fUZ3AynK0Wg":["郑秀生","Zheng Xiusheng","大爷"],
  "ccHSTTEaqoM":["邓宏印","Deng Hongyin"],
  "elLmU66TU-A":["孙立新","Sun Lixin","二伯"],
  "1iVyvqEiuKU":["冯小亮","Feng Xiaoliang","老冯"],
  "fG9boBo9OQg":["郑秀生","Zheng Xiusheng","大爷"],
  "D6XF8uxwwJg":["孙立新","Sun Lixin","二伯"],
  "SVCxFu7ID1g":["武剑利、孙立新","Wu Jianli & Sun Lixin","三叔、二伯"],
  "WeZDxAtxixA":["冯小亮","Feng Xiaoliang","老冯"],
  "8kBl5KVoDYw":["孙立新","Sun Lixin","二伯"],
  "wnOCSeWBBGo":["郑秀生","Zheng Xiusheng","大爷"],
  "6H-2KjVMW9k":["武剑利","Wu Jianli","三叔"],
  "085dZmraG4M":["郑秀生","Zheng Xiusheng","大爷"],
  "ReVmNjJTT9U":["孙立新","Sun Lixin","二伯"],
  "CvU8cmkxOUA":["孙立新","Sun Lixin","二伯"],
  "eZqg2C8wsoI":["孙立新","Sun Lixin","二伯"],
  "UvNSfrE3LbM":["郑秀生","Zheng Xiusheng","大爷"],
  "9EEI9DWwlqs":["小东北","Xiao Dongbei"],
  "N2CtbhIhn_s":["隋坡","Sui Po","隋师傅"],
  "Dal0VbnlPDM":["武剑利","Wu Jianli","三叔"],
  "tb0h3GJ4ciY":["武剑利","Wu Jianli","三叔"],
  "mysEwCOC5X4":["冯小亮","Feng Xiaoliang","老冯"],
  "OzOG0MFRo4E":["孙立新","Sun Lixin","二伯"],
  "NmG6KB5NQ4o":["郑秀生","Zheng Xiusheng","大爷"],
  "xTlNLLaaKh4":["邓宏印","Deng Hongyin","小邓"],
  "CQLXxubpG6E":["郑秀生","Zheng Xiusheng","大爷"],
  "kBKnBO5DUU8":["孙立新","Sun Lixin","二伯"],
  "PeIY_FTyhIA":["魏刚强、欢子","Wei Gangqiang & Huanzi","小魏、欢子"],
  "S8qoSgpqUeg":["阿宝师","Abao"],
  "mw6H9ZHRobw":["邓宏印","Deng Hongyin","小邓"],
  "Wwf2YTksLNk":["隋坡","Sui Po"],
  "dArKxzPxRog":["武剑利","Wu Jianli","三叔"],
  "UvZvLK7X7jg":["小焦、武剑利","Xiao Jiao & Wu Jianli","小焦、三叔"],
  "jIkbeSEs_YA":["武剑利","Wu Jianli","三叔"],
  "Qm5aDAN2Cmo":["郑秀生","Zheng Xiusheng","大爷"],
  "GazZX8648KA":["孙立新","Sun Lixin","二伯"],
  "be5Ln2tfYMU":["郑秀生、孙立新、武剑利","Zheng Xiusheng, Sun Lixin & Wu Jianli","大爷、二伯、三叔"],
  "uMpS86rHhFo":["隋坡","Sui Po"],
  "Dz1VF664Ogo":["郑秀生","Zheng Xiusheng","大爷"],
  "108YqrjQ17I":["孙立新","Sun Lixin","二伯"],
  "hAeH8SEyIiY":["隋坡","Sui Po"],
  "R_dkfXobixE":["孙立新","Sun Lixin","二伯"],
  "poPq8TUylNc":["郑秀生","Zheng Xiusheng","大爷"],
  "TyHP0vlzZUI":["邓宏印","Deng Hongyin"],
  "pgQFKHj_ZiA":["武剑利","Wu Jianli","三叔"],
  "M6y8HFjSIy0":["小焦师傅","Xiao Jiao"],
  "PotvfmSm4Xc":["孙立新","Sun Lixin","二伯"],
  "yqwE6zO-hUA":["孙立新","Sun Lixin","二伯"],
  "xbNYZ8gWWco":["郑秀生","Zheng Xiusheng","大爷"],
  "dF95aD8AMPw":["武剑利","Wu Jianli","三叔"],
  "U1e42yivylo":["冯小亮、武剑利","Feng Xiaoliang & Wu Jianli","老冯、三叔"],
  "OOfb2rQAuEU":["郑秀生","Zheng Xiusheng","大爷"],
  "QYSplJVuxVo":["武剑利","Wu Jianli","三叔"],
  "H2jN-HhbRTI":["郑秀生","Zheng Xiusheng","大爷"],
  "Q24pqe4X5L4":["冯小亮","Feng Xiaoliang","老冯"],
  "CZjyHCgLQco":["孙立新","Sun Lixin","二伯"],
  "B7mGZeQwNHo":["隋坡","Sui Po"],
  "VlFDKEE1hwc":["郑秀生","Zheng Xiusheng","大爷"],
  "CBobkCtVtKU":["武剑利","Wu Jianli","三叔"],
  "QHQB-GNjcLA":["隋坡","Sui Po"],
  "jTImkHK-l3I":["郑秀生","Zheng Xiusheng","大爷"],
  "7GGLE9yHHzA":["孙立新","Sun Lixin","二伯"],
  "acyrPKT4f8Y":["武剑利","Wu Jianli","三叔"],
  "4WUAPRoorcI":["郑秀生","Zheng Xiusheng","大爷"],
  "Pn0PyUe5tx8":["郑秀生","Zheng Xiusheng","大爷"],
  "HD3s_AyY7Ug":["隋坡","Sui Po"],
  "vfe0rreAEFw":["孙立新","Sun Lixin","二伯"],
  "mYhbY1UQ-Zw":["郑秀生","Zheng Xiusheng","大爷"],
  "Yq9vduSCgNM":["孙立新","Sun Lixin","二伯"],
  "DkC42AlLKn0":["郑秀生","Zheng Xiusheng","大爷"],
  "6CHFIu5OBYY":["武剑利","Wu Jianli","三叔"],
  "4XPxKa5czg8":["武剑利","Wu Jianli","三叔"],
  "3O6cx9IKKzk":["孙立新","Sun Lixin","二伯"],
  "Tr8_fnZgeAU":["郑秀生","Zheng Xiusheng","大爷"],
  "Ap6fAd6PFEo":["郑秀生","Zheng Xiusheng","大爷"],
  "4_MC2BxaG8E":["武剑利","Wu Jianli","三叔"],
  "fV9QuJOh0gw":["武剑利","Wu Jianli","三叔"],
  "gqN5GB4xdqI":["郑秀生","Zheng Xiusheng","大爷"],
  "rcXXZNjZz3I":["郑秀生","Zheng Xiusheng","大爷"],
  "C6E0p0cF5NI":["隋坡","Sui Po"],
  "u5Ddvkq8qxM":["孙立新","Sun Lixin","二伯"],
  "nVbgE569zVg":["孙立新","Sun Lixin","二伯"],
  "GFKKOHHUjGg":["孙立新","Sun Lixin","二伯"],
  "8d2F9vBASxo":["孙立新","Sun Lixin","二伯"],
  "n4gBdGRfBGY":["孙立新","Sun Lixin","二伯"],
  "jdEkQ9w7iZU":["武剑利","Wu Jianli","三叔"],
  "vs98GFHlXVg":["郑秀生","Zheng Xiusheng","大爷"],
  "BV16ofXBcEs1":["井听听","Jing Tingting"],
  "BV1j3pQzjE9g":["安秋金","An Qiujin"],
  "BV1ccwpebERG":["徐萌","Xu Meng","萌主"],
  "BV1Tf4y1q7gW":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1kV411U7Bh":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1754y1U7Mq":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1qK4y1v7Zj":["孙立新","Sun Lixin","二伯"],
  "BV1jA411Y7uf":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1C5411a7mQ":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1sT4y1j7m3":["郑秀生","Zheng Xiusheng","大爷"],
  "BV17z4y1Q71Y":["郑秀生","Zheng Xiusheng","大爷"],
  "BV16V411B79k":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1th411o7UT":["孙立新","Sun Lixin","二伯"],
  "BV1za4y1h76z":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1pz4y1D7vD":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1VA411e7ez":["孙立新","Sun Lixin","二伯"],
  "BV1qz4y1D76J":["安拔拔","An Baba"],
  "BV1zD4y1Q7V8":["安大厨","An"],
  "BV1rK4y147dg":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1XA411i7a5":["孙立新","Sun Lixin","二伯"],
  "BV19v411B7K2":["孙立新","Sun Lixin","二伯"],
  "BV1Vg4y1v7Yu":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1Et4y197hN":["郑秀生","Zheng Xiusheng","大爷"],
  "BV1Bf4y1y73d":["孙立新","Sun Lixin","二伯"],
  "BV1h54y1D7Bp":["孙立新","Sun Lixin","二伯"],
  "wb-JhTub7xOm":["孙立新","Sun Lixin","二伯"],
  "wb-I9YRiFrHj":["孙立新","Sun Lixin","二伯"],
  "wb-IBD0hwJdF":["郑秀生","Zheng Xiusheng","大爷"],
  "wb-K76tvaC77":["郑秀生","Zheng Xiusheng","大爷"],
  "sub-5WSlQqghCKY":["孔老、武剑利","Kong & Wu Jianli","孔老、三叔"],
  "sub--PIiY48tA2Y":["武剑利","Wu Jianli","三叔"]
}
