// Editorial estimates from the instructions for this edition, independent of serving size.
const skillTests=[
  [5,/整(?:鸡|鸭|鱼|禽)(?:先|整只)?(?:去骨|脱骨)|整[形只张]?脱骨|(?:剔骨|去骨|脱骨)不破皮/,'整只脱骨','Whole deboning'],
  [5,/鸡胸肉泥.{0,25}加入汤|鸡脯去油后剁碎.{0,30}砸进锅|澄清汤|吊清汤|倒入扫子|扫汤|鸡茸扫/,'吊清汤','Stock clarification'],
  [5,/细如发丝|头发丝|穿针|菊花刀|松鼠花刀/,'精细刀工','Precision cuts'],
  [4,/熬糖浆|裹糖稀|熬糖稀|糖液[^。]{0,30}(?:拉丝|筷子)|炒(?:出|成|好|制)?糖色|熬(?:成|制|出)?糖色|拔丝|挂霜|翻砂|糖浆[^。]{0,30}(?:泡|色|温)/,'控糖温','Sugar stages'],
  [4,/复炸|再炸一次|重油炸|炸第[二三]|炸两遍|再入油锅|分次浸炸/,'分次油炸','Multiple frying stages'],
  [4,/打花刀|剞|十字花刀|麦穗刀|批成薄片|片成薄片|改[为成]花刀/,'精细切片或花刀','Thin slicing or scoring'],
  [4,/拆骨|剔骨|去鱼骨|鱼肉[^。]{0,10}去刺/,'拆骨','Deboning'],
  [4,/开酥|水油皮|油酥皮|套酥|包酥|擀[^。]*折[^。]*擀|抻面|拉面|削面刀|削入锅|削出面|按拍成圆薄皮/,'起酥、制皮或手制面条','Lamination, thin wrappers or hand-shaped noodles'],
  [4,/水温分别爆|推炒全程|一直用勺背搅动/,'精确控温和计时','Precise heat and timing'],
  [4,/快速炒|旺火翻炒|大火翻炒|大火.{0,3}秒|爆炒|大火快炒|旺火快炒|大火快速翻炒|快速滑炒|冲油|油爆/,'旺火快炒','High-heat timing'],
  [3,/炸至|炸到|下油锅|油锅炸|炸出料油|油炸|浸炸|过油|滑油|油温|成热|炸熟|炸制|炸透/,'控油温','Oil temperature'],
  [3,/上浆|挂糊|裹糊|勾芡|淀粉浆|水淀粉|碗芡|薄芡/,'上浆或勾芡','Coating or thickening'],
  [3,/饧面|和面(?!粉|条|都)|包饺子|收口包严|挤丸|团成|上劲|面团|发酵|醒发|揉面|揉成.*团|擀|包(?:成|入)(?!(?:调|香)?料包)|包馅|打发|挤[^。]*丸子/,'面团或成形','Dough or shaping'],
  [3,/高压锅|压力锅|气阀|上汽后压|上压|完全泄压/,'压力烹饪','Pressure cooking'],
  [3,/收汁|收浓|收稠/,'收汁','Sauce reduction'],
  [3,/去骨|去刺/,'去骨或去刺','Removing bones'],
  [3,/开水中烫[^。]{0,15}冰水|油水分离|反油|煸出油|油淋/,'火候控制','Heat control'],
  [2,/空气炸锅|煮|炒|煎|烧|熬|焯|炖|焖|煨|烙|蒸|烤|烫|汆|煸|烧开|加热|小火|热油/,'基础加热','Basic stovetop or oven work'],
  [2,/切丝|切细|切薄片|切末|切丁|剁|切碎|去壳|切条/,'基础刀工','Basic knife work']
]
function complexity(r){
  const count=new Set(r.i.map(([z])=>ingredientKey(z)).filter(k=>!/^(?:冰|凉|温|热|常温|开|纯净|矿泉)?水$/.test(k))).size
  const variety=count?1+[6,10,15,20].filter(limit=>count>limit).length:null
  const method=r.s.map(s=>s[0]).join('。').replace(/（高压锅\d+分钟）/g,'').replace(/(?:不用|无需|不必|不要|不能|不用再)[^，。；]*/g,'')
  const tests=skillTests.filter(([,re])=>re.test(method))
  const tech=method?tests[0]?.[0]||1:null
  const reason=tech?(tests.length?tests[0].slice(2):['简单处理','Simple preparation']):null
  const complete=!r.gap&&['edited','guide','captions'].includes(r.level)
  return {tech,variety,count,reason,score:complete&&tech&&variety?(tech+variety)/2:null}
}
const scoreOrders={
  score:['日常烹饪 · 综合难度最低','Lowest complexity'],
  tech:['初次尝试 · 技法最简单','Easiest technique'],
  count:['少买几样 · 食材种类最少','Fewest ingredients'],
  challenge:['练习高难技法','Advanced techniques']
}
function orderByScore(rows,key){
  const value=a=>key==='challenge'?-a.tech:a[key]
  rows.sort(({rating:a},{rating:b})=>{
    if(a.score===null||b.score===null)return (a.score===null)-(b.score===null)
    return value(a)-value(b)||a.score-b.score||a.count-b.count
  })
}
function scoreLine(r,compact=false){
  const {score,tech,count,variety,reason}=r.rating
  const rated=score!==null
  const label=rated?t('难度 ','Complexity ')+score+' / 5':t('未评分 · 资料不全','Unrated · Incomplete')
  const technique=tech?t('技法 '+tech+'/5','Technique '+tech+'/5'):''
  const ingredients=count?t(count+' 种食材',count+(count===1?' ingredient':' ingredients')):''
  return `<div class="rating ${rated?'':'unrated'}">
    <strong>${label}</strong>
    ${!rated||compact?'':`<span>${technique} · ${t(...reason)}</span>
      <span>${t('食材 '+variety+'/5 · '+count+' 种','Variety '+variety+'/5 · '+ingredients)}</span>`}
    ${!rated&&!compact&&(tech>1||count)?`<span>${t('已核实部分','Documented only')} · ${[tech>1?technique+' · '+t(...reason):'',ingredients].filter(Boolean).join(' · ')}</span>`:''}
    ${rated&&compact?`<span>${technique} · ${ingredients}</span>`:''}
  </div>`
}
function scoreHelp(){
  return `<details class="score-help"><summary>${t('难度怎么算？','How is complexity scored?')}</summary>
    <p>${t('综合难度是技法和食材两项的平均分。技法按步骤中识别出的最高要求估算，1 为简单处理，2 为基础刀工或加热，3 为上浆、勾芡或控油温，4 为复炸、炒糖色等，5 为整只脱骨等精细技法。','The score averages technique and variety. Technique uses the most demanding task identified in the steps. 1 covers simple preparation, 2 basic cuts or heating, 3 coating, thickening or oil control, 4 multiple frying stages or sugar work, and 5 precision work such as whole deboning.')}</p>
    <p>${t('食材按清单去重，含调料，不计清水。1–6、7–10、11–15、16–20、21 种以上分别为 1 至 5 分。人数和用量不改变分数。分数为备餐参考，不代表时长或食材价格。资料不全的版本不参与排名。','Count distinct listed ingredients including seasonings, excluding plain water. The five bands are 1–6, 7–10, 11–15, 16–20 and 21+. Servings do not affect the score. These are planning estimates, independent of cooking time and price. Incomplete versions are unranked.')}</p>
  </details>`
}
