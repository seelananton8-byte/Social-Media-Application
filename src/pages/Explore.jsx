import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { toggleFollow as follow } from "../store/store";
import {
  Search,
  Compass,
  TrendingUp,
  Users,
  Heart,
  MessageCircle,
  Check,
} from "lucide-react";

const explorePosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
    user: "Sophia Williams",
    username: "sophia.w",
    likes: 1248,
    comments: 86,
    category: "Travel",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",
    user: "James Anderson",
    username: "james.a",
    likes: 856,
    comments: 42,
    category: "Nature",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=700",
    user: "Olivia Brown",
    username: "olivia.b",
    likes: 2100,
    comments: 120,
    category: "Travel",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700",
    user: "Emma Wilson",
    username: "emma.w",
    likes: 975,
    comments: 65,
    category: "Lifestyle",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=700",
    user: "Daniel Smith",
    username: "daniel.s",
    likes: 1450,
    comments: 98,
    category: "Nature",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700",
    user: "Sophia Williams",
    username: "sophia.w",
    likes: 1890,
    comments: 104,
    category: "Photography",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=700",
    user: "James Anderson",
    username: "james.a",
    likes: 760,
    comments: 38,
    category: "Travel",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700",
    user: "Olivia Brown",
    username: "olivia.b",
    likes: 1120,
    comments: 73,
    category: "Nature",
  },
];

const users = [
  {
    id: 1,
    name: "Sophia Williams",
    username: "sophia.w",
    avatar: "https://i.pravatar.cc/150?img=47",
    bio: "Travel lover ✈️ | Photographer 📸",
    followers: "12.5K",
  },
  {
    id: 2,
    name: "James Anderson",
    username: "james.a",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Creative mind | Exploring the world",
    followers: "8.2K",
  },
  {
    id: 3,
    name: "Olivia Brown",
    username: "olivia.b",
    avatar: "https://i.pravatar.cc/150?img=44",
    bio: "Lifestyle | Fashion | Daily moments",
    followers: "15.8K",
  },
  {
    id: 4,
    name: "Daniel Smith",
    username: "daniel.s",
    avatar: "https://i.pravatar.cc/150?img=13",
    bio: "Nature enthusiast 🌿",
    followers: "6.4K",
  },
  {
    id: 5,
    name: "Emma Wilson",
    username: "emma.w",
    avatar: "https://i.pravatar.cc/150?img=45",
    bio: "Creating memories ✨",
    followers: "9.1K",
  },
];

const categories = ["All", "Travel", "Nature", "Lifestyle", "Photography"];

export default function Explore() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const following = useSelector((st) => st.following);
  const dispatch = useDispatch();

  const filteredPosts = useMemo(() => {
    return explorePosts.filter((post) => {
      const matchesSearch =
        post.user.toLowerCase().includes(search.toLowerCase()) ||
        post.username.toLowerCase().includes(search.toLowerCase()) ||
        post.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.username.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const toggleFollow = (u) => {
    dispatch(follow(u));
    toast.success(following.includes(u) ? `Unfollowed @${u}` : `Following @${u}`);
  };

  return (
    <div className="explore-page">
      <div className="explore-heading">
        <div>
          <div className="explore-title">
            <Compass size={25} />
            <h2>Explore</h2>
          </div>
          <p>Discover new people, ideas and moments.</p>
        </div>
      </div>

      <div className="explore-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search people, usernames or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <section className="explore-users-section">
        <div className="explore-section-heading">
          <div>
            <Users size={19} />
            <h3>People you may know</h3>
          </div>
          <span>{filteredUsers.length} users</span>
        </div>

        <div className="explore-users-list">
          {filteredUsers.map((user) => {
            const isFollowing = following.includes(user.username);

            return (
              <article className="explore-user-card" key={user.id}>
                <img src={user.avatar} alt={user.name} />

                <div className="explore-user-info">
                  <strong>{user.name}</strong>
                  <span>@{user.username}</span>
                  <p>{user.bio}</p>
                  <small>{user.followers} followers</small>
                </div>

                <button
                  className={`explore-follow-btn ${
                    isFollowing ? "following" : ""
                  }`}
                  onClick={() => toggleFollow(user.username)}
                >
                  {isFollowing ? (
                    <>
                      <Check size={14} /> Following
                    </>
                  ) : (
                    "Follow"
                  )}
                </button>
              </article>
            );
          })}

          {filteredUsers.length === 0 && (
            <p className="explore-empty">No users found.</p>
          )}
        </div>
      </section>

      <section className="discover-section">
        <div className="explore-section-heading">
          <div>
            <TrendingUp size={19} />
            <h3>Discover posts</h3>
          </div>
          <span>Explore the community</span>
        </div>

        <div className="explore-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "selected" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="explore-post-grid">
          {filteredPosts.map((post) => (
            <article className="explore-post-card" key={post.id}>
              <img src={post.image} alt={`${post.category} post`} />

              <div className="explore-post-overlay">
                <div>
                  <span>
                    <Heart size={18} fill="white" /> {post.likes.toLocaleString()}
                  </span>
                  <span>
                    <MessageCircle size={18} fill="white" /> {post.comments}
                  </span>
                </div>
                <p>@{post.username}</p>
              </div>
            </article>
          ))}

          {filteredPosts.length === 0 && (
            <p className="explore-empty">No posts found.</p>
          )}
        </div>
      </section>
    </div>
  );
}