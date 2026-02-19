import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Upload,
  BrainCircuit,
  BarChart3,
  Settings
} from "lucide-react";

export default function Sidebar() {
  const nav = [
    { name:"Dashboard", path:"/", icon:LayoutDashboard },
    { name:"Workspaces", path:"/workspaces", icon:FolderKanban },
    { name:"Upload", path:"/upload", icon:Upload },
    { name:"Analysis", path:"/analysis", icon:BrainCircuit },
    { name:"Insights", path:"/insights", icon:BarChart3 },
    { name:"Settings", path:"/settings", icon:Settings }
  ];

  return (
    <div className="w-72 min-h-screen glass p-8 flex flex-col">

      <h1 className="text-2xl font-bold gradient-text mb-12">
        ResearchPilot AI
      </h1>

      <nav className="flex flex-col gap-3">
        {nav.map(item=>{
          const Icon = item.icon;
          return(
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path==="/"}
              className={({isActive})=>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition
                ${isActive
                  ? "bg-primary/20 text-primary shadow-glow"
                  : "text-gray-300 hover:bg-white/5"}`
              }
            >
              <Icon size={18}/>
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto text-xs text-gray-500 pt-8">
        ResearchPilot v1.0
      </div>
    </div>
  );
}
