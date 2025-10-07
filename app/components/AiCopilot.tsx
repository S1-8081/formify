'use client';

import { useState } from "react";
import RenderMessage from "./RenderMessage";
import SendMessage from "./SendMessage";
import { Conversation } from "../types/Message";


const AiCopilot = () => {
  const [conversation, setConversation] = useState<Conversation[]>([
    {
      message:
        "Hi! I'm here to help you submit your AI agent idea. Let's start with the basics - what's your name?",
      sentBy: "llm",
    },
  ]);

  const addResponse = (response:Conversation) => {
    setConversation(prev => ([...prev,response]));
  }

  return (
    <div className="w-full h-full flex flex-col justify-between">
      {/* Component to render conversation between llm and user  */}
      <RenderMessage conversation={conversation} />

      {/* Component to send user message and handle llm response */}
      <SendMessage addResponse={addResponse} conversation={conversation}/>
    </div>
  );
};

export default AiCopilot;
