const KEY='monetrack'
export const empty={version:1,incomes:[],categories:[],withdrawals:[]}
export const isValid=d=>d&&['incomes','categories','withdrawals'].every(k=>Array.isArray(d[k]))
export const load=()=>{
  const raw=localStorage.getItem(KEY)
  try{const d=JSON.parse(raw);if(isValid(d))return d}catch{}
  if(raw)localStorage.setItem(KEY+'-rusak',raw)
  return empty
}
export const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch{alert('Gagal menyimpan. Segera ekspor data kamu.')}}
export const exportJSON=d=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}))
  a.download=`monetrack-${new Date().toLocaleDateString('en-CA')}.json`;a.click();URL.revokeObjectURL(a.href)
}
