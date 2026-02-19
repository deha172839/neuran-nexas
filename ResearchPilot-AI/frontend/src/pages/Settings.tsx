import { useEffect, useState } from "react";

export default function Settings(){

  const [darkMode,setDarkMode]=useState(
    document.documentElement.classList.contains("dark")
  );

  const [name,setName]=useState("Rishita");
  const [email,setEmail]=useState("researchpilot@ai.com");

  useEffect(()=>{
    if(darkMode){
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme","dark");
    }else{
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme","light");
    }
  },[darkMode]);

  return(
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h2 className="text-4xl font-bold gradient-text">
          Profile & Settings
        </h2>
        <p className="text-gray-400 mt-2">
          Manage your profile and AI preferences
        </p>
      </div>

      {/* PROFILE CARD */}
      <div className="glass p-8 rounded-2xl shadow-lg max-w-xl space-y-6">

        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-lg">
            RP
          </div>
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-gray-400 text-sm">{email}</p>
          </div>
        </div>

        <input
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="Name"
          className="w-full bg-black/20 px-4 py-3 rounded-xl outline-none"
        />

        <input
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          placeholder="Email"
          className="w-full bg-black/20 px-4 py-3 rounded-xl outline-none"
        />

      </div>

      {/* THEME SETTINGS */}
      <div className="glass p-8 rounded-2xl shadow-lg max-w-xl flex justify-between items-center">

        <div>
          <h3 className="font-semibold">Dark Mode</h3>
          <p className="text-sm text-gray-400">
            Toggle AI theme
          </p>
        </div>

        <button
          onClick={()=>setDarkMode(!darkMode)}
          className={`w-16 h-8 rounded-full flex items-center p-1 transition ${
            darkMode ? "bg-primary":"bg-slate-500"
          }`}
        >
          <div className={`bg-white w-6 h-6 rounded-full transform transition ${
            darkMode ? "translate-x-8":"translate-x-0"
          }`}/>
        </button>

      </div>

    </div>
  )
}
