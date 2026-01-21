import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { generateRandomName, makeRandomMessage } from "../utils/helper";
import ChatMessage from "./ChatMessage";

const LiveChat = () => {
  const [liveMessage, setLiveMessage] = useState("");
  const dispatch = useDispatch();

  const chatMessages = useSelector((store) => store.chat.messages);

  useEffect(() => {
    const i = setInterval(() => {
      dispatch(
        addMessage({
          name: generateRandomName(),
          message: makeRandomMessage(20) + " 🚀",
        })
      );
    }, 2000);

    return () => clearInterval(i);
  }, [dispatch]);

  return (
    <div className="flex flex-col h-[600px] border border-gray-300 rounded-xl overflow-hidden bg-white">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
        <h3 className="font-semibold text-sm">Live Chat</h3>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto flex flex-col-reverse px-2 py-2 bg-white">
        <div>
          {chatMessages.map((c, i) => (
            <ChatMessage key={i} name={c.name} message={c.message} />
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        className="border-t border-gray-200 p-3 bg-gray-50"
        onSubmit={(e) => {
          e.preventDefault();
          if (liveMessage.trim()) {
            dispatch(
              addMessage({
                name: "You",
                message: liveMessage,
              })
            );
            setLiveMessage("");
          }
        }}
      >
        <div className="flex gap-2">
          <input
            className="flex-1 px-3 py-2 border border-gray-300 rounded-full outline-none focus:border-blue-500 text-sm"
            type="text"
            placeholder="Say something..."
            value={liveMessage}
            onChange={(e) => setLiveMessage(e.target.value)}
          />
          <button 
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors text-sm font-medium"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default LiveChat;