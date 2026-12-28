import { useState } from "react";
import {
  Search,
  Send,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  ArrowLeft,
} from "lucide-react";
import "../styles/messages.css";

const initialChats = [
  {
    id: 1,
    name: "Sarah Johnson",
    username: "sarah_j",
    avatar: "https://i.pravatar.cc/150?img=47",
    online: true,
    lastMessage: "That sounds great!",
    time: "10:30 AM",
    messages: [
      { id: 1, text: "Hey! How are you?", sender: "them", time: "10:20 AM" },
      { id: 2, text: "I'm doing great. How about you?", sender: "me", time: "10:25 AM" },
      { id: 3, text: "That sounds great!", sender: "them", time: "10:30 AM" },
    ],
  },
  {
    id: 2,
    name: "Michael Smith",
    username: "michael_s",
    avatar: "https://i.pravatar.cc/150?img=12",
    online: true,
    lastMessage: "See you tomorrow!",
    time: "Yesterday",
    messages: [
      { id: 1, text: "Are we meeting tomorrow?", sender: "them", time: "Yesterday" },
      { id: 2, text: "Yes, see you tomorrow!", sender: "me", time: "Yesterday" },
    ],
  },
  {
    id: 3,
    name: "Emily Davis",
    username: "emily_d",
    avatar: "https://i.pravatar.cc/150?img=44",
    online: false,
    lastMessage: "Thank you ❤️",
    time: "Yesterday",
    messages: [
      { id: 1, text: "Thanks for sharing!", sender: "them", time: "Yesterday" },
      { id: 2, text: "You're welcome ❤️", sender: "me", time: "Yesterday" },
    ],
  },
  {
    id: 4,
    name: "David Wilson",
    username: "david_w",
    avatar: "https://i.pravatar.cc/150?img=11",
    online: false,
    lastMessage: "Let's catch up soon.",
    time: "Monday",
    messages: [
      { id: 1, text: "Hey! Long time no see.", sender: "them", time: "Monday" },
      { id: 2, text: "Let's catch up soon.", sender: "me", time: "Monday" },
    ],
  },
];

function Messages() {
  const [chats, setChats] = useState(initialChats);
  const [selectedChat, setSelectedChat] = useState(initialChats[0]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [mobileChatOpen, setMobileChatOpen] = useState(false);

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedChats = chats.map((chat) =>
      chat.id === selectedChat.id
        ? {
            ...chat,
            lastMessage: newMessage.text,
            time: newMessage.time,
            messages: [...chat.messages, newMessage],
          }
        : chat
    );

    setChats(updatedChats);
    setSelectedChat(updatedChats.find((chat) => chat.id === selectedChat.id));
    setMessage("");
  };

  return (
    <div className={`messages-page ${mobileChatOpen ? "chat-open" : ""}`}>
      <div className="messages-sidebar">
        <div className="messages-sidebar-header">
          <h2>Messages</h2>
          <p>Connect with your friends</p>
        </div>

        <div className="messages-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="conversation-list">
          {filteredChats.map((chat) => (
            <div
              key={chat.id}
              className={`conversation-item ${
                selectedChat.id === chat.id ? "active" : ""
              }`}
              onClick={() => {
                setSelectedChat(chat);
                setMobileChatOpen(true);
              }}
            >
              <div className="chat-avatar">
                <img src={chat.avatar} alt={chat.name} />
                {chat.online && <span className="online-dot" />}
              </div>

              <div className="conversation-info">
                <div className="conversation-top">
                  <h4>{chat.name}</h4>
                  <span>{chat.time}</span>
                </div>
                <p>{chat.lastMessage}</p>
              </div>
            </div>
          ))}

          {filteredChats.length === 0 && (
            <p className="no-conversations">No conversations found.</p>
          )}
        </div>
      </div>

      <div className="chat-window">
        <div className="chat-header">
          <button
            className="mobile-back"
            onClick={() => setMobileChatOpen(false)}
          >
            <ArrowLeft size={20} />
          </button>

          <img src={selectedChat.avatar} alt={selectedChat.name} />

          <div className="chat-user-info">
            <h3>{selectedChat.name}</h3>
            <span>{selectedChat.online ? "Active now" : "Offline"}</span>
          </div>

          <div className="chat-actions">
            <button aria-label="Voice call"><Phone size={19} /></button>
            <button aria-label="Video call"><Video size={20} /></button>
            <button aria-label="More options"><MoreVertical size={20} /></button>
          </div>
        </div>

        <div className="chat-messages">
          <div className="chat-start-info">
            <img src={selectedChat.avatar} alt={selectedChat.name} />
            <h3>{selectedChat.name}</h3>
            <p>@{selectedChat.username}</p>
          </div>

          {selectedChat.messages.map((msg) => (
            <div
              key={msg.id}
              className={`message-row ${msg.sender === "me" ? "my-message" : ""}`}
            >
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span>{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        <form className="message-input-area" onSubmit={sendMessage}>
          <button type="button" aria-label="Add attachment">
            <Paperclip size={20} />
          </button>

          <input
            type="text"
            placeholder="Write a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="button" aria-label="Add emoji">
            <Smile size={20} />
          </button>

          <button
            type="submit"
            className="send-message-btn"
            disabled={!message.trim()}
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default Messages;