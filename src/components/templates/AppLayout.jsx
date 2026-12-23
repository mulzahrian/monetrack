export default function AppLayout({header,tabs,tab,onTab,children}){
  return <div className="mx-auto max-w-4xl space-y-4 p-3 pb-24 sm:p-6">{header}
    <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t bg-white sm:static sm:gap-1 sm:rounded-xl sm:border-0 sm:p-1">
      {tabs.map(t=><button key={t} onClick={()=>onTab(t)} aria-current={tab===t?'page':undefined}
        className={`min-h-[56px] flex-1 text-xs font-semibold sm:min-h-[40px] sm:rounded-lg sm:text-sm ${tab===t?'text-teal sm:bg-ink sm:text-white':'text-slate-500'}`}>{t}</button>)}</nav>
    <main className="space-y-4">{children}</main></div>
}
