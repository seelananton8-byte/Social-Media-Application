import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { setDark } from "../store/store";
import {
  User,
  Lock,
  Bell,
  Moon,
  Sun,
  Shield,
  Eye,
  EyeOff,
  Save,
} from "lucide-react";

import "../styles/settings.css";

function Settings() {
  const [activeTab, setActiveTab] = useState("account");
  const darkMode = useSelector((s) => s.dark);
  const dispatch = useDispatch();
  const [privateAccount, setPrivateAccount] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    name: "Anto Sureshkumar",
    username: "anto.dev",
    email: "anto@example.com",
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPassword({ ...password, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (activeTab === "password") {
      if (!password.current || password.newPassword.length < 8) return toast.error("Enter your current password and a new one of 8+ characters");
      if (password.newPassword !== password.confirm) return toast.error("Passwords do not match");
      return toast("Password change needs the backend");
    }
    toast.success("Settings saved");
  };

  const tabs = [
    { id: "account", label: "Account", icon: User },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Moon },
    { id: "password", label: "Password", icon: Lock },
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h2>Settings</h2>
        <p>Manage your account and preferences</p>
      </div>

      <div className="settings-container">
        <aside className="settings-sidebar">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                className={`settings-tab ${
                  activeTab === tab.id ? "active" : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        <div className="settings-content">
          {activeTab === "account" && (
            <div className="settings-section">
              <h3>Account Information</h3>
              <p className="settings-description">
                Update your personal account details.
              </p>

              <label>Full Name</label>
              <input
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
              />

              <label>Username</label>
              <input
                name="username"
                value={profile.username}
                onChange={handleProfileChange}
              />

              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={profile.email}
                onChange={handleProfileChange}
              />
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="settings-section">
              <h3>Privacy Settings</h3>
              <p className="settings-description">
                Control who can see your content.
              </p>

              <div className="settings-option">
                <div>
                  <h4>Private Account</h4>
                  <p>Only approved followers can see your posts.</p>
                </div>

                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={privateAccount}
                    onChange={(e) => setPrivateAccount(e.target.checked)}
                  />
                  <span />
                </label>
              </div>

              <div className="settings-option">
                <div>
                  <h4>Activity Status</h4>
                  <p>Show when you are active.</p>
                </div>

                <label className="settings-switch">
                  <input type="checkbox" defaultChecked />
                  <span />
                </label>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="settings-section">
              <h3>Notification Preferences</h3>
              <p className="settings-description">
                Choose how you want to receive updates.
              </p>

              <div className="settings-option">
                <div>
                  <h4>Email Notifications</h4>
                  <p>Receive updates through email.</p>
                </div>

                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(e) =>
                      setEmailNotifications(e.target.checked)
                    }
                  />
                  <span />
                </label>
              </div>

              <div className="settings-option">
                <div>
                  <h4>Push Notifications</h4>
                  <p>Receive notifications on your device.</p>
                </div>

                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={pushNotifications}
                    onChange={(e) =>
                      setPushNotifications(e.target.checked)
                    }
                  />
                  <span />
                </label>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="settings-section">
              <h3>Appearance</h3>
              <p className="settings-description">
                Customize how Connectly looks.
              </p>

              <div className="settings-option">
                <div className="settings-theme-info">
                  {darkMode ? <Moon size={21} /> : <Sun size={21} />}
                  <div>
                    <h4>Dark Mode</h4>
                    <p>Switch between light and dark appearance.</p>
                  </div>
                </div>

                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={(e) => { dispatch(setDark(e.target.checked)); toast.success(e.target.checked ? "Dark mode on" : "Light mode on"); }}
                  />
                  <span />
                </label>
              </div>
            </div>
          )}

          {activeTab === "password" && (
            <div className="settings-section">
              <h3>Change Password</h3>
              <p className="settings-description">
                Keep your account secure with a strong password.
              </p>

              <label>Current Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="current"
                  value={password.current}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={password.newPassword}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
              />

              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirm"
                value={password.confirm}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
              />
            </div>
          )}

          <button className="settings-save-btn" onClick={handleSave}>
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;