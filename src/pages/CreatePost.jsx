import { useState } from "react";
import { ImagePlus, MapPin, X, Smile } from "lucide-react";
import toast from "react-hot-toast";

export default function CreatePost({ onPublish }) {
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be below 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(file);
      setPreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please select an image.");
      return;
    }

    if (!caption.trim()) {
      toast.error("Please write a caption.");
      return;
    }

    setLoading(true);

    const newPost = {
      id: Date.now(),
      name: "Anto Sureshkumar",
      username: "anto.dev",
      avatar: "https://i.pravatar.cc/150?img=11",
      image: preview,
      location: location.trim() || "Somewhere",
      caption: caption.trim(),
      likes: 0,
      comments: 0,
      time: "Just now",
      liked: false,
    };

    onPublish(newPost);

    toast.success("Your post has been published!");

    setCaption("");
    setLocation("");
    setImage(null);
    setPreview("");
    setLoading(false);
  };

  return (
    <div className="create-page">
      <div className="create-heading">
        <div>
          <h2>Create a post</h2>
          <p>Share your moments with the Connectly community.</p>
        </div>
      </div>

      <form className="create-post-card" onSubmit={handleSubmit}>
        <div className="create-user">
          <img
            src="https://i.pravatar.cc/150?img=11"
            alt="Your profile"
          />
          <div>
            <strong>Anto Sureshkumar</strong>
            <span>Sharing with everyone</span>
          </div>
        </div>

        <textarea
          className="caption-input"
          placeholder="What's on your mind?"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          maxLength={500}
          rows={5}
        />

        <div className="caption-footer">
          <span>Add a caption to your post</span>
          <span>{caption.length}/500</span>
        </div>

        <div className="location-input">
          <MapPin size={19} />
          <input
            type="text"
            placeholder="Add location (optional)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="upload-area">
          {preview ? (
            <div className="image-preview">
              <img src={preview} alt="Post preview" />

              <button
                type="button"
                className="remove-image"
                onClick={removeImage}
                aria-label="Remove image"
              >
                <X size={19} />
              </button>
            </div>
          ) : (
            <label className="upload-placeholder">
              <span className="upload-icon">
                <ImagePlus size={30} />
              </span>
              <strong>Add photos to your post</strong>
              <span>Choose an image from your device</span>
              <span className="upload-format">
                JPG, PNG or WEBP · Maximum 5 MB
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                hidden
              />
            </label>
          )}
        </div>

        <div className="create-actions">
          <div className="create-tools">
            <ImagePlus size={20} />
            <span>Add photo</span>
            <Smile size={20} />
          </div>

          <button
            type="submit"
            className="publish-button"
            disabled={loading}
          >
            {loading ? "Publishing..." : "Publish Post"}
          </button>
        </div>
      </form>
    </div>
  );
}