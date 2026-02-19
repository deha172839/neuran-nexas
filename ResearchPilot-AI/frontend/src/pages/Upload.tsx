import API from "../services/api";
import { useState } from "react";

export default function Upload(){

  const [workspaceId,setWorkspaceId]=useState("1");
  const [uploading,setUploading]=useState(false);

  const handleUpload = async (e:any)=>{
    const file = e.target.files[0];
    if(!file) return;

    setUploading(true);

    try{
      const formData = new FormData();
      formData.append("files",file);

      await API.post(`/upload/?workspace_id=${workspaceId}`,formData,{
        headers:{ "Content-Type":"multipart/form-data" }
      });

      alert("Uploaded successfully 🚀");
    }catch(err:any){
      alert("Upload failed");
    }finally{
      setUploading(false);
    }
  };

  return(
    <div className="space-y-12">

      {/* HEADER */}
      <div>
        <h2 className="text-4xl font-bold gradient-text">
          Upload Research Paper
        </h2>
        <p className="text-gray-400 mt-2">
          Add research PDFs to start autonomous AI analysis
        </p>
      </div>

      {/* AI STATUS PANEL */}
      <div className="glass p-6 rounded-2xl flex flex-wrap gap-6 shadow-lg">

        <Agent label="Planner Agent" status="Ready"/>
        <Agent label="Paper Analyzer" status="Waiting"/>
        <Agent label="Gap Detector" status="Idle"/>
        <Agent label="Idea Generator" status="Idle"/>

      </div>

      {/* UPLOAD PANEL */}
      <div className="glass p-10 rounded-2xl max-w-2xl space-y-6 shadow-lg">

        {/* Workspace ID */}
        <div>
          <label className="text-sm text-gray-400">
            Workspace ID
          </label>

          <input
            value={workspaceId}
            onChange={(e)=>setWorkspaceId(e.target.value)}
            className="w-full bg-black/20 px-4 py-3 rounded-xl mt-2 outline-none"
          />
        </div>

        {/* Upload Box */}
        <label className="border border-dashed border-primary/40 rounded-2xl p-12 text-center cursor-pointer hover:bg-primary/5 transition block">

          <p className="text-lg text-gray-300">
            Click to upload or drag your PDF here
          </p>

          <p className="text-xs text-gray-500 mt-1">
            Supported format: .pdf
          </p>

          <input
            type="file"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />

        </label>

        {/* Processing Status */}
        {uploading &&(
          <div className="space-y-2 text-sm text-gray-400">

            <Process text="Extracting paper content..." />
            <Process text="Generating embeddings..." />
            <Process text="Saving to vector store..." />

          </div>
        )}

      </div>

    </div>
  )
}

/* ===== SMALL COMPONENTS ===== */

function Agent({label,status}:any){
  return(
    <div className="flex items-center gap-3">
      <span className="w-2 h-2 bg-primary rounded-full animate-pulse"/>
      <span className="text-sm text-gray-300">{label}</span>
      <span className="text-xs text-gray-500">• {status}</span>
    </div>
  )
}

function Process({text}:any){
  return(
    <div className="flex items-center gap-3">
      <span className="w-2 h-2 bg-primary rounded-full animate-pulse"/>
      {text}
    </div>
  )
}
