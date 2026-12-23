import {useState} from 'react'
import useMoney from '../hooks/useMoney'
import AppLayout from '../components/templates/AppLayout'
import IncomePanel from '../components/organisms/IncomePanel'
import ExpensePanel from '../components/organisms/ExpensePanel'
import SavingsPanel from '../components/organisms/SavingsPanel'
import ReportPanel from '../components/organisms/ReportPanel'
import {Button,Card} from '../components/atoms'
import {Stat} from '../components/molecules'
import {savings,summary} from '../utils/finance'
import {monthLabel,rp,shift,today} from '../utils/format'
import {exportJSON,isValid} from '../utils/storage'
const TABS=['Ringkasan','Masuk','Keluar','Tabungan','Laporan']
export default function MoneyPage(){
  const money=useMoney(),{db,setDb}=money
  const [tab,setTab]=useState(TABS[0]),[month,setMonth]=useState(today().slice(0,7))
  const data=summary(db,month),saving=savings(db,month)
  const date=today().startsWith(month)?today():month+'-01'
  const props={...money,data,month,date,saving}
  const importFile=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return
    try{const d=JSON.parse(await file.text());if(!isValid(d))throw 0
      if(confirm('Data di perangkat ini akan diganti dengan isi file. Lanjutkan?'))setDb(d)
    }catch{alert('File bukan data Monetrack yang valid.')}}
  const spent=data.income?Math.min(100,data.expense/data.income*100):data.expense?100:0
  const header=<header className="rounded-2xl bg-ink p-4 text-white sm:p-6">
    <div className="flex items-center justify-between"><h1 className="text-lg font-extrabold">Monetrack</h1>
      <div className="flex items-center"><button className="h-10 w-10" aria-label="Bulan sebelumnya" onClick={()=>setMonth(shift(month,-1))}>‹</button>
      <span className="w-32 text-center text-sm font-semibold">{monthLabel(month)}</span>
      <button className="h-10 w-10" aria-label="Bulan berikutnya" onClick={()=>setMonth(shift(month,1))}>›</button></div></div>
    <p className="mt-4 text-sm text-slate-300">Sisa bulan ini</p><p className="text-3xl font-extrabold sm:text-4xl">{rp(data.rest)}</p>
    <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-white/20">{(data.income>0||data.expense>0)&&<><div className="bg-coral" style={{width:spent+'%'}}/><div className="flex-1 bg-gold"/></>}</div>
    <p className="mt-2 text-xs text-slate-300">{Math.round(spent)}% pemasukan sudah dipakai atau dianggarkan</p></header>
  return <AppLayout header={header} tabs={TABS} tab={tab} onTab={setTab}>
    {tab==='Ringkasan'&&<><div className="grid grid-cols-2 gap-3"><Stat label="Pemasukan" value={data.income} tone="text-teal"/><Stat label="Pengeluaran" value={data.expense} tone="text-coral"/></div>
      <Stat label="Saldo tabungan s.d. bulan ini" value={saving.balance}/>
      <Card title="Cadangan data"><p className="mb-3 text-sm text-slate-600">Data tersimpan di browser ini. Ekspor file JSON secara rutin, atau untuk memindahkannya ke HP lain.</p>
        <div className="flex flex-wrap gap-2"><Button onClick={()=>exportJSON(db)}>Ekspor JSON</Button>
        <label className="flex min-h-[40px] cursor-pointer items-center rounded-lg border border-slate-300 px-4 text-sm font-semibold">Impor JSON<input type="file" accept=".json,application/json" onChange={importFile} className="sr-only"/></label></div></Card></>}
    {tab==='Masuk'&&<IncomePanel {...props}/>}
    {tab==='Keluar'&&<ExpensePanel key={month} {...props}/>}
    {tab==='Tabungan'&&<SavingsPanel {...props}/>}
    {tab==='Laporan'&&<ReportPanel {...props}/>}
  </AppLayout>
}
