import { useState } from "react";
import API from "../services/api";

export default function ChatBox() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const ask = async () => {
    const res = await API.post(
      `/analysis/ask/1?question=${question}`
    );
    setAnswer(res.data.answer);
  };

  return (
    <div className="bg-cardbg p-6 rounded-2xl">
      <input
        className="w-full p-2 rounded bg-gray-700 mb-4 text-white"
        placeholder="Ask something about uploaded papers..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button
        onClick={ask}
        className="bg-primary px-4 py-2 rounded-lg"
      >
        Ask AI
      </button>

      {answer && (
        <div className="mt-4 bg-gray-800 p-4 rounded-lg">
          {answer}
        </div>
      )}
    </div>
  );
}
