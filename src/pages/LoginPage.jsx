import logo from '../assets/logo.png'
import {Button,Card,GoogleIcon} from '../components/atoms'
export default function LoginPage({message,action,label}){
  return <div className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-paper via-white to-mint/40 p-4"><div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-green/20 blur-3xl"/><div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl"/><Card className="relative w-full max-w-sm text-center"><img src={logo} alt="Monetrack" className="mx-auto mt-2 w-56 object-contain"/><p className="mt-1 text-xs font-semibold text-secondary">Keuangan keluarga lebih terarah</p><p className="my-6 text-sm leading-6 text-secondary">{message}</p>{action&&<Button className="w-full border border-border bg-white text-charcoal shadow-sm hover:border-green hover:bg-green/10" onClick={action}><GoogleIcon size={19}/><span>{label}</span></Button>}</Card></div>
}
