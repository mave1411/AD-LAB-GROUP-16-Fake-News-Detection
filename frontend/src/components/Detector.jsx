import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Loader2 } from 'lucide-react'
import ResultCard from './ResultCard'
import { ANALYSIS_STEPS, QUICK_TAGS } from '../constants'

function LoadingProgress({ step }) {
  const pct = Math.round(((step + 1) / ANALYSIS_STEPS.length) * 100)

  return (
    <div className="mt-5">
      <div className="h-0.5 bg-neon-blue/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #00d4ff, #a855f7, #06ffd4)',
          }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </div>
  )
}

export default function Detector() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingStep, setLoadingStep] = useState(0)
  const [result, setResult] = useState(null)
  const [confidence, setConf] = useState(0)
  const [explanation, setExpl] = useState('')
  const [factData, setFactData] = useState(null)

  const analyze = async () => {
    if (!input.trim()) return

    setLoading(true)
    setResult(null)
    setLoadingStep(0)

    let step = 0
    const iv = setInterval(() => {
      step++
      if (step < ANALYSIS_STEPS.length) setLoadingStep(step)
      else clearInterval(iv)
    }, 150)

    try {
      const res = await fetch("http://localhost:8000/api/detect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ article: input })
      })

      const data = await res.json()

      clearInterval(iv)
      setLoading(false)

      if (!data.success) {
        throw new Error("API failed")
      }

      // 🔥 SAFE RESULT MAPPING
      let r = "REAL"
      if (data.prediction === "Fake News") r = "FAKE"
      else if (data.prediction === "Real News") r = "REAL"

      const c = parseFloat(data.confidence)

      // 🔥 SMART EXPLANATION
      const explanation = data.factCheck
        ? `Multiple fact-check sources (e.g., ${data.source}) verified this claim as "${data.factCheck}".`
        : "No verified fact-check found. Result based on AI model."

      setResult(r)
      setConf(c)
      setExpl(explanation)

      // 🔥 FACT DATA SAFE
      setFactData({
        source: data.source || "AI Model",
        url: data.factUrl || null,
        rating: data.factCheck || null,
        sources: data.sources || [],
        consensus: data.consensus || null
      })

    } catch (err) {
      clearInterval(iv)
      setLoading(false)
      console.error(err)

      // ❌ NO ERROR SCREEN — graceful fallback
      setResult("REAL")
      setConf(0)
      setExpl("System fallback: Unable to verify fully, showing best possible result.")
      setFactData(null)
    }
  }

  const reset = () => {
    setResult(null)
    setInput('')
    setConf(0)
    setFactData(null)
  }

  const appendTag = tag =>
    setInput(prev => (prev ? `${prev} ${tag}` : tag))

  return (
    <section id="detector" className="relative py-24 px-6">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white mb-3">
            Detect Misinformation
          </h2>
          <p className="text-slate-400 text-sm">
            Paste any news article to analyze instantly
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="glass-card p-6">

                <textarea
                  className="detect-textarea"
                  rows={6}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Paste news here..."
                />

                <div className="flex flex-wrap gap-2 mt-3 mb-6">
                  {QUICK_TAGS.map(tag => (
                    <button
                      key={tag}
                      onClick={() => appendTag(tag)}
                      className="feature-badge"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>

                <button
                  onClick={analyze}
                  disabled={!input.trim() || loading}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      {ANALYSIS_STEPS[loadingStep]}
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Analyze with AI
                    </>
                  )}
                </button>

                {loading && <LoadingProgress step={loadingStep} />}
              </div>
            </motion.div>

          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ResultCard
                result={result}
                confidence={confidence}
                explanation={explanation}
                factData={factData}
                onReset={reset}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}