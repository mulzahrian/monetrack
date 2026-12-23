import {useState} from 'react'
import {Button,Input} from '../atoms'
/* fields: {name,label,type:'text'|'money'|'date',value,options,optional} */
export default function EntryForm({fields,onSubmit,submit='Simpan'}){
  const init=()=>Object.fromEntries(fields.map(f=>[f.name,f.value??'']))
  const [v,setV]=useState(init)
  const send=e=>{e.preventDefault()
    const out={...v};fields.forEach(f=>{if(f.type==='money')out[f.name]=Number(v[f.name]||0)})
    if(fields.some(f=>!f.optional&&!out[f.name]))return
    onSubmit(out);setV(init())}
  return <form onSubmit={send} className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end">
    {fields.map(f=>{const money=f.type==='money'
      return <div key={f.name} className="flex min-w-[9rem] sm:flex-1">
        <Input label={f.label} required={!f.optional} type={money?'text':f.type||'text'} inputMode={money?'numeric':undefined}
          list={f.options?'list-'+f.name:undefined}
          value={money&&v[f.name]?Number(v[f.name]).toLocaleString('id-ID'):v[f.name]}
          onChange={e=>setV({...v,[f.name]:money?e.target.value.replace(/\D/g,''):e.target.value})}/>
        {f.options&&<datalist id={'list-'+f.name}>{f.options.map(o=><option key={o} value={o}/>)}</datalist>}
      </div>})}
    <Button type="submit">{submit}</Button>
  </form>
}
