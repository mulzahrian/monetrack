import {Button,Icon} from '../atoms'
import {rp} from '../../utils/format'
export const Stat=({label,value,tone='',icon='wallet',hint})=><div className="rounded-3xl border border-border/70 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-secondary">{label}</p><p className={`mt-2 break-words text-lg font-extrabold tracking-tight sm:text-2xl ${tone}`}>{rp(value)}</p>{hint&&<p className="mt-1 text-xs text-secondary">{hint}</p>}</div><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${tone.includes('coral')?'bg-orange/10 text-orange':tone.includes('teal')?'bg-green/20 text-teal':'bg-gold/15 text-gold'}`}><Icon name={icon}/></span></div></div>
export const List=({items,onRemove,empty})=>items.length?<ul className="divide-y divide-slate-100">{items.map(i=><li key={i.id} className="flex items-center gap-2 py-2">
  <div className="min-w-0 flex-1"><p className="truncate font-semibold">{i.title}</p><p className="text-xs text-slate-500">{i.sub}</p></div>
  <span className="text-right text-sm font-bold tabular-nums">{rp(i.amount)}</span>
  <Button variant="danger" icon="trash" className="!min-h-9 !px-2" aria-label={'Hapus '+i.title} onClick={()=>confirm(`Hapus "${i.title}"?`)&&onRemove(i.id)}><span className="sr-only">Hapus</span></Button>
</li>)}</ul>:<p className="py-4 text-sm text-slate-500">{empty}</p>
export const Bars=({data,color='bg-teal'})=>{const max=Math.max(1,...data.map(d=>d.value))
  return data.length?<div className="space-y-4">{data.map(d=><div key={d.label}><div className="flex justify-between gap-2 text-sm"><span className="font-semibold">{d.label}</span><b className="tabular-nums">{rp(d.value)}</b></div>
    <div className="mt-2 h-3 rounded-full bg-slate-100"><div className={`h-full rounded-full ${color}`} style={{width:d.value/max*100+'%'}}/></div></div>)}</div>:<p className="text-sm text-slate-500">Belum ada data.</p>}
const COLORS=['#22C55E','#F97316','#FBBF24','#4ADE80','#A7F3D0','#D9F99D','#1E293B','#64748B']
export const Donut=({data,hollow=true})=>{const total=data.reduce((t,d)=>t+d.value,0);let at=0
  if(!total)return <p className="text-sm text-slate-500">Belum ada pengeluaran.</p>
  const stops=data.map((d,i)=>`${COLORS[i%8]} ${at}% ${at+=d.value/total*100}%`)
  return <div className="flex flex-col items-center gap-6 sm:flex-row">
    <div className="relative grid h-48 w-48 shrink-0 place-items-center rounded-full" style={{background:`conic-gradient(${stops})`}}>{hollow&&<div className="absolute inset-3 grid place-items-center rounded-full bg-white"><div className="text-center"><p className="text-xs font-semibold text-secondary">Total</p><p className="mt-1 text-sm font-extrabold">{rp(total)}</p></div></div>}</div>
    <ul className="w-full space-y-3 text-sm">{data.map((d,i)=><li key={d.label} className="flex items-center gap-2"><i className="h-3 w-3 shrink-0 rounded-full" style={{background:COLORS[i%8]}}/><span className="min-w-0 flex-1 truncate">{d.label}</span><b className="tabular-nums">{Math.round(d.value/total*100)}%</b><span className="w-28 text-right text-xs text-slate-500 tabular-nums">{rp(d.value)}</span></li>)}</ul></div>}
export const PieChart=({data})=><Donut data={data} hollow={false}/>

export const TrendChart=({data})=>{
  const width=760,height=250,left=42,right=18,top=18,bottom=42,chartW=width-left-right,chartH=height-top-bottom
  const max=Math.max(1,...data.flatMap(d=>[d.income,d.expense]))
  const x=i=>left+(data.length===1?chartW/2:i*(chartW/(data.length-1)))
  const y=v=>top+chartH-(v/max)*chartH
  const income=data.map((d,i)=>`${x(i)},${y(d.income)}`).join(' '),expense=data.map((d,i)=>`${x(i)},${y(d.expense)}`).join(' ')
  const monthShort=m=>new Date(m+'-01T00:00').toLocaleDateString('id-ID',{month:'short'}).replace('.','')
  return <div className="overflow-hidden rounded-2xl bg-slate-50/80 p-2 sm:p-4"><svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Grafik pemasukan dan pengeluaran per bulan">
    {[0,.25,.5,.75,1].map(n=><line key={n} x1={left} x2={width-right} y1={y(max*n)} y2={y(max*n)} stroke="#CBD5E1" strokeDasharray="4 6"/>)}
    <polyline points={`${left},${top+chartH} ${income} ${width-right},${top+chartH}`} fill="rgba(74,222,128,.15)" stroke="none"/>
    <polyline points={income} fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points={expense} fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    {data.map((d,i)=><g key={d.m}><circle cx={x(i)} cy={y(d.income)} r="4" fill="#fff" stroke="#22C55E" strokeWidth="3"/><circle cx={x(i)} cy={y(d.expense)} r="4" fill="#fff" stroke="#F97316" strokeWidth="3"/><text x={x(i)} y={height-14} textAnchor="middle" fontSize="12" fill="#64748B">{monthShort(d.m)}</text></g>)}
  </svg><div className="mt-1 flex justify-center gap-4 text-xs font-semibold text-slate-500"><span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-teal"/>Pemasukan</span><span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-coral"/>Pengeluaran</span></div></div>
}
