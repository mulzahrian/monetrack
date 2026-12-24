import logo from '../assets/logo.png'
import {useState} from 'react'
import {Button,Card,GoogleIcon,Spinner} from '../components/atoms'
export default function LoginPage({message,action,label,loading=false,google=false}){
  const [submitting,setSubmitting]=useState(false),busy=loading||submitting
  const run=async()=>{if(!action||busy)return;setSubmitting(true);try{await action()}finally{setSubmitting(false)}}
  return <div className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-paper via-white to-mint/40 p-4"><div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-green/20 blur-3xl"/><div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl"/><Card className="relative w-full max-w-sm text-center"><img src={logo} alt="Monetrack" className="mx-auto mt-2 w-56 object-contain"/><p className="mt-1 text-xs font-semibold text-secondary">Keuangan keluarga lebih terarah</p><div className="my-6 flex items-center justify-center gap-2 text-sm text-secondary" aria-live="polite">{busy&&<Spinner size={17}/>}<span>{busy&&submitting?'Menghubungkan ke Google...':message}</span></div>{action&&<Button disabled={busy} variant="ghost" className="w-full !border-border !bg-white !text-charcoal shadow-sm hover:!border-green hover:!bg-green/10" onClick={run}>{submitting?<Spinner size={19}/>:google?<GoogleIcon size={19}/>:null}<span>{submitting?'Menunggu autentikasi...':label}</span></Button>}</Card></div>
}
