import { useState } from "react";
import { useNavigate, useLocation, Outlet, useOutletContext } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { logout, setPosts, addPost, patchPost, toggleFollow } from "../store/store";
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

function Sidebar({ open, close }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  const items = [
    { label: "Home", path: "/", icon: HomeIcon },
    { label: "Explore", path: "/explore", icon: Compass },
    { label: "Messages", path: "/messages", icon: MessageCircle },
    { label: "Notifications", path: "/notifications", icon: Bell },
    { label: "Create Post", path: "/create", icon: PlusSquare },
    { label: "Profile", path: "/profile", icon: UserRound },
    { label: "Settings", path: "/settings", icon: SettingsIcon },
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
                className={`nav-item ${pathname === item.path ? "active" : ""}`}
                onClick={() => {
                  navigate(item.path);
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

          <button 
            className="nav-item logout"
            onClick={() => { dispatch(logout()); toast.success("Logged out"); }}
            >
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

function PostCard({ post }) {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const list = post.myComments ?? [];
  const update = (changes) => dispatch(patchPost({ id: post.id, ...changes }));

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/?post=${post.id}`);
      toast.success("Link copied");
    } catch { toast.error("Could not copy the link"); }
  };
  const comment = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    update({ myComments: [...list, text.trim()] });
    setText("");
    setOpen(true);
    toast.success("Comment posted");
  };

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-user">
          <img src={post.avatar} alt={post.name} />
          <div><strong>{post.name}</strong><span>{post.location}</span></div>
        </div>
      </div>
      <div className="post-media" onDoubleClick={() => { update({ liked: true }); setBurst((n) => n + 1); }}>
        <img className="post-image" src={post.image} alt={post.caption} loading="lazy" />
        {burst > 0 && <Heart key={burst} className="heart-burst" size={96} fill="currentColor" />}
      </div>
      <div className="post-content">
        <div className="post-actions">
          <div className="post-action-left">
            <button className={`icon-button ${post.liked ? "liked" : ""}`} onClick={() => update({ liked: !post.liked })} aria-label="Like post" aria-pressed={post.liked}>
              <Heart size={23} fill={post.liked ? "currentColor" : "none"} />
            </button>
            <button className="icon-button" onClick={() => setOpen(!open)} aria-label="Comments"><MessageSquare size={22} /></button>
            <button className="icon-button" onClick={share} aria-label="Share"><Send size={22} /></button>
          </div>
          <button className="icon-button" aria-label="Save post" aria-pressed={!!post.saved} onClick={() => { update({ saved: !post.saved }); toast.success(post.saved ? "Removed from saved" : "Saved"); }}>
            <Bookmark size={22} fill={post.saved ? "currentColor" : "none"} />
          </button>
        </div>
        <strong className="likes-count">{(post.likes + (post.liked ? 1 : 0)).toLocaleString()} likes</strong>
        <p className="post-caption"><strong>{post.username}</strong> {post.caption}</p>
        <button className="comments-link" onClick={() => setOpen(!open)}>View all {post.comments + list.length} comments</button>
        {open && list.map((c, i) => <p className="post-caption" key={i}><strong>anto.dev</strong> {c}</p>)}
        <span className="post-time">{post.time}</span>
        <form className="comment-form" onSubmit={comment}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment..." aria-label="Add a comment" />
          <button disabled={!text.trim()}>Post</button>
        </form>
      </div>
    </article>
  );
}

function RightPanel() {
  const following = useSelector((st) => st.following);
  const dispatch = useDispatch();

  const follow = (u) => {
    dispatch(toggleFollow(u));
    toast.success(following.includes(u) ? `Unfollowed @${u}` : `Following @${u}`);
  };

  return (
    <aside className="right-panel">
      <div className="current-user">
        <img src="https://i.pravatar.cc/150?img=11" alt="Anto" />
        <div>
          <strong>anto.dev</strong>
          <span>Anto Sureshkumar</span>
        </div>
      </div>

      <div className="suggestion-heading">
        <strong>Suggested for you</strong>
      </div>

      <div className="suggestions-list">
        {suggestions.map((user) => (
          <div className="suggestion-user" key={user.username}>
            <img src={user.avatar} alt={user.name} />
            <div className="suggestion-info">
              <strong>{user.username}</strong>
              <span>{user.name}</span>
            </div>
            <button onClick={() => follow(user.username)}>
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
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const titles = { "/": "Home", "/explore": "Explore", "/messages": "Messages", "/notifications": "Notifications", "/create": "Create post", "/profile": "My profile", "/settings": "Settings" };
  const posts = useSelector((st) => st.posts);
  const [search, setSearch] = useState("");
  if (!posts) dispatch(setPosts(initialPosts));

  return (
    <div className="app-layout">
      <Sidebar open={menuOpen} close={() => setMenuOpen(false)} />
      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={23} /></button>
          <h2>{titles[pathname]}</h2>
          <div className="search-box">
            <Search size={18} />
            <input placeholder="Search your feed..." value={search} onChange={(e) => { setSearch(e.target.value); if (pathname !== "/") navigate("/"); }} />
          </div>
          <button className="topbar-notification" aria-label="Notifications" onClick={() => navigate("/notifications")}><Bell size={21} /><span /></button>
        </header>
        <Outlet context={search} />
      </main>
    </div>
  );
}

export function Feed() {
  const posts = useSelector((st) => st.posts) ?? [];
  const q = (useOutletContext() ?? "").toLowerCase();
  const shown = posts.filter((p) => `${p.name} ${p.username} ${p.caption} ${p.location}`.toLowerCase().includes(q));
  return (
    <div className="feed-layout">
      <div className="feed-column">
        <Stories />
        {shown.map((post) => <PostCard key={post.id} post={post} />)}
        {shown.length === 0 && <p className="explore-empty">No posts match your search.</p>}
      </div>
      <RightPanel />
    </div>
  );
}

export function NewPost() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return <CreatePost onPublish={(p) => { dispatch(addPost(p)); navigate("/"); }} />;
}
