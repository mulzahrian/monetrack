import {useEffect,useState} from 'react'
import {onAuthStateChanged} from 'firebase/auth'
import {auth,login} from './services/firebase'
import LoginPage from './pages/LoginPage'
import MoneyPage from './pages/MoneyPage'
export default function App(){
  const [user,setUser]=useState(undefined)
  useEffect(()=>onAuthStateChanged(auth,setUser),[])
  if(user===undefined)return <LoginPage message="Memeriksa sesi login..." loading/>
  return user?<MoneyPage key={user.uid}/>:<LoginPage message="Masuk untuk melihat keuangan keluarga." action={login} label="Masuk dengan Google" google/>
}
