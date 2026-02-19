import AccuracyChart from "../charts/AccuracyChart";
import TrendChart from "../charts/TrendChart";

export default function Insights() {
  const accuracyData = [
    { name: "Paper 1", accuracy: 82 },
    { name: "Paper 2", accuracy: 88 },
    { name: "Paper 3", accuracy: 91 },
  ];

  const trendData = [
    { year: "2020", score: 70 },
    { year: "2021", score: 75 },
    { year: "2022", score: 85 },
    { year: "2023", score: 92 },
  ];

  return (
    <div className="space-y-8">

      {/* ===== Header ===== */}
      <div>
        <h2 className="text-3xl font-bold text-white">
          Research Insights
        </h2>
        <p className="text-gray-400 mt-1">
          Visual analytics generated from your research analysis
        </p>
      </div>

      {/* ===== Charts Grid ===== */}
      <div className="grid grid-cols-2 gap-6">
        <AccuracyChart data={accuracyData} />
        <TrendChart data={trendData} />
      </div>

      {/* ===== Insight Summary Cards ===== */}
      <div className="grid grid-cols-3 gap-6">

        <InsightCard title="Top Accuracy" value="91%" />
        <InsightCard title="Avg Research Score" value="80+" />
        <InsightCard title="Trend Growth" value="+22%" />

      </div>
    </div>
  );
}

function InsightCard({ title, value }: any) {
  return (
    <div className="bg-cardbg p-6 rounded-2xl shadow-lg hover:shadow-glow transition">
      <p className="text-gray-400">{title}</p>
      <h3 className="text-primary text-2xl font-bold mt-2">{value}</h3>
    </div>
  );
}
