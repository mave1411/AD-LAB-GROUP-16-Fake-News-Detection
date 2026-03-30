import { AlertTriangle, CheckCircle, RotateCcw, ExternalLink } from "lucide-react"

export default function ResultCard({
  result,
  confidence,
  explanation,
  factData,
  onReset
}) {

  const isFake = result === "FAKE"

  return (
    <div className="glass-card glow-border p-8 md:p-10">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div className="flex items-center gap-3">
          {isFake ? (
            <AlertTriangle className="text-red-400" size={28} />
          ) : (
            <CheckCircle className="text-green-400" size={28} />
          )}

          <h2 className={`text-3xl font-bold tracking-widest ${
            isFake ? "text-red-400" : "text-green-400"
          }`}>
            {result}
          </h2>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-500 mb-1">CONFIDENCE</p>
          <p className="text-2xl font-bold text-pink-400">
            {confidence}%
          </p>
        </div>
      </div>

      {/* AI ANALYSIS */}
      <div className="bg-slate-900/40 border border-slate-700 rounded-xl p-5 mb-6">
        <p className="text-xs text-slate-400 mb-2 tracking-widest">
          AI ANALYSIS
        </p>

        <p className="text-slate-300 text-sm leading-relaxed">
          {explanation}
        </p>
      </div>

      {/* FACT CHECK */}
      {factData?.url ? (
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5 mb-6">

          {/* MULTIPLE SOURCES */}
          {factData.sources?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {factData.sources.map((src, i) => (
                <span key={i} className="px-3 py-1 bg-green-400/10 text-green-300 text-xs rounded-full">
                  {src}
                </span>
              ))}
            </div>
          )}

          <p className="text-green-400 text-sm mb-2">
            ✅ Verified by {factData.source}
          </p>

          <p className="text-slate-300 text-sm mb-2">
            Rating: <span className="font-semibold">{factData.rating}</span>
          </p>

          {/* CONSENSUS */}
          {factData.consensus !== null && (
            <p className="text-sm text-slate-400 mb-3">
              Consensus:{" "}
              <span className="text-green-400 font-semibold">
                {factData.consensus}%
              </span>{" "}
              agreement across {factData.sources?.length || 1} sources
            </p>
          )}

          <a
            href={factData.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 text-sm hover:underline"
          >
            View Source <ExternalLink size={14} />
          </a>
        </div>
      ) : (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-5 mb-6">
          ⚠️ No verified fact-check found — AI-based result
        </div>
      )}

      {/* BUTTONS */}
      <div className="flex gap-4">

        <button
          onClick={onReset}
          className="flex-1 btn-primary py-3 flex items-center justify-center gap-2"
        >
          <RotateCcw size={16} />
          ANALYZE ANOTHER
        </button>

        <button className="flex-1 border border-slate-600 rounded-xl py-3 text-sm text-slate-300 hover:bg-slate-800 transition">
          EXPORT REPORT
        </button>
      </div>
    </div>
  )
}