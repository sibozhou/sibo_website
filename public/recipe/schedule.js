// Offsets are whole minutes relative to serving. Each cook and equipment slot is [start, end).
const referenceOnly=r=>/醉蟹|酱蟹|辣酱螃蟹|生腌|杀生鱼|生鱼片|刺身/.test(r.z)
const heatTools=new Set([...burnerTools,'oven','rice','fryer','griddle','grill'])
const setupMinutes=4
const kitchenRoles={
  knife:['切配','Cutting'],prep:['备料','Prep'],cook:['掌勺','Cooking'],
  dough:['面点','Dough'],plate:['装盘','Plating']
}
function kitchenRole(r,i,tools){
  const text=r.s[i][0]
  if(tools.some(k=>heatTools.has(k)))return 'cook'
  if(i===r.s.length-1&&/[摆装码盛扣]盘|点缀|垫底|[摆码][在上好出]|[浇淋][在上酱汁卤]|撒[上点在青]|盘中加入|表面撒|组装|盛进/.test(text)&&
    !/炒(?!好)|烧热|热油|锅|火|收汁|收浓|烹入|炸(?!好)|烤一下|水淀粉|翻裹|焖|收好|收至|烧点|烫\d|勾|回炉|快速拌|冷藏定型/.test(text))return 'plate'
  if(/爆香|翻炒|炒热|趁热翻|大火|小火|快翻|烧开|出锅|关火|翻锅/.test(text))return 'cook'
  if(/和面(?!粉|条)|面团|揉面|揉成团|揉光滑|揉至光滑|面剂|面皮|擀|饺子皮|包馅|醒面|饧面|下剂|搓条|面片|发面/.test(text))return 'dough'
  if(tools.includes('knife')||/用刀斩|斩块|开背|剔除|去刺|去鳞|刮去|剪段|刀切|去筋/.test(text))return 'knife'
  return 'prep'
}
// Each row lists independently reviewed chains of prep, using zero-based
// recipe steps. All chains must finish before the next step can start.
const parallelPrep={
  "_IlxnazefTU":[[0],[1],[2]], // 鱼香鸡蛋
  "42vG_dVEBQg":[[0],[1]], // 水炒鲜贝鸡蛋
  "ENkAK0gNN2A":[[0],[1],[2],[3]], // 牛肉锅包肉
  "Tx6PZtPEKVQ":[[0],[1],[2]], // 牛肉焖饭
  "PGBH-yDsTR8":[[0],[1]], // 白切鸡
  "dnoWUwlPJ_k":[[0],[1]], // 老汤酱牛肉
  "lJ0MoUG-6oE":[[0],[1],[2],[3]], // 自来红自来白
  "Rd93d4nlTvA":[[0],[1,2]], // 蒸月饼
  "luQ9ykesDDs":[[0,1],[2,3]], // 三色彩蛋
  "-Ar32umP72Q":[[0],[1],[2]], // 山东炒鸡焖面
  "f6dYJkF34Qk":[[0],[1,2,3],[4]], // 牛舌饼
  "9aq1JX7orbo":[[0],[1]], // 葱花饼
  "SpoFxXHZ_Gs":[[0],[1]], // 宫保牛肋
  "u2wd3dJfypI":[[0],[1],[2]], // 辣味三汁焖锅
  "duk8IOYzz5I":[[1],[2],[3]], // 糖醋鱼条
  "jGAzWQBkxqc":[[0],[1],[2]], // 焦溜五花肉片
  "sXZrQKs0zkg":[[0],[1]], // 锅塌豆腐
  "9qC2H2iptnY":[[0],[1]], // 羽衣甘蓝天妇罗
  "sOs56X24q5U":[[0],[1]], // 金蒜煎烹牛柳粒
  "0qTgvM4wgG4":[[0],[1]], // 啫啫三文鱼头
  "ujZX5rtyiaw":[[1],[2]], // 芒奶虾
  "crztJ2WgYgc":[[0],[1,2]], // 豆椒肉丝
  "R7_eu024Wm8":[[2,3],[4]], // 尚酥令
  "X_dRuCDdpjY":[[0],[1]], // 宫保虾球
  "T7qONDNQ7WQ":[[0],[1]], // 葱油饼
  "0BIvuHIY_iw":[[0],[1]], // 猛火猪肝
  "Xl24OLyhKVw":[[1],[2],[3]], // 爆三样
  "8ZyFbQDmLG8":[[0,1],[2]], // 黑麻酱糖花卷
  "dYk5QUHtr0E":[[0],[1]], // 啫啫无骨鸡鲍鱼
  "6RGMMW49RE8":[[2],[3]], // 鸡里蹦
  "MJZZlFUW7dA":[[0],[1]], // 胡桃豆腐
  "1gCsr_CwYmU":[[0],[1]], // 清炖牛肉
  "5NC1JCHCQ-c":[[0],[1]], // 三汁焖锅
  "ns9WThm1zqc":[[1],[2,3]], // 内蒙烧卖
  "_BhvZmu_WAw":[[0],[1],[2]], // 熘肝尖
  "MnBCeY45xBg":[[2],[3],[4]], // 糖醋黄花鱼
  "VAq9DQVz3vE":[[0],[1]], // 干炒河粉
  "Z8Rb3j2QJuA":[[0],[1],[2]], // 啫啫鸡煲
  "rpM0aYMC0dA":[[1],[2]], // 碎米鸡丁
  "qXuAO6Jes_0":[[0],[1]], // 老北京炸酱面
  "1TxRp4Jnhi0":[[1],[2]], // 熘肝尖
  "RToKejePRJ8":[[3],[4]], // 干炒牛河
  "gjUJuDtxcA4":[[0],[1]], // 葱爆羊肉
  "djKuRnVBfqA":[[0,1],[2]], // 熏鱼
  "TRv5KoR1ypE":[[0],[1]], // 炸藕盒
  "n4DMMW9oTm0":[[0],[1]], // 酥炸大虾
  "77OvERF1RlQ":[[0],[1]], // 黑椒牛柳粒
  "XTs9KnK_m3Y":[[0,1],[2]], // 芹皇鲜鲍丝
  "ch26z-XbtHs":[[0],[1]], // 大妈白菜
  "zEMjMQ_43pY":[[0],[1]], // 河间包肉
  "ZUeVQlFhc3E":[[0],[1]], // 喜庆虾球
  "MRaCrtTPi1g":[[1,2],[3]], // 过油肉
  "D5QaMp0SiIM":[[0],[1]], // 炒肉片（羊肉）
  "1aVt99cIVDM":[[0],[1]], // 炒五花肉
  "B9no2ENTfb0":[[0],[1]], // 青芥罗氏虾
  "PnEQmmnObuw":[[0],[1,2]], // 川式烤鱼
  "QP7np4FjlT4":[[0],[1]], // 茄汆面
  "vNkX_XBedyQ":[[1],[2]], // 姜爆里脊丝
  "tf5b8Zq_3c8":[[1],[2],[3]], // 果味鱼
  "qLXKIyJqUVA":[[0],[1]], // 鱼香茄子
  "nbR_lpbcdWM":[[0],[1]], // 芒果黑椒牛肉粒
  "V95DfBcN0J8":[[0],[1]], // 长龙粽
  "nnbAuEKvxSM":[[1],[2]], // 鳜鱼狮子头
  "xwJf2J5SFd0":[[2,3],[4]], // 清炖狮子头
  "gNjNO0HHxI4":[[0],[1],[2]], // 紫龙脱袍
  "Pxq4hBIyyL4":[[0],[1]], // 水煮牛肉
  "WdosQpttnlI":[[2],[3]], // 吉庆有鱼
  "dQqQBkt6DGQ":[[0],[1,2]], // 醋溜白菜
  "SYf3Wx9GW8w":[[1],[2]], // 孜然羊肉
  "MfMOvOGmbjE":[[0],[1]], // 京酱肉丝
  "pLwoomU2pr8":[[0],[1]], // 羊肉汆面
  "wQ0TBkdNodU":[[1],[2]], // 泰式青木瓜沙拉
  "j1WKqNw6ih0":[[0],[1]], // 豆椒排骨
  "nVFE4PZZC6c":[[0],[1,2]], // 蟹黄大汤包
  "fSyNoyLnc7c":[[1],[2]], // 炸鸡
  "Yuq5-OwyXJ8":[[1],[2]], // 鱼香肉丝
  "JPrwgxjN2Gs":[[0],[1]], // 西瓜鸡
  "c6WRS8xSA-4":[[1],[2]], // 宫保鸡丁
  "ePrmgyQeZC4":[[1],[2]], // 姜汁鱼片
  "La11ztQA-y8":[[0],[1]], // 香橙荔枝虾球
  "_3EODpdDKQE":[[0],[1]], // 黄瓜三吃
  "LkcvpQQyZfM":[[0],[1],[2]], // 百花酿带子
  "oxImCEfQt6Y":[[1],[2]], // 西芹百合炒虾仁
  "7HjQVmqoFys":[[0],[1]], // 国宴蟹黄鱼丸
  "h39opPVlGKo":[[0],[1]], // 玉兰花酥
  "aWOgzwSN5Rk":[[0],[1,2]], // 辣子里脊（羊肉）
  "v-T0-O5IYYo":[[0],[1]], // 国宴干烧鱼
  "acB6eNH71Bk":[[0],[1],[2]], // 千岛脆白玉
  "oN-XHCryszw":[[0],[1]], // 老姜鸡汤
  "LhuV2UfUNmE":[[0],[1]], // 面果核桃
  "txfT0Pjq2zs":[[0],[1]], // 它似蜜
  "wsz72-S23Ww":[[0],[1]], // 蜜枣酥
  "hLJV6P6RyZs":[[0],[1]], // 炸猪排
  "dwI1TzmGT-8":[[0],[1]], // 锅包大虾
  "0I4YENM39Hs":[[0],[1]], // 脆爽腰花
  "zgQl4pgl-OQ":[[0],[1]], // 火燎鸭心
  "YjJEl27rHGc":[[0],[1]], // 醋溜苜蓿
  "Cjz1mp5TCgY":[[1],[2]], // 苹果派
  "n6hmsk0Y3s8":[[0],[1]], // 剁椒鱼
  "bfo-SHs2IYM":[[0],[1,2],[3]], // 虾仁饺子
  "t3zZXE1JAo0":[[0],[1]], // 水汆丸子
  "pBdzqQfAOCk":[[0],[1]], // 抓炒腰花
  "HPAsu-VyecI":[[0],[1]], // 香橙沙律虾
  "xSrx6KRGTtc":[[1,3],[2]], // 鱼香肉丝
  "lIa46QtI1vk":[[0],[1]], // 酱香饼
  "iX9RbV8dsEw":[[0,1],[2]], // 烧汁牛肉粒
  "QFl6TCQstEI":[[0,1],[2]], // 左宗棠鸡
  "qU7jyeTvT4Y":[[0],[1]], // 溜肉段
  "G_lp5owPq8c":[[0],[1]], // 鲅鱼饺子
  "oN0IeNenNIU":[[0],[1]], // 锅包肉
  "AslY-5omfPU":[[0],[1]], // 石锅豆腐
  "8ZPgsxG5VhU":[[1],[2]], // 熘鱼脯
  "klEuIxeOpuM":[[0],[1]], // 宫廷佛手卷
  "nH1czWvmY9o":[[1],[2]], // 糖油饼
  "t7w49-atqPE":[[1],[2]], // 鱼香鸡扒
  "BZhdXheAO_4":[[0],[1]], // 家乡小河鱼
  "pZM4asunpFM":[[0],[1]], // 滑蛋虾仁
  "MCnekERMgHU":[[0,1],[2]], // 芙蓉鸡片
  "9gjY2JtGRAM":[[2],[3]], // 小炒牛肉
  "P_k2gdtoD_8":[[0],[1]], // 烤五花肉
  "o2qJWK_sj3s":[[0],[1,2]], // 宫保虾球
  "BIxjLqBrH8A":[[0],[1]], // 鱼香蒸蛋
  "qSgmu7AdSjE":[[0],[1]], // 荠菜饺子
  "-duq0FIfowk":[[0],[1]], // 醋熘白菜
  "p7CExuQQWiA":[[0],[1]], // 榴莲酥
  "Mx7rSbsE3-s":[[0],[1]], // 鲍鱼茄盒
  "IKCLukES7-s":[[1],[2]], // 鸡豆花
  "G_xJARjG3lI":[[0,1,2],[3]], // 糊塌子
  "oKqSZtRm0NM":[[0],[1]], // 脆皮炸生蚝
  "QoluxOcb2lA":[[0],[1,2]], // 水煎包
  "DcpbK5BffQc":[[0,2],[1]], // 炸三角
  "FAH1mCZNRIg":[[1],[2]], // 椒盐猪排
  "085dZmraG4M":[[0],[1]], // 大爷肉饼
  "Dal0VbnlPDM":[[0],[1]], // 虾爆鳝
  "VReHIHL4rj4":[[1],[2]], // 鱼香脆皮虾
  "xTlNLLaaKh4":[[1],[2]], // 三杯鸡
  "yqwE6zO-hUA":[[0,1],[2,3]], // 宫保鸡丁
  "lZlxOoIpm1Q":[[0],[1]], // 西红柿炒蛋
  "BV1T5411W74R":[[0],[1],[2]], // 西瓜露配方
}
// Reviewed intervals where food stays in a vessel during another task.
// [first use, next use, keep burner] uses zero-based recipe steps. Transfers
// and genuinely separate batches must remain free to reuse the equipment.
const vesselHolds={
  D4_0QdgNolM:{pot:[0,8,true],griddle:[5,7]},gyxJh9be4ss:{pot:[0,2,true]},
  iuzLjyN4Dg4:{pot:[0,2,true]},ebXweSJ3ZTo:{pot:[1,3,true]},
  'zA-ylOJjLvg':{pot:[0,2,true]},'mYhbY1UQ-Zw':{pot:[0,2,true]},
  BXW0MD9Hk8c:{pot:[2,4]},XTs9KnK_m3Y:{pot:[3,5]},bVBr7rxqxqc:{pot:[1,4]},
  whZFfKtkrzM:{pan:[2,4,true]},U34_ZqrSrMc:{wok:[1,3,true]},
  hIOHFSY0Ycw:{wok:[1,3,true]},'7ZkYpoUrtrU':{wok:[4,6,true]},
  'gI-JRGfUjZs':{wok:[3,5,true]},'rDPlZTBzP-M':{wok:[2,4,true]},
  'tkKORKF-g-g':{wok:[2,6]},WIB_lPOX5PQ:{wok:[4,6]},z7X0H7LV8CU:{wok:[3,5]},
  J3Hfyjeaxpk:{steamer:[0,2,true]},SYS2OcRQBCI:{pressure:[3,6,true]},
  'T_L6-I8EkKE':{clay:[0,5]},vU7hmK1eQQg:{clay:[3,5]},'1WzIicKBCxs':{clay:[5,7]},
  fgFnTnB7zuA:{clay:[1,8]},'4-unNNxyOd0':{clay:[1,3]},'3v8Y4DNXg4M':{clay:[2,4]},
  '085dZmraG4M':{griddle:[2,4]},'vJlF-PzDrDw':{pressure:[0,2]},
  '3Evpw4PPhNU':{pressure:[1,3]},kLBSE3DFp3k:{pressure:[1,3]},
  '6M0b7zLQl8Q':{pressure:[2,4]},'3rDj7_x0bNc':{pressure:[1,5]},
  Z90pVDYL7yc:{pressure:[4,7]},vsU53pHfcl4:{pressure:[3,5]},
  tWua45ypfe0:{pressure:[2,4]},Ealk_a4Hdho:{pressure:[2,8]},
  '7uGCYtTkCwQ':{pressure:[0,2]},'v3nZmhE-zbQ':{pressure:[1,3]}
}
function dinnerPlan(recipes,burners,extra={},folded=false,portions=()=>2,cooks=1,assignments={},roles=[],leads={},asap=false,cookware={}){
  const excluded=[],jobs=[]
  for(const r of recipes){
    if(r.gap||!r.s.length||referenceOnly(r)){excluded.push(r);continue}
    const count=portions(r)
    const tasks=cookwareFor(r).flatMap(({tools,burner},i)=>{
      // Two alternative shaping methods in this episode.
      if(r.id==='T7qONDNQ7WQ'&&i===(folded?3:4))return []
      const time=stepTiming(r,i,count)
      // The boiled sea cucumbers soak in the refrigerator for five days.
      if(r.id==='bt2INhVy3zc'&&i===0)time.heatBeforeWait=true
      const added=extra[r.id]?.[i]||0
      return [{r,i,tools,burner,resources:tools.filter(k=>heatTools.has(k)),role:kitchenRole(r,i,tools),...time,minutes:time.minutes+added,added}]
    })
    for(const [key,[from,to,heat]] of Object.entries(vesselHolds[r.id]||{})){
      for(const s of tasks)if(s.i>from&&s.i<to&&!s.resources.includes(key)){
        s.held??=[]
        s.held.push(key)
        if(heat)s.holdBurner=true
      }
    }
    const firstHeat=tasks.findIndex(s=>s.resources.length)
    const split=firstHeat<0?tasks.length-1:firstHeat
    const prep=tasks.slice(0,split).map(s=>[s])
    const hot=tasks.slice(split)
    for(const [n,s] of tasks.entries()){
      s.needs=n?[tasks[n-1].i]:[]
      s.main=firstHeat<0?s===tasks.at(-1):s.resources.length>0
    }
    const branches=parallelPrep[r.id]
    if(branches){
      const start=Math.min(...branches.flat()),end=Math.max(...branches.flat())
      for(const chain of branches)for(const [n,i] of chain.entries())
        tasks[i].needs=n?[chain[n-1]]:tasks[start].needs
      tasks[end+1].needs=branches.map(chain=>chain.at(-1))
    }
    // These editions explicitly separate making the sauce, toasting pepper or
    // preparing the scallion oil from the final cooking sequence.
    const breakBefore={qXuAO6Jes_0:5,'l-aTFrsIVOA':1,T7qONDNQ7WQ:3}[r.id]
    if(breakBefore>split)prep.push(hot.splice(0,breakBefore-split))
    const last=tasks.at(-1)
    const length=hot.reduce((sum,s)=>sum+s.minutes,0)
    const immediate=/马上|立刻|趁热|趁脆|迅速|快速|翻炒/.test(r.s.slice(-2).map(s=>s[0]).join(''))
    const priority=last.wait||!last.resources.length?0:hot.some(s=>s.wait)?1:immediate?3:2
    jobs.push({hot,prep,priority,length})
  }

  jobs.sort((a,b)=>b.priority-a.priority||a.length-b.length)
  const stock={wok:cookware.woks||1,pot:cookware.pots||1,pan:cookware.pans||1}
  const planWith=counts=>planKitchen(jobs,burners,counts,cooks,assignments,roles,leads,asap)
  let best=planWith(stock)
  // Extra vessels can change which dish claims a burner first. Compare
  // smaller counts for each shared tool, reusing the same prepared jobs.
  for(const key of Object.keys(stock)){
    if(stock[key]===1)continue
    const demand=new Set(best.steps.filter(s=>s.resources.includes(key)).map(s=>s.r)).size
    for(let n=Math.min(stock[key],demand)-1;n>=1;n--){
      const shared=planWith({...stock,[key]:n})
      if(shared.start<=best.start)continue
      if(n===1)for(const s of [...shared.steps,...shared.events])if(s.resources.includes(key)){
        s.vessels??={}
        s.vessels[key]=1
      }
      best=shared
    }
  }
  return {...best,excluded}
}
function planKitchen(jobs,burners,stock,cooks,assignments,roles,leads,asap){
  const fixed={...leads,...assignments}
  const schedule=(...args)=>scheduleKitchenBlocks(jobs,burners,stock,...args)
  let plan=schedule(cooks,fixed)
  let soloStart=plan.start
  if(cooks>1&&jobs.length>1){
    // Retain the existing whole-dish schedule as a time benchmark.
    const owners=Object.fromEntries(plan.steps.map(s=>[s.r.id,s.cook]))
    if(plan.steps.some(s=>owners[s.r.id]!==s.cook)){
      const grouped=schedule(cooks,owners)
      if(grouped.start>=plan.start)plan=grouped
    }
    // Try one alternative: balance whole dishes, longest first. Include the
    // hot sequence and active prep so shorter dishes can share another cook.
    if(jobs.length>cooks){
      const load=Array(cooks).fill(0),balanced={...fixed},pending=[]
      for(const {hot,prep,length} of jobs){
        const id=hot[0].r.id,pin=fixed[id]
        const minutes=prep.flat().reduce((sum,s)=>sum+s.minutes-s.wait,length)
        if(Number.isInteger(pin)&&pin>=0&&pin<cooks)load[pin]+=minutes
        else pending.push({id,minutes})
      }
      for(const {id,minutes} of pending.sort((a,b)=>b.minutes-a.minutes)){
        balanced[id]=load.indexOf(Math.min(...load))
        load[balanced[id]]+=minutes
      }
      if(pending.some(({id})=>balanced[id]!==owners[id])){
        const alternative=schedule(cooks,balanced)
        if(alternative.start>plan.start)plan=alternative
      }
    }
    // Shared cookware may make a different order of long waits faster. Keep
    // the serial schedule as a feasible fallback with the same dish owners.
    const solo=schedule(1,{})
    soloStart=solo.start
    if(solo.start>plan.start){
      for(const s of [...solo.steps,...solo.events])s.cook=owners[s.r.id]
      plan=solo
    }
  }
  if(cooks>1&&jobs.length){
    const shared=schedule(cooks,assignments,roles,leads)
    const score=balanceKitchen(plan,cooks,assignments,roles,leads)
    const sharedScore=balanceKitchen(shared,cooks,assignments,roles,leads)
    if(shared.start>plan.start||shared.start===plan.start&&sharedScore>=score)plan=shared
  }
  if(asap){
    const forward=order=>schedule(cooks,assignments,roles,leads,true,order)
    const opening=p=>{
      const first=p.events.filter(e=>e.start===p.start)
      return first.length*(cooks+1)+new Set(first.map(e=>e.r)).size
    }
    let quick=forward()
    // Long tasks can block a shared pan. Try the previously feasible order
    // as a tie-breaker, keeping as many cooks busy at the start as possible.
    if(quick.start<plan.start&&cooks>1){
      const order=new Map(plan.steps.map(s=>[s.r.id+'/'+s.i,s.start]))
      const other=forward(order)
      if(other.start>quick.start&&opening(other)>=opening(quick))quick=other
    }
    if(quick.start>=plan.start||opening(quick)>opening(plan)){
      plan=quick
      if(cooks>1)balanceKitchen(plan,cooks,assignments,roles,leads)
    }
    soloStart=cooks>1?Math.max(soloStart,schedule(1,{},[],{},true).start):plan.start
  }
  return {...plan,savedMinutes:Math.max(0,plan.start-soloStart)}
}
function scheduleKitchenBlocks(jobs,burners,stock,cooks,assignments,roles,leads={},asap=false,order){
  const steps=[],events=[],busy=new Map(),load=Array(cooks).fill(0)
  const crew=load.map((_,i)=>i)
  // Count assigned work up front, even if that dish is placed later.
  for(const {hot,prep} of jobs){
    const pin=assignments[hot[0].r.id]
    if(crew.includes(pin))for(const s of [...hot,...prep.flat()])load[pin]+=s.minutes-s.wait
  }
  // Keep stove sequences together. Fit other dishes into a wait only if their
  // hands-on work, return actions, burner and cooking vessels are all free.
  let cursor=0
  function layout(block){
    const tasks=block.map(s=>({...s})),slots=[],actions=[],runs=[]
    let length=0
    function action(s,phase,start,end){
      actions.push({...s,phase,start,end})
      slots.push(['cook',start,end])
    }
    const first=tasks.find(s=>s.resources.length)
    // A continuous hot sequence is one assignment, including its returns.
    // Keep a distinct final garnish or cold assembly available for handoff.
    for(const s of tasks){
      if(first&&s.i>=first.i&&s.role==='prep')s.role='cook'
      s.unit=first&&s.role==='cook'?first.i:s.i
    }
    if(first&&!first.heatAfterWait){
      length=setupMinutes
      action(first,'setup',0,length)
    }
    for(const s of tasks){
      s.start=length
      length+=s.minutes
      s.end=length
      const resume=s.end-s.finish
      const heatStart=s.heatAfterWait?resume:s.start
      const heatEnd=s.heatBeforeWait?resume-s.wait:s.end
      // Keep one physical vessel from setup through consecutive uses, including
      // simmering. After a transfer a later step can take any available copy.
      for(const key of s.held?[...s.resources,...s.held]:s.resources){
        const lo=s!==first?heatStart:s.heatAfterWait?resume-setupMinutes:0
        if(!(stock[key]>1)){
          if(s===first)slots.push([key,lo,lo+setupMinutes])
          slots.push([key,heatStart,heatEnd])
          continue
        }
        const prev=runs.findLast(run=>run.key===key&&run.hi===lo)
        if(prev){prev.hi=heatEnd;prev.last=s.i}
        else runs.push({key,lo,hi:heatEnd,first:s.i,last:s.i})
      }
      if(s.burner||s.holdBurner)slots.push(['burner',heatStart,heatEnd])
      const begin=s.heatAfterWait?{...s,burner:false,tools:s.tools.filter(k=>!heatTools.has(k))}:s
      action(begin,'start',s.start,resume-s.wait)
      // Put setup just before heating, even if the soak started yesterday.
      const setupAt=s===first&&s.heatAfterWait?resume-setupMinutes:resume
      if(setupAt<resume)action(s,'setup',setupAt,resume)
      // Leave a minute to switch tasks at each edge of a usable wait.
      if(s.wait)slots.push(['cook',resume-s.wait,resume-s.wait+1],['cook',setupAt-1,setupAt])
      if(s.finish){
        const finish=s.heatBeforeWait?{...s,burner:false,resources:[],tools:s.tools.filter(k=>!heatTools.has(k))}:s
        action(finish,'return',resume,s.end)
      }
    }
    return {first,tasks,slots,actions,runs,length}
  }
  function place(block,boundary,preferred,tryBefore){
    const {first,tasks,slots,actions,runs,length}=asap?block:layout(block)
    // Reserve a feasible slot first. Role balancing can then move work
    // between available cooks without changing the times.
    const id=tasks[0].r.id
    const pin=assignments[id]??(tasks.some(s=>s.main)?leads[id]:undefined)
    const wants=c=>roles?.[c]?.includes(first?'cook':tasks[0].role)||false
    const candidates=crew.includes(pin)?[pin]:crew.slice().sort((a,b)=>
      wants(b)-wants(a)||(b===preferred)-(a===preferred)||load[a]-load[b])
    const resource=(key,c,b)=>key==='burner'?b:key==='cook'?'cook'+c:key
    let start=asap?tryBefore??Infinity:-Infinity,station=0,cook,picked
    const count=tasks.some(s=>s.burner)?burners:1
    for(const c of candidates)for(let b=1;b<=count;b++){
      // Setup may overlap the last prep, but cooking must wait for it.
      let at=asap?Math.max(cursor,boundary-tasks[0].start):boundary-length
      while(asap?at<start:at>start){
        let next=at
        for(const [key,lo,hi] of slots){
          const ranges=busy.get(resource(key,c,b))
          if(!ranges)continue
          for(const [a,z] of ranges)if(at+lo<z&&at+hi>a)next=asap?Math.max(next,z-lo):Math.min(next,a-hi)
        }
        // Probe each type independently. Only shift the block when every
        // copy is occupied, and only as far as the nearest opening.
        const available=[]
        if(next===at)for(const {key,lo,hi} of runs){
          let nearest=asap?Infinity:-Infinity
          for(let n=1;n<=stock[key];n++){
            let free=at
            for(const [a,z] of busy.get(key+n)||[]){
              if(at+lo<z&&at+hi>a)free=asap?Math.max(free,z-lo):Math.min(free,a-hi)
            }
            if(free===at){available.push(n);nearest=at;break}
            nearest=asap?Math.min(nearest,free):Math.max(nearest,free)
          }
          if(nearest!==at){next=nearest;break}
        }
        if(next===at){start=at;station=b;cook=c;picked=available;break}
        at=next
      }
    }
    // An ASAP probe compares ready blocks without reserving any resources.
    if(tryBefore!==undefined)return start
    for(const [key,lo,hi] of slots){
      const k=resource(key,cook,station)
      if(!busy.has(k))busy.set(k,[])
      busy.get(k).push([start+lo,start+hi])
      if(key==='cook'&&cook!==pin)load[cook]+=hi-lo
    }
    const work=[...tasks,...actions]
    for(const [i,run] of runs.entries()){
      const k=run.key+picked[i]
      if(!busy.has(k))busy.set(k,[])
      busy.get(k).push([start+run.lo,start+run.hi])
      for(const s of work)if(s.i>=run.first&&s.i<=run.last){
        s.vessels??={}
        s.vessels[run.key]=picked[i]
      }
    }
    for(const s of work){
      s.start+=start
      s.end+=start
      s.cook=cook
      if(s.burner&&s.phase!=='setup')s.station=station
    }
    steps.push(...tasks)
    events.push(...actions)
    // Another cook can finish the last prep while the stove cook sets out
    // the pan. Never count the setup time twice for the same person.
    return {deadline:roles?tasks[0].start:start,owner:cook,end:start+length}
  }
  if(asap){
    // Each dish has its own dependency graph. Prefer a first task per dish,
    // then the longest remaining chain when several tasks can start together.
    const pending=jobs.flatMap(({prep,hot})=>{
      const done=new Map(),remaining=new Map()
      const blocks=[...prep,hot].reverse().map(block=>{
        const needs=block[0].needs
        const length=block.reduce((n,s)=>n+s.minutes,remaining.get(block.at(-1).i)||0)
        for(const i of needs)remaining.set(i,Math.max(remaining.get(i)||0,length))
        const priority=order?-order.get(block[0].r.id+'/'+block[0].i):length
        return {block:layout(block),needs,priority,done}
      })
      blocks.sort((a,b)=>b.priority-a.priority)
      for(const job of blocks)job.first=job===blocks[0]
      return blocks
    }).sort((a,b)=>b.first-a.first||b.priority-a.priority)
    while(pending.length){
      let next=Infinity,pick,ready
      for(const job of pending){
        if(!job.needs.every(i=>job.done.has(i)))continue
        const from=Math.max(0,...job.needs.map(i=>job.done.get(i)))
        if(from-job.block.tasks[0].start>=next)continue
        const at=place(job.block,from,undefined,next)
        if(at>=next)continue
        next=at
        pick=job
        ready=from
        if(next===cursor)break
      }
      if(next>cursor){
        if(!cursor)pending.sort((a,b)=>b.priority-a.priority)
        cursor=next
        for(const [key,ranges] of busy)busy.set(key,ranges.filter(([,end])=>end>cursor))
      }
      const {end}=place(pick.block,ready)
      pick.done.set(pick.block.tasks.at(-1).i,end)
      pending.splice(pending.indexOf(pick),1)
    }
    // Match the existing timeline's offsets, including a final passive wait.
    const finish=Math.max(0,...steps.map(s=>s.end))
    for(const s of [...steps,...events]){
      s.start-=finish
      s.end-=finish
    }
    steps.sort((a,b)=>a.start-b.start)
    events.sort((a,b)=>a.start-b.start)
    return {steps,events,start:events[0]?.start||0}
  }
  // Reserve the most time-sensitive finishes first, working backwards from dinner.
  const pending=jobs.map(j=>{
    const id=j.hot[0].r.id
    const branches=roles&&!crew.includes(assignments[id])&&parallelPrep[id]
    return {...place(j.hot,0),prep:j.prep.slice(),branches}
  }).filter(j=>j.prep.length)
  while(pending.length){
    pending.sort((a,b)=>a.deadline-b.deadline)
    const job=pending.pop()
    const {branches,prep,deadline,owner}=job
    if(branches&&prep.length===Math.max(...branches.flat())+1){
      // Work backwards from the join. Schedule longer chains first so a
      // shorter chain can fit beside them, even with fewer cooks than chains.
      const length=chain=>chain.reduce((n,i)=>n+prep[i][0].minutes,0)
      const chains=branches.slice().sort((a,b)=>length(b)-length(a))
      const starts=chains.map(chain=>chain.reduceRight((next,i)=>
        place(prep[i],next.deadline,next.owner),{deadline,owner}))
      Object.assign(job,starts.sort((a,b)=>a.deadline-b.deadline)[0])
      prep.length=Math.min(...branches.flat())
    }else Object.assign(job,place(prep.pop(),deadline,owner))
    if(job.prep.length)pending.push(job)
  }
  steps.sort((a,b)=>a.start-b.start)
  events.sort((a,b)=>a.start-b.start)
  return {steps,events,start:events[0]?.start||0}
}

