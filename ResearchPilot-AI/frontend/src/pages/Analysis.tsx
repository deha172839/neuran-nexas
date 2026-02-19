export default function Analysis() {
  return (
    <div className="space-y-8">

      {/* ===== Header ===== */}
      <div>
        <h2 className="text-3xl font-bold text-white">
          Research Analysis
        </h2>
        <p className="text-gray-400 mt-1">
          Run AI-powered analysis and detect research gaps
        </p>
      </div>

      {/* ===== Action Panel ===== */}
      <div className="bg-cardbg p-8 rounded-2xl shadow-lg flex flex-wrap gap-4">

        <button className="bg-primary px-5 py-3 rounded-xl hover:shadow-glow transition">
          Analyze Papers
        </button>

        <button className="bg-primary px-5 py-3 rounded-xl hover:shadow-glow transition">
          Detect Gaps
        </button>

        <button className="bg-accent px-5 py-3 rounded-xl hover:shadow-glow transition">
          Generate Report
        </button>
      </div>

      {/* ===== AI Chat Console ===== */}
      <div className="bg-cardbg p-8 rounded-2xl shadow-lg space-y-4">

        <h3 className="text-primary font-semibold text-lg">
          AI Research Assistant
        </h3>

        <div className="bg-slate-800 rounded-xl p-4 text-gray-400 text-sm">
          Ask questions about your uploaded papers and get intelligent insights.
        </div>

        <input
          type="text"
          placeholder="Ask a question about your research..."
          className="w-full bg-slate-700 text-white px-4 py-3 rounded-xl outline-none border border-slate-600 focus:border-primary transition"
        />
      </div>
    </div>
  );
}
