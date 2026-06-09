export default function Sidebar({
  chats,
  currentChat,
  createChat,
  selectChat,
  deleteChat,
}) {
  return (
    <div className="w-64 bg-gray-900 text-white p-4">
      <button
        onClick={createChat}
        className="
          w-full
          bg-green-600
          p-2
          rounded
          mb-4
        "
      >
        + New Chat
      </button>

      {chats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => selectChat(chat.id)}
          className={`
            p-2
            rounded
            cursor-pointer
            mb-2
            flex
            justify-between
            items-center
            group
            ${
              currentChat === chat.id
                ? "bg-gray-700"
                : ""
            }
          `}
        >
          <span>{chat.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              deleteChat(chat.id);
            }}
            className="
              text-gray-400
              hover:text-red-500
              opacity-0
              group-hover:opacity-100
              transition-opacity
              ml-2
              p-1
            "
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}