import AccuracyChart from "../charts/AccuracyChart";
import TrendChart from "../charts/TrendChart";
import logo from "../assets/logo.svg";

export default function Dashboard(){

  const accuracyData=[
    {name:"BERT",accuracy:78},
    {name:"GPT",accuracy:88},
    {name:"ResearchPilot",accuracy:95}
  ];

  const trendData=[
    {year:"2020",score:40},
    {year:"2021",score:55},
    {year:"2022",score:65},
    {year:"2023",score:75},
    {year:"2024",score:90}
  ];

  return(
    <div className="space-y-12">

      {/* ===== LOGO HEADER ===== */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">
          <img src={logo} className="w-12 h-12"/>
          <div className="space-y-1">

            <h2 className="text-5xl font-extrabold tracking-wide gradient-text drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]">
              ResearchPilot AI
            </h2>

            <p className="text-lg text-slate-300 font-medium opacity-90">
              🚀 Autonomous Research Control Center
            </p>

          </div>
        </div>

        {/* PROFILE MINI CARD */}
        <div className="glass px-4 py-2 rounded-xl flex items-center gap-3">

          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-sm">
            RP
          </div>

          <div className="text-sm">
            <p className="font-semibold">Rishita</p>
            <p className="text-xs text-gray-400">Researcher</p>
          </div>

        </div>

      </div>

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-3 gap-6">

        <Stat title="Workspaces" value="3"/>
        <Stat title="Papers Uploaded" value="12"/>
        <Stat title="Research Gaps Found" value="5"/>

      </div>

      {/* ===== CHARTS ===== */}
      <div className="grid grid-cols-2 gap-6">
        <AccuracyChart data={accuracyData}/>
        <TrendChart data={trendData}/>
      </div>

    </div>
  )
}

function Stat({title,value}:any){
  return(
    <div className="glass p-8 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-glow transition">
      <p className="text-gray-400">{title}</p>
      <h3 className="text-3xl font-bold text-primary mt-2">{value}</h3>
    </div>
  )
}
