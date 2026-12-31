// Each edition is [recipe ID, Chinese subtitle, English subtitle, optional Bilibili duration in seconds]. Linked platforms share one ID.
const VERSIONS = [
  {name:["红烧肉","Red-Braised Pork Belly"], aliases:"紅燒肉 hongshaorou hong shao rou braised pork belly", editions:[
    ["LEGbkmB8s8k","唐山做法，先压肉再加八带鱼","Tangshan style, pork first and octopus second",367],
    ["--LrrJiVBE4","香料包焖35分钟，大火收汁","35-minute spiced braise, then reduce",510],
    ["h8RbEHn1UEs","桂花红烧肉配山楂汁松鼠桂鱼","Osmanthus pork and hawthorn-glazed fish",670],
    ["VwdacN0z6l8","蜜饯金桔、青笋和萝卜垫底","Candied kumquats, celtuce and radish",425],
    ["mQWCk12V2MY","压22分钟，再加青蒜小米辣炒","Pressure-braise, then fry with green garlic",541],
    ["oaYjZj2cGr0","鲍鱼单独压，肉用葱姜垫底","Abalone cooked separately, pork on aromatics",555],
    ["44oKw1AswBc","山楂、西瓜皮、梨和苹果同烧","Hawthorn, watermelon rind, pear and apple",496],
    ["VMWr-GkiamM","毛氏做法，不加酱油，慢炖两小时","Mao style, two-hour simmer without soy sauce",769],
    ["NypR05ltjW8","加茶树菇，八爪鱼用肉汁另压","Tea tree mushrooms, octopus cooked separately",654],
    ["SP4ikIjmJM4","砂锅炖一小时，两次撇油","One-hour clay-pot braise, skimmed twice",629],
    ["MySMkITPZq4","大爷炖煮和大妈高压锅做法对比","Cook-off · stovetop vs. pressure cooker",906],
    ["8kBl5KVoDYw","五花肉配拍裂的樱桃萝卜","Pork belly with lightly cracked red radishes"],
    ["vs98GFHlXVg","大爷的酱香软糯家常版","Chef Zheng’s tender home-style pork braise"],
    ["BV1Tf4y1q7gW","大爷家常做法，B站重剪版","Chef Zheng’s home recipe · Bilibili recut"],
    ["BV1th411o7UT","二伯入口即化的做法，B站短版","Chef Sun’s melting pork · Bilibili short"]
  ]},
  {name:["香辣猪蹄","Spicy Pork Trotters"], aliases:"香辣豬蹄 xianglazhuti", editions:[
    ["hBE12wsl2Tc","高压锅焖，青蒜点缀","Pressure-cooked, topped with green garlic",254],
    ["oTL1AO-XBMY","红曲米上色，豆瓣酱增香","Red yeast rice and doubanjiang",394]
  ]},
  {name:["烧羊肉","Crisp Braised Lamb"], aliases:"燒羊肉 shaoyangrou", editions:[
    ["-ZGra58CNM0","黄酱配老汤炖，最后炸酥","Soybean paste braise with a crisp finish",375],
    ["2EA1uP-3_Z4","炸至皮酥，蘸现焙花椒盐","Crisp lamb with toasted Sichuan pepper salt",498]
  ]},
  {name:["炙子烤肉","Beijing Griddle Barbecue"], aliases:"zhizikaorou", editions:[
    ["AnggK-7GLpQ","花椒水腌羊肉，先炙葱片","Peppercorn marinade, scallions grilled first",431],
    ["mci2wKuCDU0","平底锅烤，大葱分两次放","Skillet method with scallions added twice",312],
    ["4_MC2BxaG8E","烤肉季招牌，选肥中带瘦的羊肉","Kaorou Ji’s signature marbled lamb"]
  ]},
  {name:["白切鸡","White-Cut Poached Chicken"], aliases:"白切雞 baiqieji", editions:[
    ["PGBH-yDsTR8","白切鸡和香菇蒸鸡两种做法","Poached chicken and shiitake-steamed chicken",448],
    ["tkKORKF-g-g","沙姜腌鸡，配两种蘸汁","Sand ginger rub and two dipping sauces",568]
  ]},
  {name:["石锅豆腐","Stone-Pot Tofu"], aliases:"石鍋豆腐 shiguodoufu", editions:[
    ["BWl1c8Hy9ls","手掰豆腐，海米同蒸","Hand-torn tofu steamed with dried shrimp",290],
    ["AslY-5omfPU","芝麻酱、花生酱、黄豆酱同炖","Sesame, peanut and soybean pastes",486]
  ]},
  {name:["臭鳜鱼","Fermented Mandarin Fish"], aliases:"臭鱖魚 chouguiyu", editions:[
    ["aLyOvLuyH-E","五花肉、香菇丁和笋丁同烧","Braised with pork, shiitake and bamboo",488],
    ["dV-maUnMQwU","臭豆腐腌鱼，紫苏泡椒增香","Stinky tofu marinade, perilla and chiles",877]
  ]},
  {name:["扬州炒饭","Yangzhou Fried Rice"], aliases:"揚州炒飯 yangzhouchaofan", editions:[
    ["6pWP6cy8BZI","蛋黄拌饭，淋鸡汤","Yolk-coated rice with chicken broth",483],
    ["BV1si4y1V7H1","多配料家常版","Home-style rice with plenty of mix-ins"]
  ]},
  {name:["沙琪玛","Sachima"], aliases:"沙琪瑪 shaqima", editions:[
    ["2AekUU8CL8w","橙汁熬麦芽糖浆，加金桔粒","Orange maltose syrup with diced kumquat",701],
    ["7ScEUrKunjY","全蛋和面，蜂蜜熬糖浆","All-egg dough with honey syrup",384]
  ]},
  {name:["刀削面","Knife-Shaved Noodles"], aliases:"刀削麵 daoxiaomian", editions:[
    ["DmAmTIHuOxE","柳叶形面片配山西过油肉","Willow-leaf noodles with Shanxi pork",830],
    ["dLCOs8NDROo","五香猪肉臊子慢炖25分钟","Five-spice minced pork simmered 25 minutes",601]
  ]},
  {name:["酱爆鸡丁","Diced Chicken in Bean Sauce"], aliases:"醬爆雞丁 jiangbaojiding", editions:[
    ["j2d0ZWCTGoI","同和居做法，糖色配黄豆酱","Tongheju’s caramel and soybean paste",350],
    ["W0oYFBG-FNs","萃华楼做法，姜汁配黄酱","Cuihualou’s ginger juice and soybean paste",309],
    ["kYgkRNVqnxs","学堂详解鸡腿去骨、上浆","Deboning and coating chicken thighs"]
  ]},
  {name:["羊肉饺子","Lamb Dumplings"], aliases:"羊肉餃子 yangroujiaozi", editions:[
    ["3eeIz7PoRRw","羊腰窝肉拌八角葱油","Lamb flank with star anise and scallion oil",341],
    ["dugcZPi6VGE","羊后腿肉配手切白菜","Lamb leg with hand-cut napa cabbage",472]
  ]},
  {name:["糖醋排骨","Sweet and Sour Pork Ribs"], aliases:"tangcupaigu sweet and sour ribs sweet & sour ribs sweet & sour pork ribs", editions:[
    ["1xNAUaDDCGU","先炖再挂糊，分两次炸","Braised, battered and twice-fried",584],
    ["b9LmxWNNltc","话梅腌一小时，空气炸锅烤","One-hour plum marinade, then air-fried",412],
    ["kKGoeBkxcoc","话梅冰糖同炖50分钟","50-minute braise with plums and rock sugar"],
    ["qXH_6_KrrAs","先炸后炖10分钟，分次加醋","10-minute braise with vinegar added twice",455],
    ["mysEwCOC5X4","冯氏蒜香版，糖醋三比二","Feng’s garlic ribs, 3:2 sugar to vinegar"]
  ]},
  {name:["孜然羊肉","Cumin Lamb"], aliases:"ziranyangrou", editions:[
    ["Gs-3EIYsG0w","羊腿肉切片，孜然现焙现碾","Sliced lamb leg with freshly toasted cumin",564],
    ["SYf3Wx9GW8w","羊肉丁拌芝麻，复炸再炒","Sesame-coated cubes, twice-fried then tossed",408],
    ["BdAlZDLRk5o","鲜姜汁腌羊肉粒，香菜梗入锅","Fresh ginger marinade and cilantro stems",470]
  ]},
  {name:["宫保虾球","Kung Pao Prawns"], aliases:"宮保蝦球 gongbaoxiaqiu kung pao shrimp", editions:[
    ["X_dRuCDdpjY","虾球复炸，碗芡分两次下","Twice-fried shrimp, sauce added in two stages",616],
    ["o2qJWK_sj3s","米醋配饺子醋，酱汁按克称","Two-vinegar sauce measured in grams"]
  ]},
  {name:["疙瘩汤","Dough Drop Soup"], aliases:"疙瘩湯 gedatang", editions:[
    ["hIOHFSY0Ycw","滴水搅面疙瘩，淋热花椒油","Water added drop by drop, hot peppercorn oil",413],
    ["DkC42AlLKn0","大爷的番茄菠菜鸡蛋汤底","Chef Zheng’s tomato, spinach and egg broth"]
  ]},
  {name:["盐焗鲍鱼","Salt-Baked Abalone"], aliases:"鹽焗鮑魚 yanjubaoyu", editions:[
    ["_Hc6D3Qsp8U","砂锅铺粗盐，带壳焗8分钟","8 minutes in the shell over coarse salt",253],
    ["AoTH20041HA","焖后再烤，配蒜香面包","Braised then baked, served with garlic toast",708]
  ]},
  {name:["香酥鸡","Crispy Spiced Chicken"], aliases:"香酥雞 xiangsuji crispy chicken", editions:[
    ["SBL3YQRC1HA","整鸡去骨，抹马蹄冬笋馅","Boned chicken with water chestnut and bamboo",444],
    ["yonhqq8HtXc","童子鸡先炸后蒸，再复炸","Young chicken, fried, steamed and fried again",399],
    ["aBaKcpYXgm0","鸡腿先炖，再裹玉米粉复炸","Braised legs in a double-fried corn crust",484]
  ]},
  {name:["猪肉炖粉条","Pork and Glass Noodle Stew"], aliases:"豬肉燉粉條 zhuroudunfentiao", editions:[
    ["Io7kWKR4SVA","山楂炖五花，粉条后下","Hawthorn-braised pork, noodles added last",609],
    ["o6tGK7iqyDY","柠檬炖五花，配豆角干","Pork belly with lemon and dried green beans",340]
  ]},
  {name:["清炖牛肉","Clear-Broth Beef Stew"], aliases:"清燉牛肉 qingdunniurou", editions:[
    ["1gCsr_CwYmU","牛肋肉配山药、胡萝卜","Beef rib meat with Chinese yam and carrots",426],
    ["mcgxfeVME2c","蛋清澄清汤汁，冬瓜收尾","Egg-white clarified broth with winter melon",611]
  ]},
  {name:["葱烧海参","Scallion-Braised Sea Cucumber"], aliases:"蔥燒海參 congshaohaishen", editions:[
    ["nntdfAg1if8","葱段先炸再蒸，海参慢煨10分钟","Fried then steamed scallions, 10-minute braise",782],
    ["-Toa6bh87x0","葱香白汤煨20分钟","20-minute braise in milky scallion stock",979],
    ["Ope_ow82QKU","二伯用炸葱泡水代替高汤","Chef Sun uses scallion water for stock",418],
    ["fV9QuJOh0gw","葱段先炸后蒸，糖多不显甜","Fried then steamed scallions, subtle sweetness"]
  ]},
  {name:["土豆炖牛肉","Beef and Potato Stew"], aliases:"土豆燉牛肉 tudoudunniurou", editions:[
    ["k2AlIU2Vavk","沙葱牛骨同炖，咖喱块收汁","Wild onion and beef bones, curry to finish",562],
    ["5Oki_9G8obs","土豆先煸黄，再单用牛肉汤烧","Browned potatoes braised separately in broth",355]
  ]},
  {name:["五仁月饼","Five-Nut Mooncakes"], aliases:"五仁月餅 wurenyuebing", editions:[
    ["aT-5iomrlK8","玫瑰冰肉馅，大小两种规格","Rose and candied pork filling in two sizes",471],
    ["04C3ll-BaEw","白豆沙拌馅，皮馅各半","White bean paste, equal crust and filling"]
  ]},
  {name:["西湖醋鱼","West Lake Fish in Vinegar Sauce"], aliases:"西湖醋魚 xihucuyu", editions:[
    ["2PxJjbdWecQ","杜师爷用镇江香醋、藕粉勾汁","Chef Du’s Zhenjiang vinegar and lotus starch",1278],
    ["j7ZW8Qfm8uk","草鱼无油煮，玉米淀粉勾汁","Oil-free poached carp with cornstarch glaze",453]
  ]},
  {name:["熘肝尖","Stir-Fried Pork Liver"], aliases:"liuganjian", editions:[
    ["_BhvZmu_WAw","玉兰片配木耳，香菜梗收尾","Bamboo shoots, wood ears and cilantro stems",855],
    ["1TxRp4Jnhi0","青笋借余温烫熟，碗汁分两次下","Celtuce cooked off heat, sauce added twice",397],
    ["Jf83DkzFjik","柳叶薄片，葱油和醋收尾","Thin slices with scallion oil and vinegar"]
  ]},
  {name:["九转大肠","Nine-Turn Braised Pork Intestines"], aliases:"九轉大腸 jiuzhuandachang", editions:[
    ["mi0a-o9W2QU","程大师新派做法，山药填馅","Chef Cheng’s Chinese yam filling",537],
    ["VqpRL_s-HEU","传统套肠，肉桂粉提香","Traditional layered casing with cinnamon",624]
  ]},
  {name:["麻酱凉面","Cold Sesame Noodles"], aliases:"麻醬涼麵 majiangliangmian cold sesame noodles", editions:[
    ["D2RX1-Xd2Mg","川味先蒸后煮，撒芝麻盐","Sichuan style with toasted sesame salt",676],
    ["euYcPE71vzk","二八酱调汁，配花椒炸酱油","Sesame-peanut paste with peppercorn soy",402]
  ]},
  {name:["啫啫鸡煲","Sizzling Chicken Clay Pot"], aliases:"啫啫雞煲 zhezhejibao", editions:[
    ["dYk5QUHtr0E","先煸无骨鸡腿，再下鲜鲍鱼","Sear boneless thighs before adding abalone",502],
    ["Z8Rb3j2QJuA","欧老师调酱，详解南北用量","Chef Ou’s sauce ratios for north and south",430],
    ["j750lbydUtA","鲜沙姜洋葱各半，沙茶酱调汁","Sand ginger, onion and shacha sauce"]
  ]},
  {name:["烤鸡翅","Roasted Chicken Wings"], aliases:"烤雞翅 kaojichi", editions:[
    ["48qp32flKlU","红糖腌翅，裹粉空气炸","Brown sugar marinade and air-fried crust",318],
    ["WeZDxAtxixA","老冯的孜然干腌烤全翅","Chef Feng’s cumin-rubbed whole wings"]
  ]},
  {name:["油焖大虾","Oil-Braised Prawns"], aliases:"油燜大蝦 youmendaxia oil braised shrimp", editions:[
    ["5e30mwnE2Eo","厨师对决，虾盛出后再收汁","Cook-off · reduce again after lifting prawns",1040],
    ["xVDZ7G6oTbg","郝师娘小火煎出虾油","Mrs. Hao’s slow sear to release prawn oil",492],
    ["__MTbkI8vNw","杨倩与大爷二伯同灶","Yang Qian cooks with Chefs Zheng and Sun",1037],
    ["cWOaGoVBIWA","鲁菜手法，现炸葱椒油","Shandong scallion and Sichuan pepper oil",474],
    ["OCvXHVAzuv4","家常油焖，虾肉鲜嫩","Home-style braise for tender prawns"]
  ]},
  {name:["干炒牛河","Beef Chow Fun"], aliases:"幹炒牛河 ganchaoniuhe", editions:[
    ["RToKejePRJ8","空气炸锅分三段烤","Three-stage air fryer method",247],
    ["108YqrjQ17I","家用灶炒出干香锅气","Wok hei on a home stove"]
  ]},
  {name:["葱爆羊肉","Scallion Lamb Stir-Fry"], aliases:"蔥爆羊肉 congbaoyangrou lamb stir-fried with scallions", editions:[
    ["gjUJuDtxcA4","羊后腿切柳叶片","Lamb leg cut into willow-leaf slices",884],
    ["r7Pb6sxQ0jg","八两肉配二两半葱","400 g lamb to 125 g scallions",283],
    ["M22HTBln9_0","蒜末入锅，蒜片收尾","Minced garlic first, sliced garlic to finish",681],
    ["DmafXVqOTnw","老北京去膻手法","Old Beijing tips for taming gamey flavors"]
  ]},
  {name:["蒜香排骨","Garlic Pork Ribs"], aliases:"suanxiangpaigu", editions:[
    ["RUb7aCG3udc","蒜末加蒜粉，空气炸烤","Air-fried with fresh and powdered garlic",287],
    ["9CUgLtwZ1g4","蔬菜汁腌制，复炸拌金蒜","Vegetable marinade and crisp fried garlic",433]
  ]},
  {name:["干炸里脊","Crispy Dry-Fried Pork Loin"], aliases:"幹炸裏脊 ganzhaliji", editions:[
    ["zg1vuihEfDk","厚片挂蛋黄玉米淀粉糊","Thick slices in yolk and cornstarch batter",395],
    ["O4E-oXgFG2M","菱形肉块裹红薯淀粉","Diamond cuts with a sweet potato starch crust",517]
  ]},
  {name:["软炸里脊","Tender Battered Pork Loin"], aliases:"軟炸裏脊 ruanzhaliji", editions:[
    ["GqhXxzdwzTU","十字花刀配蒜香甜面酱","Crosshatched pork with garlicky wheat paste",429],
    ["8Rx1Q7Qa4_w","五个蛋清打糊，蘸花椒盐","Whipped egg whites and Sichuan pepper salt",409]
  ]},
  {name:["熏鱼","Smoked-Style Fish"], aliases:"燻魚 xunyu", editions:[
    ["djKuRnVBfqA","草鱼复炸，裹糖醋汁","Twice-fried grass carp in sweet-sour glaze",465],
    ["QNWtQ_BB2CE","鱼片复炸，冷汁浸30秒","Fry twice, then soak in cool sauce for 30 sec",617],
    ["OHAE8fGxonQ","二伯先蒸再用熟米熏","Chef Sun’s steamed fish smoked over rice"]
  ]},
  {name:["粉蒸肉","Steamed Meat with Ground Rice"], aliases:"fenzhengrou 米粉肉", editions:[
    ["EAPxGXQ6Hgc","五花肉蒸好再包春卷皮","Steamed pork belly in spring roll wrappers",687],
    ["QgBR_5jbtvc","两种米磨粗粉，蒸两个半小时","Two kinds of rice, steamed for 2½ hours",507],
    ["3O6cx9IKKzk","川味牛肉配糙米和白薯","Sichuan beef with brown rice and sweet potato"]
  ]},
  {name:["珊瑚白菜","Coral-Cut Napa Cabbage"], aliases:"shanhubaicai", editions:[
    ["Du4-GauB1QQ","香菇丝铺面，热花椒油浇香","Shiitake strips and sizzling peppercorn oil",617],
    ["wnOCSeWBBGo","白菜帮切条相连，凉汁加白醋","Joined cabbage strips with white vinegar"]
  ]},
  {name:["辣子鸡","Chili Chicken"], aliases:"辣子雞 laziji chongqing chicken sichuan chicken la zi ji", editions:[
    ["nJVsYKO9WBM","微辣泡椒配脆荸荠","Mild pickled chiles and water chestnuts",547],
    ["8ZyKS0jioPY","笋鸡复炸，干辣椒拌白酒","Twice-fried chicken with baijiu and chiles",486],
    ["HzqrmwiYsFI","油爆鸡块，炸出金黄酥壳","Flash-fried for a golden crisp crust"]
  ]},
  {name:["全家福","Happy Family"], aliases:"quanjiafu 什锦砂锅", editions:[
    ["CAfk3T43MoA","国宴版鲍鱼、鱼肚配鸽蛋","Banquet abalone, fish maw and pigeon eggs",793],
    ["vU7hmK1eQQg","白肉猪肚什锦砂锅","Mixed clay pot with pork and pig stomach",346],
    ["wb-JDN3I62r4","什锦砂锅，微博介绍配料与摆放","Mixed clay pot ingredients and presentation on Weibo"]
  ]},
  {name:["乌鱼蛋汤","Cuttlefish Roe Soup"], aliases:"烏魚蛋湯 wuyudantang", editions:[
    ["8jxlot6aE0k","清鸡汤用酸黄瓜汁调酸","Chicken broth soured with pickle brine",347],
    ["GpQvYkGVgcU","鸡蓉速吊清汤，米醋提酸","Quick chicken stock with rice vinegar",482]
  ]},
  {name:["豆瓣鱼","Fish in Chili Bean Sauce"], aliases:"豆瓣魚 doubanyu douban fish", editions:[
    ["DZTxP7i9UGM","豆豉入汤，青蒜收尾","Black bean broth and green garlic",590],
    ["hgN4RnKhH1E","团建翻老菜谱，另做宝石虾球","Team outing with a vintage recipe and shrimp",889],
    ["jRSjhCewH3Y","鳜鱼半煎半炸配郫县豆瓣","Shallow-fried mandarin fish and Pixian paste",562]
  ]},
  {name:["担担面","Dan Dan Noodles"], aliases:"擔擔麵 dandanmian", editions:[
    ["XcSBFG_hBCE","传统家常拌法，重在辣椒油","Traditional home style with chile oil",336],
    ["p14_3HovbyI","力力餐厅老方，宜宾芽菜","Lili Restaurant’s recipe with Yibin greens",269]
  ]},
  {name:["糖油饼","Sweet Sugar-Crusted Fried Flatbread"], aliases:"糖油餅 tangyoubing", editions:[
    ["bYP6xQyLJXo","面边揉糖，糖面朝下先炸","Dough trimmings fried sweet side down",553],
    ["YtS5RVcq_r4","温水和面，揉糖后补干粉","Warm-water dough, extra flour after sugar",563],
    ["nH1czWvmY9o","啤酒和面，红糖麻酱做馅","Beer dough with brown sugar and sesame paste",794]
  ]},
  {name:["三杯鸡","Three-Cup Chicken"], aliases:"三杯雞 sanbeiji", editions:[
    ["gIQ8MKvw2Xg","国宴版茅台、红酒、米酒","Moutai, red wine and rice wine",534],
    ["xTlNLLaaKh4","邓师傅的麻油米酒酱油配比","Chef Deng’s sesame oil, rice wine and soy"]
  ]},
  {name:["侉炖鱼","Rustic Fish Stew"], aliases:"侉燉魚 kuadunyu", editions:[
    ["A4_Il3EG0H4","鲶鱼片挂糊炸黄，鱼骨吊汤","Battered catfish in fish bone broth",654],
    ["wuvBSN5aXlA","鱼块挂糊炸，鱼骨熬汤再炖","Battered carp braised in fish bone broth",805],
    ["OhA1SWdtuoA","豆瓣酱熬汤，自然收浓","Chile bean broth reduced without starch",337]
  ]},
  {name:["拆烩鱼头","Boneless Fish Head Stew"], aliases:"拆燴魚頭 chaihuiyutou", editions:[
    ["fDHyq0eD3PI","水煮鱼头拆骨，嫩豆腐垫底","Simmered, deboned and served over soft tofu",722],
    ["tl_S0c3Fw7Q","蒸后冰镇拆骨，配火腿笋片","Steamed and chilled with ham and bamboo",518]
  ]},
  {name:["盐煎肉","Sichuan Salt-Fried Pork"], aliases:"鹽煎肉 yanjianrou", editions:[
    ["f9FrFfvQ9T4","二刀肉配豆豉、甜面酱","Pork rump with black beans and wheat paste",429],
    ["BV1h54y1D7Bp","二伯少油家常小炒","Chef Sun’s home stir-fry with less oil"]
  ]},
  {name:["水煮牛肉","Sichuan Boiled Beef in Chile Broth"], aliases:"shuizhuniurou", editions:[
    ["Pxq4hBIyyL4","全蛋上浆，三合油泼香","Whole-egg coating and a three-oil finish",627],
    ["ijJF4M0Es88","骨汤调味，二荆条提辣","Bone broth and Erjingtiao chiles",534]
  ]},
  {name:["四喜丸子","Four Joys Meatballs"], aliases:"sixiwanzi", editions:[
    ["OnLc51bBZFE","北京饭店版，虾仁海参入馅","Beijing Hotel style, shrimp and sea cucumber",513],
    ["be5Ln2tfYMU","咸蛋黄、杂粮、蔬菜、海鲜","Salted yolk, grains, vegetables and seafood"],
    ["BV1fF411N7na","肥三瘦七配马蹄","30% fat, 70% lean and water chestnuts"]
  ]},
  {name:["腊八蒜","Laba Pickled Garlic"], aliases:"臘八蒜 labasuan", editions:[
    ["duuIiF0YyGA","整瓣蒜入玻璃瓶泡米醋","Whole cloves in a glass jar of rice vinegar",241],
    ["e2592QD24pg","大爷同教酸辣汤和腊八蒜","Chef Zheng’s hot and sour soup and Laba garlic",221],
    ["BV1Jy4y1p7KL","腊八蒜腌制要点","Garlic pickling essentials"]
  ]},
  {name:["养生羊排","Lamb Ribs in Broth"], aliases:"養生羊排 yangshengyangpai", editions:[
    ["-OLL3Ks9OUg","无花果陈皮煲汤，乌梅收尾","Figs, tangerine peel and smoked plum",667],
    ["Vdl6BY-Eh20","栗子山药配红枣当归","Chestnuts, Chinese yam, dates and dong quai",470]
  ]},
  {name:["麻婆豆腐","Mapo Tofu"], aliases:"mapodoufu mapo doufu 麻婆豆腐", editions:[
    ["19CjUyxZVgM","老抽煮韧豆腐，红油炒牛肉末","Dark soy tofu with beef fried in chile oil",291],
    ["l-aTFrsIVOA","前门饭店版，牛肉切丁","Qianmen Hotel’s version with diced beef",570],
    ["kpA7rFpNE7Q","家常宽汁，分两次勾芡","Extra sauce, thickened in two stages",393],
    ["8d2F9vBASxo","现炸油条垫底吸汁","Fresh youtiao underneath to soak up the sauce"]
  ]},
  {name:["阳春面","Yangchun Noodles"], aliases:"陽春麵 yangchunmian", editions:[
    ["aRvk20MHF9Y","虾籽炒香熬汤，碗底放青蒜","Fried shrimp roe broth over green garlic",386],
    ["yD4paDTCpjU","河虾粉煮面，撒小香葱","River shrimp powder and chopped scallions",251]
  ]},
  {name:["京酱肉丝","Beijing Shredded Pork in Sweet Bean Sauce"], aliases:"京醬肉絲 jingjiangrousi", editions:[
    ["MfMOvOGmbjE","黄酱和甜面酱各半","Equal parts yellow bean and wheat pastes",761],
    ["u5Ddvkq8qxM","里脊肉丝铺在细葱丝上","Shredded pork over fine scallion slivers"]
  ]},
  {name:["三不沾","San Bu Zhan"], aliases:"sanbuzhan", editions:[
    ["oi2w5d5pKd4","十个蛋黄，炒勺搅约四百下","Ten egg yolks and about 400 strokes",419],
    ["C6E0p0cF5NI","安阳桂花蛋，讲究三不粘","Anyang custard and the three nonstick tests"]
  ]},
  {name:["罐焖牛肉","Pot-Braised Beef"], aliases:"罐燜牛肉 guanmenniurou", editions:[
    ["Pygw9oz0uXI","红酒白兰地腌肉，酥皮封罐","Red wine and brandy under a pastry lid",616],
    ["1WzIicKBCxs","牛五花配红枣，砂锅焖制","Clay-pot beef belly with red dates",730]
  ]},
  {name:["椒麻鸡","Sichuan Pepper Chicken"], aliases:"椒麻雞 jiaomaji", editions:[
    ["D642hlF-Fpc","大红袍花椒与葱同剁成蓉","Dahongpao peppercorns minced with scallions",731],
    ["nqHMWAbLldU","乐山做法，自炼香料红油","Leshan style with homemade spiced chile oil",426]
  ]},
  {name:["鱼香肉丝","Yuxiang Shredded Pork"], aliases:"魚香肉絲 yuxiangrousi fish fragrant shredded pork yu xiang rou si", editions:[
    ["Yuq5-OwyXJ8","豆瓣酱和泡椒酱三比一","Doubanjiang to pickled chili paste, 3 to 1",798],
    ["xSrx6KRGTtc","糖和米醋各25克","25 g each of sugar and rice vinegar",485]
  ]},
  {name:["松鼠桂鱼","Squirrel-Shaped Mandarin Fish"], aliases:"松鼠桂魚 songshuguiyu 松鼠鳜鱼 松鼠鱖魚 squirrel fish", editions:[
    ["h8RbEHn1UEs","桂花红烧肉配山楂汁松鼠桂鱼","Osmanthus pork and hawthorn-glazed fish",670],
    ["Ev4LcA-xXjs","斜剞花刀，炸两遍","Crosshatch at an angle and fry twice",827],
    ["Qm5aDAN2Cmo","家庭快手版，可用虹鳟替代","Quick home version with a rainbow trout option"],
    ["Ap6fAd6PFEo","仰头翘尾的摆盘法","Plating with the head and tail raised"]
  ]},
  {name:["木须肉","Moo Shu Pork"], aliases:"木須肉 muxurou 木樨肉 木须肉 mu shu pork", editions:[
    ["BV13V2Tz6E6Z","传统刀剁做法","Traditional hand-chopping technique"],
    ["1kKqdA6CkU0","五花肉丝配油菜和木耳","Pork belly, bok choy and wood ear mushrooms",483],
    ["Tr8_fnZgeAU","老北京家常做法","Old Beijing home cooking"]
  ]},
  {name:["宫保鸡丁","Kung Pao Chicken"], aliases:"宮保雞丁 gongbaojiding gong bao ji ding 宫爆鸡丁 kung po chicken kungpao chicken 宮保雞丁", editions:[
    ["c6WRS8xSA-4","红薯淀粉上浆，碗芡分三次加","Sweet potato starch, sauce added in 3 stages",978],
    ["OzOG0MFRo4E","去皮鸡腿肉配二荆条","Skinless chicken thighs with Erjingtiao chiles"],
    ["yqwE6zO-hUA","葱姜水拌鸡丁，尝汁后补糖","Scallion-ginger water, sugar adjusted to taste"],
    ["BV14b421E7dx","麻辣脆嫩，B站短版","Spicy, tender and crunchy · Bilibili short"]
  ]},
  {name:["罗汉大虾","Luohan Prawns"], aliases:"羅漢大蝦 luohandaxia", editions:[
    ["bYSG-NMy7a0","鹌鹑蛋配猴头菇","Quail eggs and lion’s mane mushrooms",1191],
    ["7KL0DRKuKm8","谭家菜，虾尾酿馅点芝麻","Tan family style, stuffed tails with sesame",583]
  ]},
  {name:["涮羊肉小料","Dipping sauce for lamb hot pot"], aliases:"shuanyangrouxiaoliao", editions:[
    ["6yLdreIBtk4","花生酱和芝麻酱三比七","3 parts peanut butter to 7 parts sesame paste",465],
    ["H2jN-HhbRTI","麻酱配糖蒜、雪菜等四小碟","Sesame dip, sweet garlic and pickled greens"]
  ]},
  {name:["糖醋里脊","Sweet and Sour Pork Tenderloin"], aliases:"tangculiji sweet and sour pork loin sweet sour pork sweet & sour pork", editions:[
    ["dSu3RcS_EmI","糖50克、醋30克的姜末汁","Ginger sauce with 50 g sugar and 30 g vinegar",517],
    ["T3WYy55clgs","北方软熘，蛋清淀粉糊","Northern style with egg white and starch",363],
    ["n4gBdGRfBGY","炸至金黄，外酥里嫩","Fried golden with a crisp crust"]
  ]},
  {name:["回锅肉","Twice-Cooked Pork"], aliases:"回鍋肉 huiguorou", editions:[
    ["u9XrtajClEU","杜师傅的大肉片，煸至打卷","Chef Du’s broad pork slices fried until curled",283],
    ["QSvTigarmBI","煮肉半小时，泡椒拌豆瓣","30-minute boil, pickled chili and doubanjiang",420],
    ["7bdzWAu3VPk","斜切豆腐干做素版","Meatless version with sliced pressed tofu",224],
    ["kvLep5XDwcE","后臀尖煸出灯盏窝","Fry pork rump slices until they curl into cups",300],
    ["DiX_aFtO67Y","先蒸后炒，配豆豉蒜苗","Steam, then fry with douchi and green garlic"]
  ]},
  {name:["菜团子","Vegetable dumplings"], aliases:"菜糰子 caituanzi", editions:[
    ["UIbBrjRTyww","牛奶和面，圆白菜虾皮馅","Milk dough with cabbage and dried shrimp",453],
    ["xXVPqDovdcc","萝卜丝和炸粉丝做馅","Shredded radish and fried vermicelli filling",448]
  ]},
  {name:["焦溜丸子","Crispy meatballs in sauce"], aliases:"jiaoliuwanzi", editions:[
    ["kKtPtnsQt0w","黄酱调馅，复炸后裹汁","Bean paste seasoning and a double fry",377],
    ["QYSplJVuxVo","葱姜水调馅，不留碎粒","Scallion and ginger water for a smooth filling"]
  ]},
  {name:["开水白菜","Napa cabbage in clear consommé"], aliases:"開水白菜 kaishuibaicai boiled cabbage", editions:[
    ["b_mSBsXBJto","鸡蓉清汤，灌汤再蒸20分钟","Clarify with chicken, then steam 20 minutes",510],
    ["Pn0PyUe5tx8","鸡肉、猪肉和骨头加压吊汤","Pressure-cooked chicken, pork and bone stock"]
  ]},
  {name:["羊蝎子","Lamb Spine Stew"], aliases:"羊蠍子 yangxiezi", editions:[
    ["pD8rrp6ijP0","南姜白芷入料包，白汤慢炖","White broth with galangal and angelica root",399],
    ["0JpkDkTVOgI","鸡丁香料包煨白汤，配土豆","White broth with a chicken sachet and potatoes",563],
    ["1iVyvqEiuKU","老冯炒酱，教做酱汤羊蝎子","Chef Feng fries the paste for a rich broth"]
  ]},
  {name:["香椿鱼","Xiangchun Yu · Chinese Toon"], aliases:"香椿魚 xiangchunyu", editions:[
    ["AlKLJnrFa_Y","黑鱼卷香椿，鱼骨另炸","Toon-stuffed snakehead and fried fish bones",247],
    ["BV1WGdfByEu4","谷雨时节的香椿鱼","Chinese toon for the Grain Rain season"]
  ]},
  {name:["大煮干丝","Simmered shredded dried tofu"], aliases:"大煮乾絲 dazhugansi", editions:[
    ["AhXUsVBc_uo","大爷示范平刀片扬州豆干","Chef Zheng’s flat-blade tofu slicing method",525],
    ["CQLXxubpG6E","家宴版，干丝烫两遍","Family banquet with twice-blanched tofu"]
  ]},
  {name:["烙饼摊鸡蛋","Flatbread and Pan-Fried Eggs"], aliases:"烙餅攤雞蛋 laobingtanjidan", editions:[
    ["rUs2d_SKmgM","咖喱油酥饼夹鸡蛋和酱肘子","Curry flatbread with egg and braised pork hock",456],
    ["sub-al193-q0Ljw","半烫面烙饼，卷葱丝和酱","Half-scalded dough, scallions and sauce"]
  ]},
  {name:["酱牛肉","Soy-Braised Beef"], aliases:"醬牛肉 jiangniurou soy braised beef shank", editions:[
    ["dnoWUwlPJ_k","黄酱水先煮，再添老汤","Soybean paste first, then master stock",560],
    ["kOC6tWMmUPY","黄酒泡牛腱，高压锅压50分钟","Huangjiu soak, 50 minutes under pressure",491],
    ["Z9hjl67Uk1w","年节酱货，牛肉猪蹄分锅卤","Beef and pork trotters braised separately",505],
    ["yRk3KUumIn8","宫廷版，鸡汤配九味香料","Imperial chicken broth with nine spices",783],
    ["478_IKg9ISc","肉桂粉黄酱腌牛腱24小时","24-hour cinnamon and soybean paste marinade",434],
    ["Nu4bz77rI4E","老北京牛腱，筋软有嚼劲","Old Beijing beef shank with springy tendon"],
    ["BV18v4y1f7nU","酱货系列精剪，讲究内外入味","Highlights on seasoning beef to the center"]
  ]},
  {name:["鸡豆花","Chicken Custard in Clear Broth"], aliases:"雞豆花 jidouhua", editions:[
    ["k_NFS-lWoh8","鸡茸澄汤，文火煨成豆花","Chicken purée in gently simmered clear stock",632],
    ["IKCLukES7-s","鸡蓉过60目箩，快速吊汤","60-mesh chicken purée and quick stock",676],
    ["B7mGZeQwNHo","鸡汤汆鸡肉，嫩如豆花","Poached in chicken broth until silky"]
  ]},
  {name:["面包虾排","Breaded shrimp cutlets"], aliases:"麵包蝦排 mianbaoxiapai", editions:[
    ["pF0W66WuYFg","手切面包粒，先蘸粉再蘸蛋","Hand-cut bread coating, flour before egg"],
    ["BV1Vg4y1v7Yu","大爷示范炸虾排，B站短版","Chef Zheng’s fried prawns · Bilibili short"]
  ]},
  {name:["软炸鱼条","Tender battered fish strips"], aliases:"軟炸魚條 ruanzhayutiao", editions:[
    ["Rev4LJsvpfo","面粉和玉米淀粉二比一","2 parts flour to 1 part cornstarch"],
    ["BV17z4y1Q71Y","大爷大妈调软炸糊，B站短版","The couple’s frying batter · Bilibili short"]
  ]},
  {name:["乾隆白菜","Qianlong Cabbage Salad"], aliases:"qianlongbaicai 麻酱拌白菜", editions:[
    ["CvU8cmkxOUA","麻酱加蜂蜜，讲究镇江香醋","Sesame paste, honey and Zhenjiang vinegar"],
    ["BV1ch41147Tq","爽脆白菜，B站短版","Crisp cabbage · Bilibili short"],
    ["BV1Aa1WzBEfN","改良版乾隆白菜","A new take on Qianlong cabbage"],
    ["BV1i1s26sEm9","原版乾隆白菜","The original Qianlong cabbage"],
    ["BV1c5DvBtEQU","麻酱汁拌脆白菜，酸甜口","Crunchy cabbage in sweet-sour sesame sauce"]
  ]},
  {name:["芝麻豌豆蓉","Sesame and pea purée"], aliases:"zhimawandourong", editions:[
    ["UvNSfrE3LbM","白芝麻炒至金黄再擀碎","Toast white sesame until golden, then crush"],
    ["BV1sT4y1j7m3","大爷的老式甜品，B站短版","Chef Zheng’s classic dessert · Bilibili short"]
  ]},
  {name:["翡翠虾球","Jade shrimp balls"], aliases:"翡翠蝦球 feicuixiaqiu", editions:[
    ["uMpS86rHhFo","菠菜另做染汁给青虾上色","Color the shrimp with a spinach extract"],
    ["BV17k4y1m7y1","讲解虾球如何上色，B站短版","Coloring the shrimp · Bilibili short"]
  ]},
  {name:["刺猬丸子","Hedgehog meatballs"], aliases:"刺蝟丸子 ciweiwanzi", editions:[
    ["Dz1VF664Ogo","肉馅加马蹄，外层裹米","Water chestnut filling and a rice coating"],
    ["BV1C5411a7mQ","糯米丸子蘸辣酱油，B站重剪版","Worcestershire dip · Bilibili recut"]
  ]},
  {name:["金牌醋肘","Vinegar-braised pork hock"], aliases:"jinpaicuzhou", editions:[
    ["PotvfmSm4Xc","白卤不用酱油，另制红油","No soy sauce in the brine, homemade chili oil"],
    ["BV1XA411i7a5","二伯的醋香肘子，B站短版","Chef Sun’s vinegar pork hock · Bilibili short"]
  ]},
  {name:["蚂蚁上树","Glass noodles with minced pork"], aliases:"螞蟻上樹 mayishangshu ants climbing a tree", editions:[
    ["VlFDKEE1hwc","郫县豆瓣炒肉末，芽菜增香","Pixian bean paste and preserved mustard greens"],
    ["BV1ut4y1D7oJ","粉丝不粘锅的做法，B站短版","Keeping noodles from sticking · Bilibili short"]
  ]},
  {name:["牡丹鱼","Peony-Shaped Fish"], aliases:"牡丹魚 mudanyu", editions:[
    ["BV12eM7zaEf9","在家做牡丹造型，B站长版","Shaping a peony at home · Bilibili long cut"],
    ["BV1Sm411f7Dd","牡丹鱼造型速览，B站短版","Peony-shaped fish at a glance · Bilibili short"]
  ]},
  {name:["炸酱面","Zhajiang Noodles"], aliases:"炸醬麵 zhajiangmian 老北京炸酱面 炸醬麵 zha jiang mian", editions:[
    ["atBeiY1nHGc","于老师不加水，20分钟出锅","Chef Yu’s 20-minute sauce without added water",353],
    ["xoVNPMH9XaY","萌叔用牛肉馅，酱先蒸再熬","Minced beef with a steam-then-simmer sauce",514],
    ["yCaNRoPY65w","现炸葱油，配手擀面","Fresh scallion oil and hand-rolled noodles",610],
    ["132oRT7o918","香油炒肉丁，热水分次澥干黄酱","Sesame oil, diced pork and dry soybean paste",612],
    ["i4g1kQnFpGE","大片牛肉代替肉丁","Large slices of beef in the sauce",511],
    ["qXuAO6Jes_0","郝老师反炝锅，见油再下葱","Chef Hao adds scallions as the oil rises",547],
    ["GjOEQoxTw-I","黄豆酱慢熬，葱分两次放","Slow-simmered sauce, scallions added twice",436],
    ["Dc0qyHXeKRc","海米水澥酱，加入炒鸡蛋","Dried shrimp soaking water and scrambled eggs",341],
    ["2-bexVlEXxg","葱油炒肉丁，三种酱合用","Diced pork, scallion oil and three pastes",423],
    ["VgXbZspMnd8","大爷讲老北京面码","Chef Zheng’s Beijing noodle toppings",297],
    ["iCFTNH4MlAg","黄酒酱油澥开三种酱","Three pastes loosened with huangjiu and soy",355],
    ["tb0h3GJ4ciY","小碗干炸，黄酱分三次下","Small-bowl style, paste added in three stages"],
    ["BV1Yp4y1R7aQ","北京葱香肉酱，B站版","Beijing meat sauce with scallions · Bilibili"]
  ]},
  {name:["狮子头","Lion’s Head Meatballs"], aliases:"獅子頭 shizitou lion head meatballs shizi tou", editions:[
    ["I5onuDpOgxQ","松茸切片入小盅，蒸5分钟","Steamed in cups with sliced matsutake",398],
    ["4yTcKc_nIIA","海参入馅，先炸后蒸","Sea cucumber filling, fried then steamed",593],
    ["I-NO5JNDm6U","鲈鱼配白汤或番茄汤","Sea bass in white broth or tomato soup",778],
    ["fgFnTnB7zuA","蟹肉入馅，蟹黄点顶","Crabmeat filling topped with crab roe",611],
    ["nnbAuEKvxSM","鳜鱼丁配马蹄，白菜盖面","Diced mandarin fish with water chestnuts",570],
    ["xwJf2J5SFd0","马蹄拌肉，清鸡汤配虫草花","Water chestnuts and cordyceps in clear stock",867],
    ["QLEXwYdIgoU","猴头菇配松茸，用鸡汤烧","Lion’s mane and matsutake in chicken broth",725],
    ["H2BEYa4bVJc","鲜虾春笋馅，椰盅里蒸","Shrimp and bamboo shoots steamed in coconut",701],
    ["aj2g92zwPK8","梨和马蹄各一百五十克","150 g each of pear and water chestnuts",501],
    ["zYhDeWNxa_0","藕丁入馅，水汆小丸子","Mini poached meatballs with diced lotus root",271],
    ["4-unNNxyOd0","肉切石榴籽大小，再粗剁","Pomegranate-seed dice, then a coarse chop",723],
    ["4WUAPRoorcI","大爷红烧版，白菜添清甜","Chef Zheng’s red braise with napa cabbage"],
    ["BV1wp4y1J7nW","水汆小丸子，B站版","Mini poached meatballs · Bilibili edition"],
    ["BV1754y1U7Mq","大爷改良版，B站重剪","Chef Zheng’s home adaptation · Bilibili recut"]
  ]},
  {name:["炸鸡","Fried Chicken"], aliases:"炸雞 zhaji", editions:[
    ["0S14lJBbUoA","鸡腿配草菇，生菜包食","Fried chicken and straw mushroom lettuce wraps",441],
    ["fSyNoyLnc7c","啤酒腌鸡，原味和韩式辣酱两吃","Beer marinade, served plain or with gochujang",454],
    ["BV19v411B7K2","二伯的沙律炸鸡，B站短版","Chef Sun’s fried chicken · Bilibili short"],
    ["9jGg8lsGlfY","蔬菜腌鸡腿，出锅拌草莓","Vegetable-marinated thighs with strawberries"]
  ]},
  {name:["干㸆大虾","Dry-Braised Prawns"], aliases:"乾㸆大蝦 gankaodaxia 干靠大虾 干靠大明虾 干㸆大明虾", editions:[
    ["GocGdeL2ahc","学堂详解剪虾、煎虾与熬汁","Trimming, pan-frying and reducing the sauce"],
    ["rcXXZNjZz3I","复原开国第一宴名菜","Recreating a dish from the founding banquet"],
    ["BV1jA411Y7uf","大爷的甜咸口，B站短版","Sweet and savory prawns · Bilibili short"]
  ]},
  {name:["西红柿炒鸡蛋","Tomato and Eggs"], aliases:"西紅柿炒雞蛋 xihongshichaojidan 西红柿炒蛋 番茄炒鸡蛋 番茄炒蛋 蕃茄炒蛋 scrambled eggs with tomatoes tomato and egg stir fry tomato & scrambled eggs tomato and scrambled eggs 番茄炒雞蛋", editions:[
    ["6mm-RuknFIY","徐老师给番茄勾薄芡，再回蛋","Chef Xu thickens the tomato before adding egg",467],
    ["lZlxOoIpm1Q","新手咸甜版，蛋嫩汁多","Sweet-savory beginner version with soft eggs"]
  ]},
  {name:["锅包肉","Guo Bao Rou"], aliases:"鍋包肉 guobaorou", editions:[
    ["ENkAK0gNN2A","牛上脑肉裹橙汁糖醋芡","Beef chuck in a sweet-sour orange glaze",318],
    ["oN0IeNenNIU","东北里脊三炸，白醋配米醋","Triple-fried pork loin with two vinegars"]
  ]},
  {name:["三汁焖锅","Three-Sauce Braise"], aliases:"三汁燜鍋 sanzhimenguo", editions:[
    ["u2wd3dJfypI","辣味砂锅，鸡翅配虾和鳕鱼","Spicy clay pot with wings, prawns and cod",597],
    ["5NC1JCHCQ-c","黄记煌创始人教平底锅焖法","Skillet method by Huang Ji Huang’s founder",555]
  ]},
  {name:["栗子烧鸡","Chicken with Chestnuts"], aliases:"栗子燒雞 lizishaoji 板栗烧鸡", editions:[
    ["4uyNshu8SUo","去骨鸡块，红薯淀粉勾芡","Boneless chicken with sweet potato starch",696],
    ["Ji6WmQ9zWcw","三酱焖鸡腿，撒木鱼花","Chicken thighs in three sauces, bonito flakes",788]
  ]},
  {name:["小炒牛肉","Quick-Fried Beef"], aliases:"xiaochaoniurou", editions:[
    ["_-IKULcCFM0","红酒腌牛肉，黄油炒黑椒","Red wine marinade, black pepper in butter",340],
    ["vnoJ90CkQWQ","湘味牛外脊配泡姜泡椒","Hunan beef with pickled ginger and chiles",438],
    ["9gjY2JtGRAM","牛通脊切丝，配野山椒和香菜","Beef strips with mountain chiles and cilantro",537]
  ]},
  {name:["小炒肉","Quick-Fried Pork with Chiles"], aliases:"xiaochaorou 辣椒炒肉", editions:[
    ["ntllsS_vmoQ","先煸螺丝椒，猪肉去皮干煸","Blistered curly chiles with skinless pork",527],
    ["KM5oWXYR4SY","农家做法，调味不另加盐","Farmhouse style with no extra salt"],
    ["BV1bfXPYeETG","带皮炒，保留嚼劲","Skin-on pork for extra bite"]
  ]},
  {name:["麻豆腐","Stir-Fried Mung Bean Pulp"], aliases:"madoufu", editions:[
    ["-G8BXjnh0_o","羊腿肉丁配雪里蕻和青豆","Diced lamb, mustard greens and green peas",304],
    ["CwM_CO_l8Ls","羊尾油炼香，毛豆先煮入味","Rendered lamb tail fat and spiced edamame"]
  ]},
  {name:["肉饼","Chinese Meat Pies"], aliases:"肉餅 roubing", editions:[
    ["osRx9baGP3U","豆豉和炸酱调馅，软面包饼","Soft dough with two kinds of fermented beans",579],
    ["pmIfnnGAUqw","烫三分之一面，包五花肉丁","Partially scalded dough with diced pork belly",476],
    ["-TiCfXyCzzQ","牛上脑拌葱，卷出千层","Rolled layers of beef chuck and scallions",535],
    ["D4_0QdgNolM","发面猪肉海米馅，配小米粥","Pork and dried shrimp pies with millet congee",723],
    ["085dZmraG4M","大爷凉水和软面，手打猪肉馅","Chef Zheng’s soft dough and hand-mixed pork"],
    ["sub-4qCMXhi-3Wo","二肥八瘦牛肉馅，手打上劲","Hand-mixed beef filling with 20% fat"]
  ]},
  {name:["抓饭","Pilaf"], aliases:"抓飯 zhuafan 手抓饭 羊肉抓饭 抓飯", editions:[
    ["6Pf7LaLRSVY","羊排配鹰嘴豆，分两段焖饭","Lamb ribs and chickpeas, two-stage cooking",747],
    ["I52nN86uhO0","羊腰窝配孜然，电饭锅焖一小时","Rice cooker lamb flank with cumin",500],
    ["VAItuGYzlUc","羊腿丁配番茄酱，最后加葡萄干","Diced lamb leg with tomato and raisins",376],
    ["ccHSTTEaqoM","羊后腿肉配紫白两种洋葱","Lamb leg with red and white onions"]
  ]},
  {name:["红烧鲤鱼","Red-Braised Carp"], aliases:"紅燒鯉魚 hongshaoliyu", editions:[
    ["WIB_lPOX5PQ","冬菇冬笋垫味，葱油收汁","Shiitake and bamboo with a scallion oil glaze",844],
    ["gqN5GB4xdqI","大爷复刻开国第一宴淮扬做法","Chef Zheng’s Huaiyang state banquet version"]
  ]},
  {name:["黄酒鸡","Chicken in Huangjiu"], aliases:"黃酒雞 huangjiuji", editions:[
    ["3v8Y4DNXg4M","花雕配啤酒，砂锅慢焖","Clay-pot braise with Huadiao and beer",642],
    ["p10-LFulik4","先炸后炖，豆瓣酱提味","Fried then braised with doubanjiang",512]
  ]},
  {name:["酸辣汤","Hot and Sour Soup"], aliases:"酸辣湯 suanlatang", editions:[
    ["jmAz5FWez7U","豆腐和猪血按三比一配","Three parts tofu to one part pork blood curd",418],
    ["f_rQGFWl8-g","海参配鸡片，滚鸡汤冲碗","Hot broth over sea cucumber and chicken",424],
    ["e2592QD24pg","大爷同教酸辣汤和腊八蒜","Chef Zheng’s hot and sour soup and Laba garlic",221]
  ]},
  {name:["香酥鸭","Crispy Duck"], aliases:"香酥鴨 xiangsuya", editions:[
    ["EQW8cIommM8","鸭剖两半，腌透蒸熟再炸","Duck halves marinated, steamed and fried",348],
    ["bw4qFvc1eCU","鸭腿蒸后拆骨，挂糊复炸","Steamed duck legs, deboned and twice-fried"],
    ["BV16V411B79k","大爷示范脱骨酥皮窍门","Chef Zheng’s tips for crisp boneless duck"],
    ["NmG6KB5NQ4o","葱椒盐抹鸭肉，挂糊复炸","Scallion pepper salt and a double fry"]
  ]},
  {name:["豌豆黄","Beijing Yellow Pea Cake"], aliases:"豌豆黃 wandouhuang", editions:[
    ["HiNnrWGZ_6U","小枣蒸透，留些豌豆粒","Steamed dates and a little pea texture",287],
    ["hAeH8SEyIiY","只加白糖，靠豌豆自然凝固","Naturally set peas sweetened with sugar"]
  ]},
  {name:["茄汆面","Eggplant Noodles"], aliases:"茄汆麵 qiecuanmian 茄子汆儿面 茄子拌面 茄子面", editions:[
    ["QP7np4FjlT4","土豆肉丁浇手擀面","Hand-rolled noodles with potato and pork",630],
    ["vWiHxErHKyk","黄豆烧茄子，现泼花椒油","Soybeans and sizzling Sichuan pepper oil",392],
    ["wfnlqd1neAI","老北京茄子汆儿面配西瓜露","Beijing eggplant noodles and watermelon dessert",327]
  ]},
  {name:["西瓜露","Watermelon Dessert"], aliases:"xigualu", editions:[
    ["wfnlqd1neAI","老北京茄子汆儿面配西瓜露","Beijing eggplant noodles and watermelon dessert",327],
    ["BV1T5411W74R","琼脂凝冻，砂板糖汁，原方12小碗","Agar jelly with slab sugar syrup, 12 small bowls"],
    ["BV1Gi4y1x7Wd","配方发布说明，仅展示成品点缀","Recipe announcement and garnish only"],
    ["BV1Di4y1s7Cq","夏日版，示范过滤和搅拌","Summer edition, straining and mixing"]
  ]},
  {name:["醋溜白菜","Vinegar Stir-Fried Cabbage"], aliases:"culiubaicai 醋熘白菜", editions:[
    ["dQqQBkt6DGQ","瓦片刀切帮，猪油旺火快炒","Curved slices flash-fried in lard",485],
    ["-duq0FIfowk","菜帮先盐渍，重蒜不放姜","Salted cabbage stems, garlic and no ginger",181]
  ]},
  {name:["佛跳墙","Buddha Jumps Over the Wall"], aliases:"佛跳牆 futiaoqiang", editions:[
    ["tWua45ypfe0","金汤再煲鲍汁，装盅蒸透","Steamed in a rich abalone sauce",411],
    ["Ealk_a4Hdho","南瓜金瓜胡萝卜打成金汤","Golden broth with two squashes and carrot",748],
    ["jTImkHK-l3I","家常版，老母鸡肘子吊浓汤","Homestyle stock with hen and pork knuckle"]
  ]},
  {name:["醉蟹","Drunken Crab"], aliases:"zuixie", editions:[
    ["X0DLAIM6O8s","二伯用青梅乌梅配白兰地","Chef Sun’s two-plum and brandy marinade",274],
    ["kAkRdSMVBLQ","盟主干焙香料，黄酒配白酒","Toasted spices, huangjiu and baijiu",396],
    ["kLDeMxXRf5w","侯爷用花雕和XO酒浸蟹","Chef Hou’s Huadiao and XO brandy marinade",523],
    ["gH9cEcwXW44","侯老师与粉丝分享五十只醉蟹","Chef Hou shares 50 crabs with fans",534]
  ]},
  {name:["大盘鸡","Big Plate Chicken"], aliases:"大盤雞 dapanji 新疆大盘鸡 da pan ji", editions:[
    ["ZQNWhSgi8gI","三种辣椒制酱，浇皮带面","Three-chile sauce over belt noodles",423],
    ["TyHP0vlzZUI","玉米淀粉腌鸡，土豆烧入味","Cornstarch-marinated chicken with potatoes"]
  ]},
  {name:["卤肉饭","Braised Pork Rice"], aliases:"滷肉飯 luroufan 滷肉飯 lu rou fan", editions:[
    ["FU9otRZ2dkM","金钩海米配台湾高粱酒","Dried shrimp and Taiwanese sorghum liquor",598],
    ["RRgDVvskHIM","霸王大肉块配沙嗲酱","Extra-large pork chunks with satay sauce",204]
  ]},
  {name:["干烧鱼","Dry-Braised Fish"], aliases:"乾燒魚 ganshaoyu", editions:[
    ["VoKHk7v9iB0","鲈鱼配雪菜、冬笋和香菇","Bass with pickled greens, shoots and shiitake",392],
    ["v-T0-O5IYYo","黄鱼配榨菜、火腿和海米","Croaker with zhacai, ham and dried shrimp",543],
    ["vfe0rreAEFw","海鲈鱼炸酥，醪糟增香","Crisp sea bass with fermented sweet rice"],
    ["g4xlpf8IS2o","大千风味，麻辣烧鲤鱼","Daqian-style carp with chile and peppercorns"],
    ["sub--PIiY48tA2Y","三叔烧鲳鱼，原汁自然收浓","Chef Wu’s pomfret with a reduced pan sauce"]
  ]},
  {name:["糖火烧","Sweet Sesame Flatbreads"], aliases:"糖火燒 tanghuoshao", editions:[
    ["UT-2b3APLZo","山西炸法，麻酱卷粗砂糖","Shanxi fried rolls with sesame and sugar",427],
    ["OWitdw0j0S4","桂花红糖麻酱，先烙再烤","Osmanthus and sesame, griddled then baked",607]
  ]},
  {name:["炝锅面","Noodles in Sizzling Aromatic Broth"], aliases:"熗鍋麵 qiangguomian", editions:[
    ["-UZI8tbAzrM","蛋清和面，白菜帮叶分开下","Egg-white dough with napa added in stages",621],
    ["xEVmqj4hwR4","鸡蛋汤配香菇番茄方便面","Instant noodles in egg and mushroom broth",299]
  ]},
  {name:["东坡肉","Dongpo Pork"], aliases:"東坡肉 dongporou", editions:[
    ["dqYYVIdjwdU","先高压焖，再转砂锅收汁","Pressure-cooked, then reduced in a clay pot",445],
    ["Tgf3OzLID2o","黄酒慢焖，一颗八角提香","Slow braise with huangjiu and one star anise",608]
  ]},
  {name:["萝卜炖羊排","Lamb Ribs with Radish"], aliases:"蘿蔔燉羊排 luobodunyangpai", editions:[
    ["ijbgDMerZ4M","三椒调味，萝卜分两次下","Three peppers and two additions of daikon",382],
    ["N4aolRJ-LxA","摔松萝卜，羊排出锅兑清鸡汤","Smashed daikon and ribs in chicken stock",330]
  ]},
  {name:["炒酱瓜","Stir-Fried Pickled Melon"], aliases:"炒醬瓜 chaojianggua", editions:[
    ["T2ttE8KSwJQ","六必居酱瓜配五花肉丁","Liubiju pickles with diced pork belly",452],
    ["6CHFIu5OBYY","黄酒花生配粥小菜","Peanuts and huangjiu to serve with congee"]
  ]},
  {name:["糖醋鱼","Sweet and Sour Fish"], aliases:"糖醋魚 tangcuyu sweet & sour fish", editions:[
    ["duk8IOYzz5I","鲈鱼条挂糊，山药胡萝卜同炸","Battered sea bass strips with yam and carrot",455],
    ["MnBCeY45xBg","鲁菜黄花鱼，四泼糖醋汁","Shandong croaker with four pours of sauce",1320],
    ["xHVWLsaLvGA","鱼片两步上浆，卷好再炸","Two-stage coating for fried fish rolls"],
    ["W4NT46UVeSo","带鱼配量化糖醋汁","Ribbonfish with measured sweet-sour sauce",480],
    ["D6XF8uxwwJg","二伯用百香果和醪糟烧鲤鱼","Chef Sun’s carp with passion fruit and laozao"]
  ]},
  {name:["酱油汆面","Soy Sauce Noodles"], aliases:"醬油汆麵 jiangyoucuanmian 酱油汆儿面", editions:[
    ["oDoQrjTkD9M","花椒油麻酱配香椿黄瓜","Peppercorn oil, sesame, toon and cucumber",285],
    ["wb-J387b9wAI","搭配老北京麻酱，微博单篇","Beijing sesame paste, Weibo post"]
  ]},
  {name:["盆菜","Poon Choi"], aliases:"pencai", editions:[
    ["gMuI7xEB2EA","干鲍熬汁，各料先煨入味","Ingredients simmered in dried abalone sauce",475],
    ["mw6H9ZHRobw","小邓师傅的新疆风味家宴","Chef Deng’s feast with a Xinjiang twist"]
  ]},
  {name:["咕咾虾球","Sweet and Sour Shrimp"], aliases:"咕咾蝦球 gulaoxiaqiu", editions:[
    ["fG9boBo9OQg","虾仁开背卷成球，番茄调汁","Butterflied shrimp curls in tomato sauce"],
    ["BV1rK4y147dg","大爷大妈的家庭版，B站发布","The couple’s home-style version · Bilibili"]
  ]},
  {name:["无锡排骨","Wuxi Pork Ribs"], aliases:"無錫排骨 wuxipaigu", editions:[
    ["ThRKmNs8UK4","港式排骨配老北京果子干","Hong Kong ribs and Beijing fruit compote",296],
    ["wb-JhTub7xOm","港式无锡排骨，微博单篇","Hong Kong–style ribs · Weibo post"]
  ]},
  {name:["果子干","Beijing Dried Fruit Compote"], aliases:"果子乾 guozigan", editions:[
    ["ThRKmNs8UK4","港式排骨配老北京果子干","Hong Kong ribs and Beijing fruit compote",296],
    ["wb-Ji2DM49nw","老北京果子干，微博单篇","Old Beijing fruit compote · Weibo post"]
  ]},
  {name:["干锅花菜","Dry Pot Cauliflower"], aliases:"乾鍋花菜 ganguohuacai 干锅菜花", editions:[
    ["uomoUkMCGQQ","菜花先撒盐，五花肉煸香","Salted cauliflower with browned pork belly",247],
    ["wb-IEdr5qS8B","家常干锅菜花，微博发布","Homestyle dry-pot cauliflower · Weibo"]
  ]},
  {name:["炸油饼","Fried Flatbread"], aliases:"炸油餅 zhayoubing", editions:[
    ["8-p6cq6s8Ts","老北京配方，半公斤面加一枚蛋","Beijing recipe with 1 egg per 500 g flour"],
    ["BV1za4y1h76z","大爷教做家常油饼，B站发布","Chef Zheng’s home-style flatbread · Bilibili"]
  ]},
  {name:["炸油条","Youtiao"], aliases:"炸油條 zhayoutiao 油条 fried dough sticks", editions:[
    ["fUZ3AynK0Wg","牛奶、鸡蛋和面，不加矾","Milk and egg dough without alum"],
    ["BV13C4y1t7YB","家庭版脆油条，B站重剪版","Crisp homemade youtiao · Bilibili recut"]
  ]},
  {name:["蒸武昌鱼","Steamed Wuchang Fish"], aliases:"蒸武昌魚 zhengwuchangyu", editions:[
    ["elLmU66TU-A","黄花、木耳、红枣加肥膘","Daylily buds, wood ear, dates and pork fat"],
    ["wb-ICQLxpbiz","古法蒸鱼，微博发布","Traditional steaming method · Weibo"]
  ]},
  {name:["烤羊排","Roast Lamb Ribs"], aliases:"kaoyangpai", editions:[
    ["Q24pqe4X5L4","苹果汁、梨汁和蜂蜜上色","Apple juice, pear juice and honey"],
    ["BV1ov411z7eY","家庭烤法，表皮金脆，B站发布","Golden-crusted home roast · Bilibili"]
  ]},
  {name:["杏汁桃胶煮奶芋","Peach Gum and Taro in Apricot Kernel Milk"], aliases:"杏汁桃膠煮奶芋 xingzhitaojiaozhunaiyu 杏汁桃胶煮艿芋", editions:[
    ["e5RWjsJP3Ng","现磨杏仁浆，配芒果丁","Fresh apricot kernel milk with mango",182],
    ["wb-JeGy4eo1g","杏汁煮桃胶芋头，微博发布","Peach gum in apricot kernel milk · Weibo"]
  ]},
  {name:["酸梅汤","Sour Plum Drink"], aliases:"酸梅湯 suanmeitang", editions:[
    ["BV1PX4y1n7Ht","迷迭香添草本香气","Herbal notes from rosemary"],
    ["BV1164y1F7hv","老北京桂花风味","Old Beijing style with osmanthus"]
  ]},
  {name:["葱油","Scallion Oil"], aliases:"蔥油 congyou", editions:[
    ["BV1ZMopBvEdJ","五香调味，拌菜用","Five-spice oil for dressing dishes"],
    ["BV1c54y127TP","家庭熬葱油的三种技法","Three ways to make scallion oil at home"]
  ]},
  {name:["三鲜饺子","Three-Delicacy Dumplings"], aliases:"三鮮餃子 sanxianjiaozi", editions:[
    ["ngBCZxri3-s","海参切丁，虾仁留颗粒","Diced sea cucumber and chunks of shrimp",486],
    ["CBobkCtVtKU","鲜虾加海米，蛋清打馅","Fresh and dried shrimp bound with egg white"]
  ]},
  {name:["葱油饼","Scallion Pancakes"], aliases:"蔥油餅 congyoubing 葱花饼", editions:[
    ["9aq1JX7orbo","葱白葱叶等量，热油调酥","Equal parts scallion whites and greens",543],
    ["T7qONDNQ7WQ","半烫面，葱油卷饼和黄油叠饼","Rolled with scallion oil or folded with butter",666]
  ]},
  {name:["炒咸菜丝","Stir-Fried Pickle Strips"], aliases:"炒鹹菜絲 chaoxiancaisi", editions:[
    ["BpnnE498GfA","黄豆炒咸菜，香油收尾","Soybeans and a sesame oil finish",367],
    ["32Gf4DAnpJg","大师姐用桂皮、八角和干辣椒","Cassia, star anise and dried chilies"]
  ]},
  {name:["爆肚","Flash-Cooked Tripe"], aliases:"baodu", editions:[
    ["Y-jBkvODIMs","粽叶入水，分十三个部位演示","13 cuts demonstrated in leaf-infused water",571],
    ["5WyF0onJEfs","麻酱蘸料加腐乳和虾油","Sesame dip with fermented tofu and shrimp oil",439]
  ]},
  {name:["炸冰激凌","Deep-Fried Ice Cream"], aliases:"zhabingjiling 炸雪糕", editions:[
    ["3dBs_spFEqg","面包夹馅，用杯口压成圆形","Seal the bread rounds with a glass rim",221],
    ["NF30CVGHYAQ","吉士粉调脆皮糊","Custard powder in the crisp batter",298]
  ]},
  {name:["扣肉","Steamed Pork Belly"], aliases:"kourou", editions:[
    ["K996hCJHkJY","臭豆腐和红腐乳调酱","Stinky tofu and red fermented bean curd",538],
    ["Q7hjg9_GYmg","炸芋片与带皮猪肉交替码碗","Layer fried taro with skin-on pork slices",919],
    ["mYhbY1UQ-Zw","梅菜配五花肉的家常做法","Pork belly with preserved mustard greens"]
  ]},
  {name:["山东炒鸡","Shandong Chicken Stir-Fry"], aliases:"山東炒雞 shandongchaoji", editions:[
    ["-Ar32umP72Q","鸡腿块配黄豆酱，锅中焖面","Chicken legs and soybean paste with noodles",575],
    ["CwXtVakrS3o","小公鸡配双椒和青红花椒","Young rooster with chiles and two peppercorns",609]
  ]},
  {name:["滑溜里脊","Velveted Meat Slices"], aliases:"滑溜裏脊 hualiuliji", editions:[
    ["S403Plc0VgA","羊后腿肉上浆，配荸荠","Lamb leg with sliced water chestnuts",462],
    ["8YRl53ZEszY","蔬菜浸肉片，配冬笋","Vegetable-soaked pork with bamboo shoots",534]
  ]},
  {name:["酱猪蹄","Spice-Braised Pork Trotters"], aliases:"醬豬蹄 jiangzhuti", editions:[
    ["Fx0wUgMQWSo","红曲米煮水上色","Colored with red yeast rice infusion",500],
    ["L4DQ1HBfqG8","不加酱油，茶叶和松枝熏香","Tea and pine smoke, no soy sauce",756]
  ]},
  {name:["羊肉串","Lamb Skewers"], aliases:"yangrouchuan", editions:[
    ["84mKugr-wfA","羊腿肉配羊尾油，洋葱腌制","Onion-marinated lamb leg and tail fat",772],
    ["s6CMSTQcrmw","猴头菇裹孜然蛋糊，半煎半炸","Lion’s mane mushrooms in cumin batter",315]
  ]},
  {name:["炒方便面","Stir-Fried Instant Noodles"], aliases:"炒方便麵 chaofangbianmian", editions:[
    ["Y7KolMqdsZQ","葱油拌面焦炒，配肉丝浇头","Crisp scallion oil noodles with pork strips",259],
    ["Zs5QwiL0YOY","面煮至刚散开，留硬芯再炒","Drain the noodles while still firm",266]
  ]},
  {name:["番茄牛肉","Beef and Tomato Soup"], aliases:"fanqieniurou", editions:[
    ["qkjLHArTEHY","牛肋条和牛上脑等量清炖","Equal parts beef rib and chuck in clear broth",734],
    ["G4CBtbGBy8Q","二伯用冷水焯牛肉，推荐牛腩","Chef Sun’s cold-start blanch with brisket",252]
  ]},
  {name:["焦溜肉片","Crisp Meat Slices in Sauce"], aliases:"jiaoliuroupian", editions:[
    ["RTLN8KKt1Pk","牛肉厚切，三种粉调糊","Thick beef in a corn, potato and rice batter",1305],
    ["K5J5zD7rs2g","小魏师傅调生熟糊，炸出白酥壳","Chef Wei’s raw and cooked starch batter",422]
  ]},
  {name:["花生酪","Peanut Pudding"], aliases:"huashenglao 花生奶酪", editions:[
    ["1HWv9EfTYP4","糯米泡12小时，拌入枣泥","Soaked sticky rice and red date purée",310],
    ["gX5KsCIcloc","花生先炸，再配牛奶","Fried peanuts with milk",276]
  ]},
  {name:["拌三文鱼","Dressed Salmon"], aliases:"拌三文魚 bansanwenyu", editions:[
    ["bVzZgpeE1K8","鱼露、香茅与罗望子酱调汁","Fish sauce, lemongrass and tamarind",227],
    ["BV1cU9KBpEvc","鱼腥草配酸辣汁","Fish mint and a tangy chile dressing"]
  ]},
  {name:["煎三文鱼","Pan-Seared Salmon"], aliases:"煎三文魚 jiansanwenyu 香煎三文鱼", editions:[
    ["Tw3avL6jKWk","配白汁和香槟煮蔬菜","White sauce and vegetables with champagne",631],
    ["BV14i7nzcEiH","三文鱼配面，B站版","Salmon served with noodles · Bilibili"]
  ]},
  {name:["鸡肉串","Chicken Skewers"], aliases:"雞肉串 jirouchuan", editions:[
    ["hRCFDhaTdKc","鸡腿肉拌蛋清，煎至金黄","Egg-white coating, pan-fried until golden",366],
    ["K95brJD1fns","鸡腿先上浆，烹汁不勾芡","Starch-coated thighs with unthickened sauce",259]
  ]},
  {name:["咯吱","Tangshan Gezhi Bean Sheets"], aliases:"gezhi", editions:[
    ["NrD65NBya4c","菱形块煎香，陈醋调汁","Pan-fried diamonds with aged vinegar",247],
    ["BV1RuRQBzEoX","三种刀法，三种吃法","Three cuts and three preparations"]
  ]},
  {name:["麻酱糖饼","Sesame paste sugar pancakes"], aliases:"大爷糖饼 大爷家糖饼 majiang tangbing", editions:[
    ["TxfiUieKrm4","二八酱配四川红糖，附技巧摘记","Sesame-peanut paste and Sichuan brown sugar, partial notes",408],
    ["wb-K76tvaC77","大爷糖饼，微博原帖","Da Ye’s sugar pancakes, Weibo post"]
  ]},
  {name:["手搓冰粉","Hand-rubbed ice jelly"], aliases:"气泡冰粉 气泡手搓冰粉 bingfen", editions:[
    ["aqsjcXLtvIE","杨师傅手搓冰粉，附双语字幕","Chef Yang’s hand-rubbed ice jelly, timed captions",358],
    ["wb-JfBqKlTl0","气泡冰粉，微博原帖","Bubbly ice jelly, Weibo post"]
  ]},
  {name:["粽子","Zongzi"], aliases:"糉子 zongzi", editions:[
    ["KR4ikcdPuKM","红枣小粽和豆沙粽，两种包法","Two folds for red dates and red bean paste",410],
    ["V95DfBcN0J8","长条猪肉配酱油糯米","Long strips of pork and soy-seasoned rice",477],
    ["VIziQ3iuowM","苇叶裹小枣，米枣同泡","Reed leaves with soaked dates and rice",532],
    ["1Oo2nKa2obQ","鸡腿肉丁配马蹄，豆瓣酱腌味","Chicken in bean paste with water chestnuts",311]
  ]}
];
