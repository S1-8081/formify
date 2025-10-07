"use client";
import { TbMessageChatbot } from "react-icons/tb";

const AiCopilotMobile = ({setChatOverlayOpen}:{setChatOverlayOpen:(x:boolean)=>void}) => {
  
  return (
    <div className="fixed z-50 bottom-4 right-4 flex lg:hidden justify-end">
      <div
        onClick={() => setChatOverlayOpen(true)}
        className="p-2 rounded-full text-blue-100 bg-blue-500"
      >
        <TbMessageChatbot className="h-8 w-8" />
      </div>
    </div>
  );
};

export default AiCopilotMobile;
