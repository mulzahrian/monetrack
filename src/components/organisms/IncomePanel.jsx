import {Card} from '../atoms'
import EntryForm from '../molecules/EntryForm'
import {List} from '../molecules'
export default function IncomePanel({data,date,add,remove}){
  return <div className="space-y-4"><Card title="Tambah pemasukan" subtitle="Catat sumber pemasukan baru" icon="plus">
    <EntryForm key={date} onSubmit={v=>add('incomes',v)} fields={[
      {name:'source',label:'Sumber',options:['Gaji','Side job','Bonus']},
      {name:'owner',label:'Milik siapa',options:['Suami','Istri']},
      {name:'amount',label:'Jumlah (Rp)',type:'money'},
      {name:'date',label:'Tanggal',type:'date',value:date}]}/></Card>
    <Card title="Pemasukan bulan ini" subtitle="Daftar pemasukan yang sudah dicatat" icon="arrow-down"><List empty="Belum ada pemasukan. Catat gaji pertama di atas." onRemove={id=>remove('incomes',id)}
      items={data.incomes.map(i=>({...i,title:i.source,sub:`${i.owner}, ${i.date}`}))}/></Card></div>
}
