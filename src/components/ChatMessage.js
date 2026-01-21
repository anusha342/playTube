const ChatMessage = ({ name, message }) => {
  return (
    <div className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
      <img
        className="h-6 w-6 rounded-full flex-shrink-0 mt-0.5"
        alt="user"
        src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
      />
      <div className="flex-1 min-w-0">
        <span className="font-semibold text-xs text-gray-700">{name}</span>
        <p className="text-sm text-gray-600 break-words">{message}</p>
      </div>
    </div>
  );
};

export default ChatMessage;