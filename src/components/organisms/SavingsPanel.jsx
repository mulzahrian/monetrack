import {Card} from '../atoms'
import EntryForm from '../molecules/EntryForm'
import {List,Stat} from '../molecules'
export default function SavingsPanel({db,saving,date,add,remove}){
  return <div className="space-y-4">
    <div className="grid gap-3 sm:grid-cols-3"><Stat label="Saldo tabungan" value={saving.balance} tone="text-teal"/><Stat label="Total sisa terkumpul" value={saving.collected}/><Stat label="Total dipakai" value={saving.taken} tone="text-coral"/></div>
    <Card title="Pakai tabungan" subtitle="Catat penggunaan saldo tabungan" icon="target"><EntryForm key={date} onSubmit={v=>add('withdrawals',v)} fields={[
      {name:'name',label:'Untuk apa, mis. HP baru'},{name:'amount',label:'Jumlah (Rp)',type:'money'},{name:'date',label:'Tanggal',type:'date',value:date}]}/></Card>
    <Card title="Riwayat pemakaian" subtitle="Semua pengambilan tabungan" icon="file-chart"><List empty="Tabungan belum pernah dipakai." onRemove={id=>remove('withdrawals',id)}
      items={[...db.withdrawals].sort((a,b)=>b.date.localeCompare(a.date)).map(w=>({...w,title:w.name,sub:w.date}))}/></Card></div>
}
