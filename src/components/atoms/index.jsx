export const Icon=({name,size=18,className=''})=><svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  {name==='wallet'&&<><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/><path d="M3 8h14.5A3.5 3.5 0 0 1 21 11.5V14h-4a2 2 0 0 1 0-4h4"/><path d="M17 12h.01"/></>}
  {name==='grid'&&<><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>}
  {name==='arrow-up'&&<><path d="m6 9 6-6 6 6"/><path d="M12 3v18"/></>}
  {name==='arrow-down'&&<><path d="M12 3v18"/><path d="m18 15-6 6-6-6"/></>}
  {name==='pie'&&<><path d="M21 12a9 9 0 1 1-9-9v9z"/><path d="M12 3a9 9 0 0 1 9 9h-9z"/></>}
  {name==='target'&&<><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="m16.5 7.5 4-4"/><path d="M17 3.5h3.5V7"/></>}
  {name==='chevron-left'&&<path d="m15 18-6-6 6-6"/>}
  {name==='chevron-right'&&<path d="m9 18 6-6-6-6"/>}
  {name==='calendar'&&<><rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 9.5h18"/></>}
  {name==='plus'&&<><path d="M12 5v14M5 12h14"/></>}
  {name==='download'&&<><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/></>}
  {name==='upload'&&<><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 21h16"/></>}
  {name==='logout'&&<><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M21 19V5a2 2 0 0 0-2-2h-5"/></>}
  {name==='trash'&&<><path d="M4 7h16M10 11v6M14 11v6"/><path d="m6 7 1 14h10l1-14M9 7V4h6v3"/></>}
  {name==='file-chart'&&<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 17v-3M12 17v-6M16 17v-4"/></>}
  {name==='sparkles'&&<><path d="m12 3-1.2 4.8L6 9l4.8 1.2L12 15l1.2-4.8L18 9l-4.8-1.2z"/><path d="m19 15-.6 2.4L16 18l2.4.6L19 21l.6-2.4L22 18l-2.4-.6z"/></>}
  {name==='users'&&<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>}
</svg>

export const GoogleIcon=({size=18})=><svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"><path fill="#4285F4" d="M21.35 12.27c0-.72-.06-1.24-.2-1.78H12v3.38h5.36a4.58 4.58 0 0 1-1.99 3.02v2.5h3.22c1.89-1.74 2.76-4.3 2.76-7.12Z"/><path fill="#34A853" d="M12 21.96c2.7 0 4.97-.89 6.63-2.57l-3.22-2.5c-.89.6-2.02 1.02-3.41 1.02-2.62 0-4.84-1.77-5.64-4.15H3.03v2.58A10 10 0 0 0 12 21.96Z"/><path fill="#FBBC05" d="M6.36 13.76A6.03 6.03 0 0 1 6.03 12c0-.61.11-1.21.33-1.76V7.66H3.03A10 10 0 0 0 2 12c0 1.61.39 3.13 1.03 4.34l3.33-2.58Z"/><path fill="#EA4335" d="M12 6.09c1.56 0 2.96.54 4.07 1.6l3.02-3.02C16.96 2.95 14.7 2.04 12 2.04a10 10 0 0 0-8.97 5.62l3.33 2.58C7.16 7.86 9.38 6.09 12 6.09Z"/></svg>

export const Spinner=({size=18})=><svg aria-hidden="true" className="animate-spin" width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3"/><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>

export const Button=({variant='primary',className='',icon,...p})=>{
  const v={primary:'bg-ink text-white hover:bg-teal',ghost:'bg-white border border-border hover:border-ink',danger:'text-coral hover:bg-orange/10'}
  return <button type="button" className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal disabled:cursor-wait disabled:opacity-70 ${v[variant]} ${className}`} {...p}>{icon&&<Icon name={icon} size={16}/>} {p.children}</button>
}
export const Input=({label,...p})=><label className="block min-w-0 flex-1 text-xs font-semibold text-secondary">{label}
  <input className="mt-1 h-11 w-full rounded-xl border border-border bg-paper px-3 text-base font-normal text-charcoal transition focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20" {...p}/></label>
export const Card=({title,subtitle,icon,children,className=''})=><section className={`min-w-0 rounded-3xl border border-border/70 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)] sm:p-5 ${className}`}>
  {(title||icon)&&<div className="mb-4 flex items-start gap-3">{icon&&<span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-mint/60 text-ink"><Icon name={icon}/></span>}<div className="min-w-0"><h2 className="font-extrabold tracking-tight">{title}</h2>{subtitle&&<p className="mt-1 text-xs text-secondary">{subtitle}</p>}</div></div>}{children}</section>
export const Progress=({value,max})=><div className="h-2.5 overflow-hidden rounded-full bg-border/60"><div className={`h-full rounded-full transition-all ${value>max?'bg-orange':'bg-gradient-to-r from-green to-teal'}`} style={{width:`${max?Math.min(100,value/max*100):0}%`}}/></div>
