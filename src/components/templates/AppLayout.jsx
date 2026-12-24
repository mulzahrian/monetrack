import {Icon} from '../atoms'

const icons={Ringkasan:'grid',Masuk:'arrow-down',Keluar:'arrow-up',Tabungan:'target',Laporan:'file-chart'}

export default function AppLayout({header,tabs,tab,onTab,children}){
  return <div className="mx-auto max-w-5xl space-y-5 p-3 pb-24 sm:p-6">{header}
    <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-slate-200 bg-white/95 p-1 shadow-[0_-8px_24px_rgba(20,33,61,0.08)] backdrop-blur sm:static sm:gap-1 sm:rounded-2xl sm:border sm:p-1.5 sm:shadow-sm">
      {tabs.map(t=><button key={t} onClick={()=>onTab(t)} aria-current={tab===t?'page':undefined}
        className={`flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold transition sm:min-h-[46px] sm:flex-row sm:gap-2 sm:text-sm ${tab===t?'bg-ink text-white shadow-lg shadow-ink/15':'text-slate-500 hover:bg-slate-50 hover:text-ink'}`}><Icon name={icons[t]||'grid'} size={17}/>{t}</button>)}</nav>
    <main className="space-y-5">{children}</main></div>
}
