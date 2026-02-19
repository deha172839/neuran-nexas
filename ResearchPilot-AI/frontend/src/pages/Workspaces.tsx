import { useEffect, useState } from "react";
import API from "../services/api";

export default function Workspaces(){

  const [workspaces,setWorkspaces]=useState<any[]>([]);
  const [loading,setLoading]=useState(true);
  const [name,setName]=useState("");

  useEffect(()=>{
    fetchWorkspaces();
  },[]);

  const fetchWorkspaces = async ()=>{
    try{
      const res = await API.get("/workspaces/");
      setWorkspaces(res.data || []);
    }catch{
      console.log("Could not fetch workspaces");
    }finally{
      setLoading(false);
    }
  };

  const createWorkspace = async ()=>{
    if(!name) return;
    try{
      await API.post("/workspaces/",{name});
      setName("");
      fetchWorkspaces();
    }catch{
      alert("Create workspace failed");
    }
  };

  return(
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h2 className="text-4xl font-bold gradient-text">
          Workspaces
        </h2>
        <p className="text-gray-400 mt-2">
          Manage your research environments and experiments
        </p>
      </div>

      {/* CREATE PANEL */}
      <div className="glass p-8 rounded-2xl shadow-lg max-w-xl space-y-4">

        <h3 className="text-primary font-semibold text-lg">
          🧠 Start New Research Workspace
        </h3>

        <input
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="Workspace Name"
          className="w-full bg-black/20 px-4 py-3 rounded-xl outline-none"
        />

        <button
          onClick={createWorkspace}
          className="bg-primary px-6 py-3 rounded-xl hover:shadow-glow transition"
        >
          Create Workspace
        </button>

      </div>

      {/* WORKSPACE GRID */}
      {!loading && workspaces.length>0 &&(

        <div className="grid grid-cols-3 gap-6">

          {workspaces.map(ws=>(
            <div
              key={ws.id}
              className="glass p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-glow transition"
            >
              <h3 className="text-primary font-semibold">
                {ws.name}
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Autonomous research environment
              </p>

            </div>
          ))}

        </div>

      )}

      {!loading && workspaces.length===0 &&(

        <div className="glass p-10 rounded-2xl text-center text-gray-400">
          No workspaces yet — create one to start AI research 🚀
        </div>

      )}

    </div>
  )
}
