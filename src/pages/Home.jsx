import { useState } from "react";
import {
  Home as HomeIcon,
  Compass,
  Bell,
  MessageCircle,
  PlusSquare,
  UserRound,
  Settings as SettingsIcon,
  Search,
  Heart,
  MessageSquare,
  Send,
  MoreHorizontal,
  Bookmark,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import CreatePost from "./CreatePost";
import Explore from "./Explore";
import Profile from "./Profile";
import Notifications from "./Notifications";
import Settings from "./Settings";
import Messages from "./Messages";

const stories = [
  { name: "Your story", avatar: "https://i.pravatar.cc/150?img=11", own: true },
  { name: "Sophia", avatar: "https://i.pravatar.cc/150?img=47" },
  { name: "James", avatar: "https://i.pravatar.cc/150?img=12" },
  { name: "Olivia", avatar: "https://i.pravatar.cc/150?img=44" },
  { name: "Daniel", avatar: "https://i.pravatar.cc/150?img=13" },
  { name: "Emma", avatar: "https://i.pravatar.cc/150?img=45" },
];

const initialPosts = [
  {
    id: 1,
    name: "Sophia Williams",
    username: "sophia.w",
    avatar: "https://i.pravatar.cc/150?img=47",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    location: "Swiss Alps",
    caption: "Finding peace in the little moments. Nature never disappoints! 🌿",
    likes: 1248,
    comments: 86,
    time: "2 hours ago",
    liked: false,
  },
  {
    id: 2,
    name: "James Anderson",
    username: "james.a",
    avatar: "https://i.pravatar.cc/150?img=12",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    location: "California",
    caption: "Weekend adventures and unforgettable memories. ✨",
    likes: 856,
    comments: 42,
    time: "5 hours ago",
    liked: false,
  },
];

const suggestions = [
  { name: "Olivia Brown", username: "olivia.b", avatar: "https://i.pravatar.cc/150?img=44" },
  { name: "Daniel Smith", username: "daniel.s", avatar: "https://i.pravatar.cc/150?img=13" },
  { name: "Emma Wilson", username: "emma.w", avatar: "https://i.pravatar.cc/150?img=45" },
];

function Sidebar({ active, setActive, open, close }) {
  const items = [
    { label: "Home", icon: HomeIcon },
    { label: "Explore", icon: Compass },
    { label: "Messages", icon: MessageCircle },
    { label: "Notifications", icon: Bell },
    { label: "Create Post", icon: PlusSquare },
    { label: "Profile", icon: UserRound },
    { label: "Settings", icon: SettingsIcon },
  ];

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={close} />}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-icon">C</span>
          <span>connectly</span>
          <button className="close-sidebar" onClick={close}>
            <X size={21} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${active === item.label ? "active" : ""}`}
                onClick={() => {
                  setActive(item.label);
                  close();
                }}
              >
                <Icon size={21} strokeWidth={1.9} />
                <span>{item.label}</span>
                {item.label === "Notifications" && (
                  <span className="notification-dot" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <img src="https://i.pravatar.cc/150?img=11" alt="Your profile" />
            <div>
              <strong>Anto Sureshkumar</strong>
              <span>@anto.dev</span>
            </div>
            <MoreHorizontal size={20} />
          </div>

          <button className="nav-item logout">
            <LogOut size={20} />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function Stories() {
  return (
    <section className="stories-section">
      <div className="section-heading">
        <h3>Stories</h3>
        <button>See all</button>
      </div>

      <div className="stories-list">
        {stories.map((story) => (
          <button className="story-item" key={story.name}>
            <div className={`story-ring ${story.own ? "own-story" : ""}`}>
              <img src={story.avatar} alt={story.name} />
              {story.own && <span className="story-add">+</span>}
            </div>
            <span>{story.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function PostCard({ post, onLike }) {
  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-user">
          <img src={post.avatar} alt={post.name} />
          <div>
            <strong>{post.name}</strong>
            <span>{post.location}</span>
          </div>
        </div>
        <button className="icon-button" aria-label="More options">
          <MoreHorizontal size={22} />
        </button>
      </div>

      <img className="post-image" src={post.image} alt="Post" />

      <div className="post-content">
        <div className="post-actions">
          <div className="post-action-left">
            <button
              className={`icon-button ${post.liked ? "liked" : ""}`}
              onClick={() => onLike(post.id)}
              aria-label="Like post"
            >
              <Heart size={23} fill={post.liked ? "currentColor" : "none"} />
            </button>
            <button className="icon-button" aria-label="Comments">
              <MessageSquare size={22} />
            </button>
            <button className="icon-button" aria-label="Share">
              <Send size={22} />
            </button>
          </div>
          <button className="icon-button" aria-label="Save post">
            <Bookmark size={22} />
          </button>
        </div>

        <strong className="likes-count">
          {(post.likes + (post.liked ? 1 : 0)).toLocaleString()} likes
        </strong>

        <p className="post-caption">
          <strong>{post.username}</strong> {post.caption}
        </p>

        <button className="comments-link">
          View all {post.comments} comments
        </button>

        <span className="post-time">{post.time}</span>
      </div>
    </article>
  );
}

function RightPanel() {
  const [following, setFollowing] = useState([]);

  const toggleFollow = (username) => {
    setFollowing((prev) =>
      prev.includes(username)
        ? prev.filter((name) => name !== username)
        : [...prev, username]
    );
  };

  return (
    <aside className="right-panel">
      <div className="current-user">
        <img src="https://i.pravatar.cc/150?img=11" alt="Anto" />
        <div>
          <strong>anto.dev</strong>
          <span>Anto Sureshkumar</span>
        </div>
        <button className="switch-button">Switch</button>
      </div>

      <div className="suggestion-heading">
        <strong>Suggested for you</strong>
        <button>See All</button>
      </div>

      <div className="suggestions-list">
        {suggestions.map((user) => (
          <div className="suggestion-user" key={user.username}>
            <img src={user.avatar} alt={user.name} />
            <div className="suggestion-info">
              <strong>{user.username}</strong>
              <span>{user.name}</span>
            </div>
            <button onClick={() => toggleFollow(user.username)}>
              {following.includes(user.username) ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>

      <div className="right-footer">
        <p>About · Help · Privacy · Terms</p>
        <span>© 2026 CONNECTLY</span>
      </div>
    </aside>
  );
}

export default function Home() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, liked: !post.liked } : post
      )
    );
  };

  return (
    <div className="app-layout">
      <Sidebar
        active={active}
        setActive={setActive}
        open={menuOpen}
        close={() => setMenuOpen(false)}
      />

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>

          <h2>
            {active === "Explore"
              ? "Explore"
              : active === "Create Post"
              ? "Create Post"
              : active === "Profile"
              ? "My Profile"
              : active === "Messages"
              ? "Messages"
              : active === "Settings"
              ? "Settings"
              : "Home Feed"}
          </h2>
          
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search people, posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button className="topbar-notification" aria-label="Notifications">
            <Bell size={21} />
            <span />
          </button>
        </header>

        {active === "Create Post" ? (
            <CreatePost
              onPublish={(newPost) => {
                setPosts((prev) => [newPost, ...prev]);
                setActive("Home");
              }}
            />
          ) : active === "Explore" ? (
            <Explore />
          ) : active === "Profile" ? (
            <Profile />
          ) : active === "Notifications" ? (
            <Notifications />
          ) : active === "Messages" ? (
            <Messages /> 
          ) : active === "Settings" ? (
            <Settings /> 
          ) : 
          (
            <div className="feed-layout">
              <div className="feed-column">
                <Stories />

                <div className="feed-heading">
                  <div>
                    <h2>Your Feed</h2>
                    <p>See what's happening around you</p>
                  </div>
                  <button className="latest-button">Latest ↓</button>
                </div>

                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                  />
                ))}
              </div>

              <RightPanel />
            </div>
          )}
      </main>
    </div>
  );
}