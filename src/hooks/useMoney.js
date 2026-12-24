import {useEffect,useState} from 'react'
import {arrayRemove,arrayUnion,collection,deleteDoc,doc,onSnapshot,setDoc,updateDoc,writeBatch} from 'firebase/firestore'
import {store} from '../services/firebase'
import {uid} from '../utils/format'
const KEYS=['incomes','categories','withdrawals']
const ref=(key,id)=>doc(store,'households','main',key,id)
const fail=e=>alert('Gagal menyimpan: '+e.code)
export default function useMoney(){
  const [data,setData]=useState({}),[error,setError]=useState('')
  useEffect(()=>{
    const stops=KEYS.map(k=>onSnapshot(collection(store,'households','main',k),
      s=>setData(d=>({...d,[k]:s.docs.map(x=>({...x.data(),id:x.id}))})),
      e=>setError(e.code)))
    return ()=>stops.forEach(stop=>stop())
  },[])
  const add=(key,v)=>{const id=uid();setDoc(ref(key,id),{...v,id}).catch(fail)}
  const remove=(key,id)=>{deleteDoc(ref(key,id)).catch(fail)}
  const addItem=(cid,v)=>{updateDoc(ref('categories',cid),{items:arrayUnion({...v,id:uid()})}).catch(fail)}
  const removeItem=(cid,id)=>{
    const item=data.categories.find(c=>c.id===cid)?.items.find(i=>i.id===id)
    if(item)updateDoc(ref('categories',cid),{items:arrayRemove(item)}).catch(fail)}
  const importData=d=>{
    const all=KEYS.flatMap(k=>d[k].map(x=>[k,x]))
    for(let i=0;i<all.length;i+=400){
      const batch=writeBatch(store)
      all.slice(i,i+400).forEach(([k,x])=>batch.set(ref(k,x.id),x))
      batch.commit().catch(fail)}}
  return {db:data,ready:KEYS.every(k=>data[k]),error,add,remove,addItem,removeItem,importData}
}
