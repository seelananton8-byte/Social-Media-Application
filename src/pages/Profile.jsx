import { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  Grid3X3,
  Bookmark,
  Settings,
  Edit3,
  X,
} from "lucide-react";
import "../styles/profile.css";

const initialUser = {
  name: "Anto Sureshkumar",
  username: "anto.dev",
  bio: "Developer in progress 💻 | MERN Stack Developer 🚀 | Building something creative.",
  website: "github.com",
  avatar: "https://i.pravatar.cc/200?img=11",
};

const samplePosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    likes: 128,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600",
    likes: 96,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    likes: 214,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    likes: 87,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600",
    likes: 156,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    likes: 73,
  },
];

function Profile() {
  const feed = useSelector((s) => s.posts) ?? [];
  const mine = [...feed.filter((p) => p.username === "anto.dev"), ...samplePosts];
  const saved = feed.filter((p) => p.saved);
  const [user, setUser] = useState(initialUser);
  const [activeTab, setActiveTab] = useState("posts");
  const [showEdit, setShowEdit] = useState(false);
  const [editData, setEditData] = useState(initialUser);

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setUser(editData);
    setShowEdit(false);
    toast.success("Profile updated");
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar-wrapper">
          <img src={user.avatar} alt={user.name} className="profile-avatar" />
        </div>

        <div className="profile-info">
          <div className="profile-top-row">
            <h2>{user.username}</h2>

            <button
              className="profile-edit-btn"
              onClick={() => {
                setEditData(user);
                setShowEdit(true);
              }}
            >
              <Edit3 size={15} />
              Edit Profile
            </button>

            <button className="profile-settings-btn" aria-label="Profile settings">
              <Settings size={19} />
            </button>
          </div>

          <div className="profile-stats">
            <div><strong>{mine.length}</strong> posts</div>
            <div><strong>1.2K</strong> followers</div>
            <div><strong>380</strong> following</div>
          </div>

          <div className="profile-bio">
            <h3>{user.name}</h3>
            <p>{user.bio}</p>
            <span>{user.website}</span>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        <button
          className={activeTab === "posts" ? "active" : ""}
          onClick={() => setActiveTab("posts")}
        >
          <Grid3X3 size={17} /> POSTS
        </button>

        <button
          className={activeTab === "saved" ? "active" : ""}
          onClick={() => setActiveTab("saved")}
        >
          <Bookmark size={17} /> SAVED
        </button>
      </div>

      {activeTab === "posts" || saved.length ? (
        <div className="profile-posts-grid">
          {(activeTab === "posts" ? mine : saved).map((post) => (
            <div className="profile-post-item" key={post.id}>
              <img src={post.image} alt="Profile post" />
              <div className="profile-post-overlay">
                <span>♥ {post.likes}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="profile-empty-state">
          <Bookmark size={35} />
          <h3>Saved Posts</h3>
          <p>Posts you save will appear here.</p>
        </div>
      )}

      {showEdit && (
        <div className="profile-modal-overlay">
          <div className="profile-edit-modal">
            <div className="profile-modal-header">
              <h3>Edit Profile</h3>
              <button onClick={() => setShowEdit(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="profile-edit-avatar">
                <img src={editData.avatar} alt="Profile" />
                <span>Change your profile information</span>
              </div>

              <label>Name</label>
              <input
                name="name"
                value={editData.name}
                onChange={handleEditChange}
                required
              />

              <label>Username</label>
              <input
                name="username"
                value={editData.username}
                onChange={handleEditChange}
                required
              />

              <label>Bio</label>
              <textarea
                name="bio"
                value={editData.bio}
                onChange={handleEditChange}
                rows="3"
              />

              <label>Website</label>
              <input
                name="website"
                value={editData.website}
                onChange={handleEditChange}
              />

              <button type="submit" className="profile-save-btn">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;