// Reassign at the same clock times. Count hands-on minutes only and keep
// every setup, post-wait return and minute of switching time with its cook.
function balanceKitchen(plan,cooks,assignments,roles,leads){
  const load=Array(cooks).fill(0),units=new Map()
  for(const e of plan.events){
    const key=e.r.id+'/'+e.unit
    if(!units.has(key))units.set(key,{cook:e.cook,r:e.r,role:e.role,minutes:0,slots:[],work:[]})
    const u=units.get(key)
    u.work.push(e)
    u.minutes+=e.end-e.start
    load[u.cook]+=e.end-e.start
    u.slots.push([e.start,e.end])
    if(e.phase==='start'&&e.wait){
      const resume=e.end+e.wait
      const setup=e.heatAfterWait&&plan.events.some(a=>a.r===e.r&&a.i===e.i&&a.phase==='setup')
      const back=resume-(setup?setupMinutes:0)
      u.slots.push([e.end,e.end+1],[back-1,back])
    }
  }
  for(const s of plan.steps)units.get(s.r.id+'/'+s.unit).work.push(s)
  const jobs=[...units.values()].sort((a,b)=>b.minutes-a.minutes)
  const preference=(c,u)=>roles[c]?.length?(roles[c].includes(u.role)?2:0):1
  let matched=0
  for(const u of jobs){
    const pin=assignments[u.r.id]??(u.work.some(s=>s.main)?leads[u.r.id]:undefined)
    if(Number.isInteger(pin)&&pin>=0&&pin<cooks)continue
    load[u.cook]-=u.minutes
    const choices=load.map((_,i)=>i).sort((a,b)=>preference(b,u)-preference(a,u)||
      load[a]-load[b]||(b===u.cook)-(a===u.cook))
    u.cook=choices.find(c=>c===u.cook||!jobs.some(v=>v.cook===c&&
      v.slots.some(([a,b])=>u.slots.some(([x,y])=>x<b&&y>a))))
    for(const s of u.work)s.cook=u.cook
    load[u.cook]+=u.minutes
    if(preference(u.cook,u)===2)matched+=u.minutes
  }
  // For an immediate hot finish, a helper can have the plate ready while
  // the cook stays at the stove. This is a planner task, like cookware setup.
  for(const s of plan.steps){
    if(s.role!=='cook'||s.i!==s.r.s.length-1||s.wait||load[assignments[s.r.id]]!==undefined)continue
    if(!/盛[出盘入碗]|装盘|出锅|摆盘|上桌|起锅装|点缀/.test(s.r.s[s.i][0]))continue
    const end=s.end,start=Math.max(s.start,end-2)
    const helper=load.map((_,i)=>i).filter(c=>c!==s.cook&&roles[c]?.includes('plate'))
      .sort((a,b)=>load[a]-load[b]).find(c=>!jobs.some(v=>v.cook===c&&
        v.slots.some(([a,b])=>start<b&&end>a)))
    if(helper===undefined)continue
    const lead=plan.events.find(e=>e.r===s.r&&e.i===s.i&&e.phase==='start')
    lead.partner=helper
    plan.events.push({r:s.r,i:s.i,phase:'serve',role:'plate',cook:helper,partner:s.cook,
      start,end,wait:0,tools:[],resources:[]})
    jobs.push({cook:helper,slots:[[start,end]]})
    load[helper]+=end-start
    matched+=end-start
  }
  plan.events.sort((a,b)=>a.start-b.start)
  return matched*2-Math.max(...load)
}
