import {useEffect,useState} from 'react'
import {load,save} from '../utils/storage'
import {uid} from '../utils/format'
export default function useMoney(){
  const [db,setDb]=useState(load)
  useEffect(()=>save(db),[db])
  const add=(key,v)=>setDb(d=>({...d,[key]:[...d[key],{...v,id:uid()}]}))
  const remove=(key,id)=>setDb(d=>({...d,[key]:d[key].filter(x=>x.id!==id)}))
  const editItems=(cid,fn)=>setDb(d=>({...d,categories:d.categories.map(c=>c.id===cid?{...c,items:fn(c.items)}:c)}))
  return {db,setDb,add,remove,
    addItem:(cid,v)=>editItems(cid,i=>[...i,{...v,id:uid()}]),
    removeItem:(cid,id)=>editItems(cid,i=>i.filter(x=>x.id!==id))}
}
