"use client";
import { useEffect, useState } from "react";

const texts = ["Analyzing...", "Processing...", "Preparing Response..."];
const LLMLoadingResponse = () => {
  const [infoMessages, setInfoMessage] = useState("");

  useEffect(() => {
    let counter = 0;
    setInfoMessage(texts[counter]);
    const id = setInterval(() => {
        ++counter;
      setInfoMessage(texts[counter % texts.length]);
    }, 3000);

    return () => clearInterval(id);
  }, []);
  return (
    <div className="px-2">
      <p className="text-neutral-500 text-sm">{infoMessages}</p>
    </div>
  );
};

export default LLMLoadingResponse;
