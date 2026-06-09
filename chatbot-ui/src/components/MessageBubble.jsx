export default function MessageBubble({
  role,
  content,
}) {
  const isUser = role === "user";

  return (
    <div
      className={`flex mb-4 ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[75%]
          px-5
          py-3
          rounded-2xl
          shadow
          ${
            isUser
              ? "bg-blue-600 text-white"
              : "bg-white text-black"
          }
        `}
      >
        {content}
      </div>
    </div>
  );
}