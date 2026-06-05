export default function SetupRequired() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="max-w-lg text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-amber-500/20 flex items-center justify-center text-3xl">
          ⚠️
        </div>
        <h1 className="text-2xl font-bold text-white mb-4">
          Environment Variables Belum Diset
        </h1>
        <p className="text-slate-400 mb-6 leading-relaxed">
          Aplikasi membutuhkan kredensial Supabase. Tambahkan environment
          variables berikut di Vercel Dashboard → Settings → Environment
          Variables, lalu redeploy.
        </p>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-left text-sm font-mono text-slate-300 space-y-2">
          <p>
            <span className="text-violet-400">NEXT_PUBLIC_SUPABASE_URL</span>
            <span className="text-slate-500"> = https://xxx.supabase.co</span>
          </p>
          <p>
            <span className="text-violet-400">NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
            <span className="text-slate-500"> = eyJhbGci...</span>
          </p>
        </div>
        <p className="text-slate-500 text-sm mt-6">
          Ambil nilai dari Supabase Dashboard → Project Settings → API
        </p>
      </div>
    </div>
  );
}
