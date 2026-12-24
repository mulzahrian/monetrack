import {Button,Card,Progress} from '../atoms'
import EntryForm from '../molecules/EntryForm'
import {List} from '../molecules'
import {rp,shift} from '../../utils/format'
export default function ExpensePanel({db,data,month,date,add,remove,addItem,removeItem}){
  const previous=db.categories.filter(c=>c.month===shift(month,-1))
  return <div className="space-y-4"><Card title="Tambah kategori" subtitle="Susun anggaran per kebutuhan" icon="plus">
    <EntryForm onSubmit={v=>add('categories',{...v,month,items:[]})} fields={[
      {name:'name',label:'Nama kategori',options:['Makan','Transportasi','Tagihan','Belanja rumah']},
      {name:'budget',label:'Anggaran (opsional)',type:'money',optional:true}]}/>
    {!data.categories.length&&previous.length>0&&<Button variant="ghost" className="mt-3" onClick={()=>previous.forEach(c=>add('categories',{name:c.name,budget:c.budget,month,items:[]}))}>Salin kategori bulan lalu</Button>}
  </Card>
  {data.categories.map(c=><Card key={c.id}>
    <div className="flex items-start justify-between gap-2"><div><h2 className="font-extrabold">{c.name}</h2>
      <p className="text-sm text-slate-500">Terpakai {rp(c.used)}{c.budget>0&&<> dari {rp(c.budget)}. <b className={c.left<0?'text-coral':'text-teal'}>{c.left<0?'Lebih ':'Sisa '}{rp(Math.abs(c.left))}</b></>}</p></div>
      <Button variant="danger" onClick={()=>confirm(`Hapus kategori ${c.name} beserta isinya?`)&&remove('categories',c.id)}>Hapus kategori</Button></div>
    {c.budget>0&&<div className="my-2"><Progress value={c.used} max={c.budget}/></div>}
    <List empty="Belum ada rincian." onRemove={id=>removeItem(c.id,id)} items={c.items.map(i=>({...i,title:i.name,sub:i.date}))}/>
    <EntryForm key={date} submit="Tambah" onSubmit={v=>addItem(c.id,v)} fields={[
      {name:'name',label:'Rincian, mis. makan pagi'},{name:'amount',label:'Jumlah (Rp)',type:'money'},{name:'date',label:'Tanggal',type:'date',value:date}]}/>
  </Card>)}</div>
}
