import { Conversation } from "../types/Message";

const RenderMessage = ({ conversation }: { conversation: Conversation[] }) => {
  return (
    <div className="flex-1 max-h-[85vh] lg:max-h-[60vh] flex flex-col gap-4 text-neutral-500 overflow-y-scroll">
      {conversation.map((data, idx) => {
        return (
          <div
            key={idx}
            className={`flex ${data.sentBy == "user"? "justify-end":"justify-start"}`}
          >
            <div
              className={`max-w-[80%] p-2 rounded-sm  ${
                data.sentBy == "user" ? "bg-blue-500 text-white text-right" : "bg-gray-100 text-gray-800  text-left"
              }`}
            >
              {data.message}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RenderMessage;
