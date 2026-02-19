import API from "../services/api";
import { useState } from "react";

export default function AnalysisButtons() {
  const [result, setResult] = useState("");

  const runAnalysis = async () => {
    const res = await API.post("/analysis/analyze/1");
    setResult(res.data.analysis);
  };

  const runGaps = async () => {
    const res = await API.post("/analysis/gaps/1");
    setResult(res.data.gaps);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <button
          onClick={runAnalysis}
          className="bg-primary px-4 py-2 rounded-lg hover:opacity-80 transition"
        >
          Run Analysis
        </button>

        <button
          onClick={runGaps}
          className="bg-purple-600 px-4 py-2 rounded-lg hover:opacity-80 transition"
        >
          Detect Gaps
        </button>
      </div>

      {result && (
        <div className="bg-cardbg p-4 rounded-xl mt-4 whitespace-pre-wrap">
          {result}
        </div>
      )}
    </div>
  );
}
