export const sum=(a,k='amount')=>a.reduce((t,x)=>t+Number(x[k]||0),0)
export const summary=(db,month)=>{
  const incomes=db.incomes.filter(i=>i.date.startsWith(month))
  const categories=db.categories.filter(c=>c.month===month).map(c=>{
    const used=sum(c.items)
    return {...c,used,deducted:Math.max(c.budget,used),left:c.budget-used}})
  const income=sum(incomes), expense=sum(categories,'deducted')
  return {incomes,categories,income,expense,rest:income-expense}
}
export const savings=(db,upTo)=>{
  const months=[...new Set([...db.incomes.map(i=>i.date.slice(0,7)),...db.categories.map(c=>c.month)])].filter(m=>m<=upTo)
  const withdrawals=db.withdrawals.filter(w=>w.date.slice(0,7)<=upTo)
  const collected=months.reduce((t,m)=>t+summary(db,m).rest,0), taken=sum(withdrawals)
  return {collected,taken,balance:collected-taken}
}
export const groupBy=(a,k)=>Object.entries(a.reduce((o,x)=>({...o,[x[k]]:(o[x[k]]||0)+Number(x.amount)}),{})).map(([label,value])=>({label,value}))
