import { useState } from "react";
import toast from "react-hot-toast";
import {
  Heart,
  MessageCircle,
  UserPlus,
  AtSign,
  Check,
  CheckCheck,
  Bell,
} from "lucide-react";

import "../styles/notifications.css";

const initialNotifications = [
  {
    id: 1,
    type: "like",
    name: "Sarah Johnson",
    username: "sarah_j",
    message: "liked your post.",
    time: "2 minutes ago",
    avatar: "https://i.pravatar.cc/100?img=47",
    read: false,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=100",
  },
  {
    id: 2,
    type: "follow",
    name: "David Miller",
    username: "david_m",
    message: "started following you.",
    time: "15 minutes ago",
    avatar: "https://i.pravatar.cc/100?img=12",
    read: false,
  },
  {
    id: 3,
    type: "comment",
    name: "Emma Wilson",
    username: "emma_w",
    message: 'commented: "Amazing work! 🔥"',
    time: "1 hour ago",
    avatar: "https://i.pravatar.cc/100?img=44",
    read: false,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100",
  },
  {
    id: 4,
    type: "mention",
    name: "Alex Brown",
    username: "alex_b",
    message: "mentioned you in a comment.",
    time: "3 hours ago",
    avatar: "https://i.pravatar.cc/100?img=33",
    read: true,
  },
  {
    id: 5,
    type: "like",
    name: "Sophia Taylor",
    username: "sophia_t",
    message: "liked your post.",
    time: "Yesterday",
    avatar: "https://i.pravatar.cc/100?img=49",
    read: true,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=100",
  },
  {
    id: 6,
    type: "follow",
    name: "Michael Scott",
    username: "michael_s",
    message: "started following you.",
    time: "Yesterday",
    avatar: "https://i.pravatar.cc/100?img=15",
    read: true,
  },
];

function NotificationIcon({ type }) {
  if (type === "like") {
    return <Heart size={15} fill="white" />;
  }

  if (type === "comment") {
    return <MessageCircle size={15} />;
  }

  if (type === "follow") {
    return <UserPlus size={15} />;
  }

  return <AtSign size={15} />;
}

function Notifications() {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [activeTab, setActiveTab] = useState("all");

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications =
    activeTab === "unread"
      ? notifications.filter((notification) => !notification.read)
      : notifications;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    toast.success("All caught up");
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <h2>Notifications</h2>
          <p>Stay updated with your activity</p>
        </div>

        <div className="notification-count">
          <Bell size={18} />
          <span>{unreadCount} new</span>
        </div>
      </div>

      <div className="notifications-toolbar">
        <div className="notification-tabs">
          <button
            className={activeTab === "all" ? "active" : ""}
            onClick={() => setActiveTab("all")}
          >
            All
          </button>

          <button
            className={activeTab === "unread" ? "active" : ""}
            onClick={() => setActiveTab("unread")}
          >
            Unread
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount}</span>
            )}
          </button>
        </div>

        <button
          className="mark-all-btn"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          <CheckCheck size={16} />
          Mark all as read
        </button>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              className={`notification-item ${
                !notification.read ? "unread" : ""
              }`}
              key={notification.id}
            >
              <div className="notification-avatar-wrapper">
                <img
                  src={notification.avatar}
                  alt={notification.name}
                  className="notification-avatar"
                />

                <div className={`notification-type-icon ${notification.type}`}>
                  <NotificationIcon type={notification.type} />
                </div>
              </div>

              <div className="notification-content">
                <p>
                  <strong>{notification.name}</strong>{" "}
                  {notification.message}
                </p>

                <span className="notification-time">
                  {notification.time}
                </span>
              </div>

              {notification.image && (
                <img
                  src={notification.image}
                  alt="Post preview"
                  className="notification-post-image"
                />
              )}

              {!notification.read && (
                <button
                  className="notification-read-btn"
                  onClick={() => markAsRead(notification.id)}
                  title="Mark as read"
                  aria-label={`Mark ${notification.name}'s notification as read`}
                >
                  <Check size={16} />
                </button>
              )}

              {!notification.read && (
                <span className="notification-unread-dot" />
              )}
            </div>
          ))
        ) : (
          <div className="notifications-empty">
            <Bell size={38} />
            <h3>You're all caught up!</h3>
            <p>No unread notifications right now.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;