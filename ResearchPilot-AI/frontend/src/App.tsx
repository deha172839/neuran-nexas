import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Workspaces from "./pages/Workspaces";
import Upload from "./pages/Upload";
import Analysis from "./pages/Analysis";
import Insights from "./pages/Insights";
import Settings from "./pages/Settings";

function App() {
  return (
    <div className="flex min-h-screen text-white">

      <Sidebar />

      <main className="flex-1 p-10">
        <div className="max-w-7xl mx-auto space-y-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/workspaces" element={<Workspaces />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </main>

    </div>
  );
}

export default App;
