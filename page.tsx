import Link from "next/link";
const categories = ["Dharka & Fashion", "Telefoonno & Electronics", "Guriga & Furniture", "Beauty & Cosmetics", "Kabaha & Boorsooyinka", "Cunto & Grocery", "Carruurta", "Qalabka Ganacsiga"];
export default function Home() {
  return <main>
    <header className="bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/" className="text-xl font-black tracking-tight">SOMALI <span className="text-emerald-400">MARKET</span></Link>
        <nav className="flex items-center gap-4 text-sm"><Link href="/login">Gal</Link><Link className="rounded-lg bg-emerald-500 px-4 py-2 font-bold text-slate-950" href="/seller/register">Furo dukaan</Link></nav>
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-12">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-300">Suuqa ganacsatada Soomaaliyeed</p>
        <h1 className="max-w-2xl text-4xl font-black leading-tight md:text-6xl">Wax kasta oo aad raadineyso, hal suuq ka hel.</h1>
        <p className="mt-5 max-w-xl text-slate-300">Soo hel dukaamo, isbarbar dhig alaabaha, lana xiriir ganacsatada si fudud.</p>
        <div className="mt-8 flex max-w-xl gap-2 rounded-xl bg-white p-2">
          <input className="min-w-0 flex-1 px-3 text-slate-900 outline-none" placeholder="Raadi alaab ama dukaan..." />
          <button className="rounded-lg bg-emerald-500 px-5 py-3 font-bold text-slate-950">Raadi</button>
        </div>
      </div>
    </header>
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-6 flex items-end justify-between"><div><p className="text-sm font-bold text-emerald-700">BAADH</p><h2 className="text-2xl font-black">Qaybaha suuqa</h2></div><span className="text-sm text-slate-500">Dooro qaybta aad rabto</span></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{categories.map((c,i)=><div key={c} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-3 text-3xl">{["👕","📱","🛋️","🧴","👟","🛒","🧸","🧰"][i]}</div><h3 className="font-bold">{c}</h3></div>)}</div>
      <div className="mt-12 grid gap-6 rounded-3xl bg-emerald-50 p-7 md:grid-cols-2 md:items-center">
        <div><p className="text-sm font-bold text-emerald-800">GANACSATO</p><h2 className="mt-2 text-3xl font-black">Dukaankaaga online ka fur.</h2><p className="mt-3 text-slate-600">Ku soo bandhig alaabtaada, hel macaamiil cusub, kuna maamul dalabaadka hal meel.</p><Link href="/seller/register" className="mt-5 inline-block rounded-xl bg-slate-950 px-5 py-3 font-bold text-white">Isdiiwaangeli hadda</Link></div>
        <div className="rounded-2xl bg-white p-6 shadow-sm"><p className="text-sm text-slate-500">Kirada dukaanka</p><p className="mt-1 text-4xl font-black">$10 <span className="text-base font-medium text-slate-500">/ 30 maalmood</span></p><p className="mt-3 text-sm text-slate-600">Lacagta waxaa lagu diraa EVC Plus: <strong>616440642</strong>. Dukaanka waxaa la hawlgelinayaa marka maamulka xaqiijiyo bixinta.</p></div>
      </div>
    </section>
    <footer className="bg-slate-950 px-5 py-8 text-center text-sm text-slate-400">© {new Date().getFullYear()} Somali Online Market. Dhammaan xuquuqdu way dhowran tahay.</footer>
  </main>;
}