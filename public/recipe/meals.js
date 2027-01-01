const meal = {ids:[], adults:2, kids:0, servings:{}, yield:{}, edits:{}, checks:{},
  serve:'19:00', burners:2, cooks:1, cookNames:[], cookRoles:[], leads:{}, owners:{}, extra:{}, done:{}}

function mealInit() {
  const {edition=0,...saved} = load('meal',{})
  delete saved.shared
  // Earlier lists stored custom amounts by ingredient position.
  if (edition<7 && saved.edits) {
    for (const id of Object.keys(saved.edits)) {
      const r=byId.get(id)
      for(const map of [!edition&&r?.previousItems,edition<3&&r?.v2Items,edition<4&&r?.v3Items,edition<5&&r?.v4Items,r?.v6Items]){
        if (!map) continue
        const edits={}
        for(const [i,value] of Object.entries(saved.edits[id])){
          const j=map[i]
          if(!(j>=0))continue
          // A cook may have entered separate amounts for both names of sesame oil.
          const prior=edits[j]
          edits[j]=prior&&map===r.v4Items?prior.map((v,k)=>v+'+'+value[k]):value
        }
        saved.edits[id]=edits
      }
    }
  }
  // This slot used to repeat the pork mixture. Its new ingredient is sugar.
  if(edition<6&&saved.edits?.fgFnTnB7zuA)delete saved.edits.fgFnTnB7zuA[11]
  if(saved.edits?.['6M0b7zLQl8Q'])delete saved.edits['6M0b7zLQl8Q'][8]
  Object.assign(meal,saved)
  meal.ids = [...new Set(meal.ids)].filter(id=>byId.has(id))
  // Older per-dish overrides stored just the adult count.
  for(const [id,n] of Object.entries(meal.servings))
    if(typeof n==='number')meal.servings[id]={adults:n,kids:0}
}
function persistMeal() {
  if(typeof kitchen!=='undefined'&&kitchen)return syncKitchen()
  save('meal',{...meal,edition:7})
}

function dinerCounts(id) {
  return meal.servings[id] ?? meal
}
function setDinerCount(id,group,n) {
  if(!Number.isSafeInteger(n)||n<0)return
  const {adults,kids}=dinerCounts(id)
  const counts={adults,kids,[group]:n}
  if(!counts.adults&&!counts.kids)return
  if(id!=='all'){
    meal.servings[id]=counts
    return
  }
  meal[group]=n
  // Keep the other count when a dish has a custom headcount.
  for(const key of meal.ids){
    const custom=meal.servings[key]
    if(!custom)continue
    custom[group]=n
    if(!custom.adults&&!custom.kids)delete meal.servings[key]
  }
}
function adultPortions({adults,kids}) {
  // A single kitchen estimate, not an individual nutrition target.
  return adults+kids/2
}
function portionCount(r) {
  return adultPortions(dinerCounts(r.id))
}
function portionFactor(r) {
  return portionCount(r) / (meal.yield[r.id] || baseServings(r))
}

// Room edits use unversioned numeric keys. Reserve 8 for old butter amounts and 9999 for water.
function amountSlot(r,i) {
  // Do not carry a saved catfish quantity over to silver carp.
  if(r.id==='7HjQVmqoFys'&&i===0)return 9995
  // Fresh onion, garlic and chiles have different units from the powders and hot sauce.
  if(r.id==='8aW1k03CLHk')return ({2:9996,3:9997,13:9998})[i]??i
  return r.id==='6M0b7zLQl8Q'&&i===8?9999:i
}
function ingredientPart(r,i) {
  const factor = portionFactor(r)
  const edit = meal.edits[r.id]?.[amountSlot(r,i)]
  if (edit) return {a:edit[0], b:edit[1], factor, origin:'custom'}
  const [,,a,b] = r.i[i]
  if (a || b) return {a,b,factor,origin:'source'}
  const estimate = estimatedAmount(r,i)
  // Restore the estimated original batch before applying any yield override.
  if (estimate) return {a:estimate[0], b:estimate[1], factor:baseServings(r)*factor, origin:'estimate'}
  return {a,b,factor,origin:'unknown'}
}

function shoppingList() {
  const rows = new Map()
  for (const id of meal.ids) {
    const r = byId.get(id)
    r.i.forEach(([z,e],i)=>{
      const key = ingredientKey(z)
      if (!rows.has(key)) rows.set(key,{key,z,e,parts:[]})
      rows.get(key).parts.push({...ingredientPart(r,i),r,i})
    })
  }
  const labels = {水:'Water',油:'Cooking oil',大葱:'Chinese bunching onions',香葱:'Small scallions',葱:'Scallions'}
  return [...rows.values()].map(row=>{
    if (row.parts.length>1 && labels[row.key]) row.e=labels[row.key]
    const amount=scaledAmounts(row.parts)
    // A ratio or an unknown amount can look identical even when the menu changes.
    const check=amount[2] ? JSON.stringify([amount[0],row.parts.map(p=>[p.r.id,p.factor])]) : amount[0]
    return {...row,amount,check}
  })
}
