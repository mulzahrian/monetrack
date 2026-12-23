export const rp=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n||0)
export const today=()=>new Date().toLocaleDateString('en-CA')
export const monthLabel=m=>new Date(m+'-01T00:00').toLocaleDateString('id-ID',{month:'long',year:'numeric'})
export const shift=(m,n)=>{const d=new Date(m+'-01T00:00');d.setMonth(d.getMonth()+n);return d.toLocaleDateString('en-CA').slice(0,7)}
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7)
