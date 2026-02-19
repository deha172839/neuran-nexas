import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

type Props = {
  data: { name: string; accuracy: number }[];
};

export default function AccuracyChart({ data }: Props) {
  return (
    <div className="bg-cardbg p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-semibold mb-4 text-white">
        Accuracy Comparison
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
          <XAxis dataKey="name" stroke="#94A3B8" />
          <YAxis stroke="#94A3B8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1E293B",
              border: "none",
              borderRadius: "8px",
              color: "white",
            }}
          />
          <Bar
            dataKey="accuracy"
            fill="#7C3AED"
            radius={[8, 8, 0, 0]}
            animationDuration={1200}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
