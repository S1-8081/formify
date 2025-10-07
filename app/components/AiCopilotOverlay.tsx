"use client";
import React, { useState } from "react";
import RenderMessage from "./RenderMessage";
import SendMessage from "./SendMessage";
import { Conversation } from "../types/Message";
import { CgClose } from "react-icons/cg";

const AiCopilotOverlay = ({
  setChatOverlayOpen,
}: {
  setChatOverlayOpen: (x: boolean) => void;
}) => {
  const [conversation, setConversation] = useState<Conversation[]>([
    {
      message:
        "Hi! I'm here to help you submit your AI agent idea. Let's start with the basics - what's your name?",
      sentBy: "llm",
    },
  ]);

  const addResponse = (response: Conversation) => {
    setConversation((prev) => [...prev, response]);
  };
  return (
    <div className="absolute z-[999] inset-0 h-screen p-2 flex flex-col justify-start bg-white">
      <div className="h-full max-h-[90vh] flex flex-col">
        {/* Logo  */}
        <div className="flex justify-between pb-4 border-b border-neutral-600">
          <div className="flex gap-2 items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center ">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              AI Copilot
            </h3>
          </div>

          <CgClose
            className="font-bold text-black h-5 w-5"
            onClick={() => setChatOverlayOpen(false)}
          />
        </div>
          {/* Conversation messages and controls */}
        <div className="pt-2 h-full flex flex-col justify-between">
          {/* Component to render conversation between llm and user  */}
          <RenderMessage conversation={conversation} />

          {/* Component to send user message and handle llm response */}
          <SendMessage addResponse={addResponse} conversation={conversation} />
        </div>
      </div>
    </div>
  );
};

export default AiCopilotOverlay;
