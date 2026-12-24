import {useState} from 'react'
import logo from '../assets/logo.png'
import LoginPage from './LoginPage'
import {logout} from '../services/firebase'
import useMoney from '../hooks/useMoney'
import AppLayout from '../components/templates/AppLayout'
import IncomePanel from '../components/organisms/IncomePanel'
import ExpensePanel from '../components/organisms/ExpensePanel'
import SavingsPanel from '../components/organisms/SavingsPanel'
import ReportPanel from '../components/organisms/ReportPanel'
import {Button,Card,Icon} from '../components/atoms'
import {Stat} from '../components/molecules'
import {savings,summary} from '../utils/finance'
import {monthLabel,rp,shift,today} from '../utils/format'
import {exportJSON,isValid} from '../utils/storage'
const TABS=['Ringkasan','Masuk','Keluar','Tabungan','Laporan']
export default function MoneyPage(){
  const money=useMoney(),{db}=money
  const [tab,setTab]=useState(TABS[0]),[month,setMonth]=useState(today().slice(0,7))
  if(money.error)return <LoginPage message={money.error==='permission-denied'?'Akun ini tidak diizinkan. Cek email di Security Rules.':'Gagal memuat data: '+money.error} action={logout} label="Keluar"/>
  if(!money.ready)return <LoginPage message="Menyinkronkan data keuangan..." loading/>
  const data=summary(db,month),saving=savings(db,month)
  const date=today().startsWith(month)?today():month+'-01'
  const props={...money,data,month,date,saving,onMonthChange:setMonth}
  const importFile=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return
    try{const d=JSON.parse(await file.text());if(!isValid(d))throw 0
      if(confirm('Isi file akan digabungkan ke data bersama. Lanjutkan?'))money.importData(d)
    }catch{alert('File bukan data Monetrack yang valid.')}}
  const spent=data.income?Math.min(100,data.expense/data.income*100):data.expense?100:0
  const header=<header className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-ink to-green p-5 text-white shadow-xl shadow-ink/15 sm:p-7">
    <div className="relative flex items-center justify-between"><div className="flex items-center gap-3"><img src={logo} alt="Monetrack" className="h-14 w-auto max-w-[170px] object-contain object-left"/><p className="hidden text-xs font-medium text-mint/80 sm:block">Keuangan keluarga lebih terarah</p></div>
      <div className="flex items-center"><button className="h-10 w-10" aria-label="Bulan sebelumnya" onClick={()=>setMonth(shift(month,-1))}>‹</button>
      <span className="w-32 text-center text-sm font-semibold">{monthLabel(month)}</span>
      <button className="h-10 w-10" aria-label="Bulan berikutnya" onClick={()=>setMonth(shift(month,1))}>›</button></div></div>
    <p className="relative mt-8 text-sm text-mint/80">Sisa bulan ini</p><p className="relative text-3xl font-extrabold tracking-tight sm:text-5xl">{rp(data.rest)}</p>
    <div className="relative mt-6 flex h-3 overflow-hidden rounded-full bg-white/15">{(data.income>0||data.expense>0)&&<><div className="bg-coral" style={{width:spent+'%'}}/><div className="flex-1 bg-gradient-to-r from-gold to-amber-300"/></>}</div>
    <div className="relative mt-2 flex justify-between gap-2 text-xs text-mint/80"><span>{Math.round(spent)}% terpakai atau dianggarkan</span><span>{rp(data.income)} masuk</span></div></header>
  return <AppLayout header={header} tabs={TABS} tab={tab} onTab={setTab}>
    {tab==='Ringkasan'&&<><div className="grid gap-3 sm:grid-cols-3"><Stat label="Pemasukan" value={data.income} tone="text-teal" icon="arrow-down" hint="Bulan ini"/><Stat label="Pengeluaran" value={data.expense} tone="text-coral" icon="arrow-up" hint="Anggaran + rincian"/><Stat label="Saldo tabungan" value={saving.balance} icon="target" hint="Sampai bulan ini"/></div>
      <Card title="Aktivitas cepat" subtitle="Kelola cadangan data Monetrack" icon="sparkles"><p className="mb-4 text-sm leading-6 text-slate-600">Data tersinkron lewat Firebase. Ekspor JSON secara berkala sebagai cadangan pribadi.</p>
        <div className="flex flex-wrap gap-2"><Button icon="download" onClick={()=>exportJSON(db)}>Ekspor JSON</Button>
        <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold transition hover:border-ink"><Icon name="upload" size={16}/>Impor JSON<input type="file" accept=".json,application/json" onChange={importFile} className="sr-only"/></label><Button variant="ghost" icon="logout" onClick={logout}>Keluar</Button></div></Card></>}
    {tab==='Masuk'&&<IncomePanel {...props}/>}
    {tab==='Keluar'&&<ExpensePanel key={month} {...props}/>}
    {tab==='Tabungan'&&<SavingsPanel {...props}/>}
    {tab==='Laporan'&&<ReportPanel {...props}/>}
  </AppLayout>
}
