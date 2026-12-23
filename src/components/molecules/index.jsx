import {Button} from '../atoms'
import {rp} from '../../utils/format'
export const Stat=({label,value,tone=''})=><div className="rounded-2xl bg-white p-4"><p className="text-sm text-slate-500">{label}</p><p className={`break-words text-lg font-extrabold sm:text-2xl ${tone}`}>{rp(value)}</p></div>
export const List=({items,onRemove,empty})=>items.length?<ul className="divide-y divide-slate-100">{items.map(i=><li key={i.id} className="flex items-center gap-2 py-2">
  <div className="min-w-0 flex-1"><p className="truncate font-semibold">{i.title}</p><p className="text-xs text-slate-500">{i.sub}</p></div>
  <span className="text-sm font-semibold">{rp(i.amount)}</span>
  <Button variant="danger" className="!px-2" aria-label={'Hapus '+i.title} onClick={()=>confirm(`Hapus "${i.title}"?`)&&onRemove(i.id)}>Hapus</Button>
</li>)}</ul>:<p className="py-4 text-sm text-slate-500">{empty}</p>
export const Bars=({data,color='bg-teal'})=>{const max=Math.max(1,...data.map(d=>d.value))
  return data.length?<div className="space-y-3">{data.map(d=><div key={d.label}><div className="flex justify-between gap-2 text-sm"><span>{d.label}</span><b>{rp(d.value)}</b></div>
    <div className="mt-1 h-3 rounded bg-slate-100"><div className={`h-full rounded ${color}`} style={{width:d.value/max*100+'%'}}/></div></div>)}</div>:<p className="text-sm text-slate-500">Belum ada data.</p>}
const COLORS=['#0f766e','#c2413b','#e9a820','#3b5bdb','#9c36b5','#2b8a3e','#e8590c','#495057']
export const Donut=({data})=>{const total=data.reduce((t,d)=>t+d.value,0);let at=0
  if(!total)return <p className="text-sm text-slate-500">Belum ada pengeluaran.</p>
  const stops=data.map((d,i)=>`${COLORS[i%8]} ${at}% ${at+=d.value/total*100}%`)
  return <div className="flex flex-col items-center gap-4 sm:flex-row">
    <div className="relative h-44 w-44 shrink-0 rounded-full" style={{background:`conic-gradient(${stops})`}}><div className="absolute inset-10 rounded-full bg-white"/></div>
    <ul className="w-full space-y-1 text-sm">{data.map((d,i)=><li key={d.label} className="flex items-center gap-2"><i className="h-3 w-3 rounded-sm" style={{background:COLORS[i%8]}}/><span className="flex-1">{d.label}</span><b>{Math.round(d.value/total*100)}%</b></li>)}</ul></div>}
