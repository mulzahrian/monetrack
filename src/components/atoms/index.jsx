export const Button=({variant='primary',className='',...p})=>{
  const v={primary:'bg-ink text-white hover:bg-teal',ghost:'bg-white border border-slate-300 hover:border-ink',danger:'text-coral hover:bg-red-50'}
  return <button type="button" className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold focus-visible:ring-2 ring-teal ${v[variant]} ${className}`} {...p}/>
}
export const Input=({label,...p})=><label className="block min-w-0 flex-1 text-xs font-semibold text-slate-600">{label}
  <input className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-base font-normal text-ink focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal" {...p}/></label>
export const Card=({title,children,className=''})=><section className={`min-w-0 rounded-2xl bg-white p-4 sm:p-5 ${className}`}>{title&&<h2 className="mb-3 font-extrabold">{title}</h2>}{children}</section>
export const Progress=({value,max})=><div className="h-2 overflow-hidden rounded-full bg-slate-200"><div className={`h-full ${value>max?'bg-coral':'bg-teal'}`} style={{width:`${max?Math.min(100,value/max*100):0}%`}}/></div>
