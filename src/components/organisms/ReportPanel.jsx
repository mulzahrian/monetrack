import {useEffect,useMemo,useState} from 'react'
import {Card,Icon} from '../atoms'
import {Bars,Donut,TrendChart} from '../molecules'
import {groupBy,sum,summary} from '../../utils/finance'
import {monthLabel,rp,shift} from '../../utils/format'

const monthsOf=year=>Array.from({length:12},(_,i)=>`${year}-${String(i+1).padStart(2,'0')}`)

export default function ReportPanel({db,data,month}){
  const [view,setView]=useState('monthly'),[year,setYear]=useState(month.slice(0,4))
  useEffect(()=>setYear(month.slice(0,4)),[month])
  const years=useMemo(()=>[...new Set([month.slice(0,4),...db.incomes.map(x=>x.date.slice(0,4)),...db.categories.map(x=>x.month.slice(0,4)),...db.withdrawals.map(x=>x.date.slice(0,4))])].sort().reverse(),[db,month])
  const annualTrend=monthsOf(year).map(m=>({m,...summary(db,m)}))
  const monthlyTrend=[-5,-4,-3,-2,-1,0].map(n=>{const m=shift(month,n);return {m,...summary(db,m)}})
  const annualIncome=sum(annualTrend,'income'),annualExpense=sum(annualTrend,'expense')
  const annualCategories=annualTrend.flatMap(t=>t.categories)
  const categoryTotals=Object.entries(annualCategories.reduce((out,c)=>({...out,[c.name]:(out[c.name]||0)+Number(c.deducted||0)}),{})).map(([label,value])=>({label,value})).sort((a,b)=>b.value-a.value)
  const annualIncomes=annualTrend.flatMap(t=>t.incomes)
  const annualSources=groupBy(annualIncomes,'source')
  const annualPeople=groupBy(annualIncomes,'owner')
  const selected=summary(db,month)
  return <div className="space-y-4">
    <Card title="Laporan keuangan" subtitle="Lihat pola keuangan dan temukan pengeluaran terbesar" icon="file-chart">
      <div className="flex flex-wrap items-center justify-between gap-3"><div className="inline-flex rounded-xl bg-slate-100 p-1"><button type="button" onClick={()=>setView('monthly')} className={`rounded-lg px-3 py-2 text-sm font-bold transition ${view==='monthly'?'bg-white text-ink shadow-sm':'text-slate-500'}`}>Bulanan</button><button type="button" onClick={()=>setView('yearly')} className={`rounded-lg px-3 py-2 text-sm font-bold transition ${view==='yearly'?'bg-white text-ink shadow-sm':'text-slate-500'}`}>Tahunan</button></div>
        {view==='yearly'&&<div className="flex items-center rounded-xl border border-slate-200 p-1"><button type="button" aria-label="Tahun sebelumnya" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-ink" onClick={()=>setYear(String(Number(year)-1))}><Icon name="chevron-left" size={16}/></button><select value={year} onChange={e=>setYear(e.target.value)} className="h-8 bg-transparent px-2 text-sm font-bold focus:outline-none">{years.map(y=><option key={y}>{y}</option>)}</select><button type="button" aria-label="Tahun berikutnya" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-ink" onClick={()=>setYear(String(Number(year)+1))}><Icon name="chevron-right" size={16}/></button></div>}
      </div>
    </Card>
    {view==='monthly'?<>
      <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-3xl border border-teal/15 bg-gradient-to-br from-teal/10 to-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-teal">Pemasukan</p><p className="mt-2 text-2xl font-extrabold text-teal">{rp(selected.income)}</p><p className="mt-1 text-xs text-slate-500">{monthLabel(month)}</p></div><div className="rounded-3xl border border-coral/15 bg-gradient-to-br from-coral/10 to-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-coral">Pengeluaran</p><p className="mt-2 text-2xl font-extrabold text-coral">{rp(selected.expense)}</p><p className="mt-1 text-xs text-slate-500">Anggaran + rincian</p></div><div className="rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/15 to-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-amber-700">Sisa</p><p className="mt-2 text-2xl font-extrabold text-amber-700">{rp(selected.rest)}</p><p className="mt-1 text-xs text-slate-500">Setelah pengeluaran</p></div></div>
      <Card title="Tren 6 bulan terakhir" subtitle="Perbandingan pemasukan dan pengeluaran" icon="pie" className="md:col-span-2"><TrendChart data={monthlyTrend}/></Card>
      <div className="grid gap-4 md:grid-cols-2"><Card title="Pemasukan per sumber" icon="arrow-down"><Bars data={groupBy(selected.incomes,'source')}/></Card><Card title="Pemasukan per orang" icon="users"><Bars data={groupBy(selected.incomes,'owner')} color="bg-gradient-to-r from-gold to-amber-400"/></Card></div>
      <Card title="Pengeluaran per kategori" subtitle="Bulan yang sedang dipilih" icon="pie"><Donut data={selected.categories.filter(c=>c.deducted).map(c=>({label:c.name,value:c.deducted}))}/></Card>
    </>:<>
      <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-3xl border border-teal/15 bg-gradient-to-br from-teal/10 to-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-teal">Total pemasukan</p><p className="mt-2 text-2xl font-extrabold text-teal">{rp(annualIncome)}</p><p className="mt-1 text-xs text-slate-500">Januari–Desember {year}</p></div><div className="rounded-3xl border border-coral/15 bg-gradient-to-br from-coral/10 to-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-coral">Total pengeluaran</p><p className="mt-2 text-2xl font-extrabold text-coral">{rp(annualExpense)}</p><p className="mt-1 text-xs text-slate-500">Anggaran + rincian</p></div><div className="rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/15 to-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-amber-700">Sisa tahunan</p><p className="mt-2 text-2xl font-extrabold text-amber-700">{rp(annualIncome-annualExpense)}</p><p className="mt-1 text-xs text-slate-500">Potensi tabungan tahun ini</p></div></div>
      <Card title={`Tren keuangan ${year}`} subtitle="Ringkasan pemasukan dan pengeluaran setiap bulan" icon="calendar"><TrendChart data={annualTrend}/></Card>
      <div className="grid gap-4 md:grid-cols-2"><Card title="Pengeluaran per kategori" icon="pie"><Donut data={categoryTotals}/></Card><Card title="Pemasukan per sumber" icon="arrow-down"><Bars data={annualSources}/></Card><Card title="Pemasukan per orang" icon="users"><Bars data={annualPeople} color="bg-gradient-to-r from-gold to-amber-400"/></Card><Card title="Ringkasan per bulan" icon="file-chart"><div className="max-h-80 overflow-auto"><table className="w-full text-sm"><thead><tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400"><th className="pb-2">Bulan</th><th className="pb-2 text-right">Masuk</th><th className="pb-2 text-right">Keluar</th></tr></thead><tbody>{annualTrend.map(t=><tr key={t.m} className="border-b border-slate-50"><td className="py-2 font-semibold">{monthLabel(t.m).split(' ')[0]}</td><td className="py-2 text-right font-semibold text-teal">{rp(t.income)}</td><td className="py-2 text-right font-semibold text-coral">{rp(t.expense)}</td></tr>)}</tbody></table></div></Card></div>
    </>}
    {view==='monthly'&&<Card title="Rincian pengeluaran" subtitle="Detail kategori dan transaksi" icon="target">{data.categories.map(c=><div key={c.id} className="mb-4 last:mb-0"><p className="flex justify-between font-extrabold"><span>{c.name}</span><span>{rp(c.deducted)}</span></p>{c.items.map(i=><p key={i.id} className="flex justify-between gap-2 pl-3 text-sm text-slate-600"><span>{i.name} ({i.date})</span><span className="shrink-0">{rp(i.amount)}</span></p>)}</div>)}{!data.categories.length&&<p className="text-sm text-slate-500">Belum ada pengeluaran.</p>}</Card>}
  </div>
}
