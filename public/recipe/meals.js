const meal = {ids:[], adults:2, shared:false, servings:{}, yield:{}, edits:{}, checks:{},
  serve:'19:00', burners:2, extra:{}, done:{}}

function mealInit() {
  const {edition,...saved} = load('meal',{})
  // Earlier lists stored custom amounts by ingredient position.
  if (edition!==4 && saved.edits) {
    for (const id of Object.keys(saved.edits)) {
      const r=byId.get(id)
      for(const map of [!edition&&r?.previousItems,edition!==3&&r?.v2Items,r?.v3Items]){
        if (map) saved.edits[id] = Object.fromEntries(Object.entries(saved.edits[id])
          .filter(([i])=>map[i]>=0).map(([i,value])=>[map[i],value]))
      }
    }
  }
  Object.assign(meal,saved)
  meal.ids = [...new Set(meal.ids)].filter(id=>byId.has(id))
}
function persistMeal() {
  save('meal',{...meal,edition:4})
}

function portionCount(r) {
  return meal.servings[r.id] ?? meal.adults
}
function portionFactor(r) {
  const share = meal.shared && meal.ids.includes(r.id) ? 1 / meal.ids.length : 1
  return portionCount(r) / (meal.yield[r.id] || baseServings(r)) * share
}

function ingredientPart(r,i) {
  const factor = portionFactor(r)
  const edit = meal.edits[r.id]?.[i]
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
