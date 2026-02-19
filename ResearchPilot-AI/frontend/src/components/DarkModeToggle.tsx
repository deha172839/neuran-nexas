import { useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="bg-primary px-4 py-2 rounded-lg"
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
