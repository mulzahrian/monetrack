import {Card} from '../atoms'
import {Bars,Donut} from '../molecules'
import {groupBy,summary} from '../../utils/finance'
import {monthLabel,rp,shift} from '../../utils/format'
export default function ReportPanel({db,data,month}){
  const trend=[-5,-4,-3,-2,-1,0].map(n=>{const m=shift(month,n);return {m,...summary(db,m)}})
  const max=Math.max(1,...trend.flatMap(t=>[t.income,t.expense]))
  return <div className="grid gap-4 md:grid-cols-2">
    <Card title="Pemasukan per sumber"><Bars data={groupBy(data.incomes,'source')}/></Card>
    <Card title="Pemasukan per orang"><Bars data={groupBy(data.incomes,'owner')} color="bg-gold"/></Card>
    <Card title="Pengeluaran per kategori" className="md:col-span-2"><Donut data={data.categories.filter(c=>c.deducted).map(c=>({label:c.name,value:c.deducted}))}/></Card>
    <Card title="6 bulan terakhir (hijau masuk, merah keluar)" className="md:col-span-2">
      <div className="flex h-44 items-end gap-2">{trend.map(t=><div key={t.m} className="flex h-full flex-1 flex-col text-center text-xs">
        <div className="flex flex-1 items-end justify-center gap-1">{[['income','bg-teal'],['expense','bg-coral']].map(([k,c])=><div key={k} title={rp(t[k])} className={`w-1/3 rounded-t ${c}`} style={{height:t[k]/max*100+'%'}}/>)}</div>{monthLabel(t.m).slice(0,3)}</div>)}</div></Card>
    <Card title="Rincian pengeluaran" className="md:col-span-2">{data.categories.map(c=><div key={c.id} className="mb-3">
      <p className="flex justify-between font-extrabold"><span>{c.name}</span><span>{rp(c.deducted)}</span></p>
      {c.items.map(i=><p key={i.id} className="flex justify-between gap-2 pl-3 text-sm text-slate-600"><span>{i.name} ({i.date})</span><span>{rp(i.amount)}</span></p>)}
    </div>)}{!data.categories.length&&<p className="text-sm text-slate-500">Belum ada pengeluaran.</p>}</Card></div>
}
