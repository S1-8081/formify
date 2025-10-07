"use client";
import { useState } from "react";
import { Conversation, LLMResponse } from "../types/Message";
import { IoIosSend } from "react-icons/io";
import axios from "axios";
import LLMLoadingResponse from "./LLMLoadingResponse";

const SendMessage = ({
  addResponse,
  conversation,
}: {
  conversation: Conversation[];
  addResponse: (x: Conversation) => void;
}) => {
  const [userResponse, setUserResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLLMResponse = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axios.post("/api/chatbot", {
        conversation: [
          ...conversation,
          { message: userResponse, sentBy: "user" },
        ],
      });
      console.log(response.data.message);
      const cleanedResponse = response.data.message
        .replace(/```json|```/g, "")
        .trim();

      const userDetails = JSON.parse(cleanedResponse) as LLMResponse;

      const updatedData = {
        name: userDetails.name ?? "",
        email: userDetails.email ?? "",
        linkedinProfile: userDetails.linkedinProfile ?? "",
        idea: userDetails.idea ?? "",
      };
      console.log(updatedData);
      window.dispatchEvent(
        new CustomEvent("updateFormData", { detail: updatedData })
      );
      addResponse({ message: userDetails.nextQuestion, sentBy: "llm" });
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const addUserResponse = () => {
    if (userResponse !== "") {
      addResponse({ message: userResponse, sentBy: "user" });
      setUserResponse("");
      handleLLMResponse();
    }
  };
  return (
    <div className="w-full flex flex-col gap-1">
      {loading && <LLMLoadingResponse />}
      <div className="w-full px-2 py-2 flex items-center gap-4">
        <input
          type="text"
          value={userResponse}
          onChange={(e) => setUserResponse(e.target.value)}
          placeholder="Enter your response"
          className="w-full px-2 py-1.5 focus:outline-none border border-neutral-400 rounded-md placeholder:text-neutral-400 text-neutral-600"
        />
        <button
          disabled={loading}
          onClick={addUserResponse}
          className="p-2 bg-blue-100 rounded-sm text-blue-500 cursor-pointer"
        >
          <IoIosSend className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default SendMessage;
