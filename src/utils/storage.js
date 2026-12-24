export const isValid=d=>d&&['incomes','categories','withdrawals'].every(k=>Array.isArray(d[k]))
export const exportJSON=d=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}))
  a.download=`monetrack-${new Date().toLocaleDateString('en-CA')}.json`;a.click();URL.revokeObjectURL(a.href)
}
