import { configureStore, createSlice } from "@reduxjs/toolkit";

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };

const app = createSlice({
  name: "app",
  initialState: { authed: read("authed") === "1", dark: read("dark") === "1", posts: null, following: [] },
  reducers: {
    login: (s) => { s.authed = true; },
    logout: (s) => { s.authed = false; },
    setDark: (s, a) => { s.dark = a.payload; },
    setPosts: (s, a) => { s.posts = a.payload; },
    addPost: (s, a) => { s.posts = [a.payload, ...(s.posts ?? [])]; },
    patchPost: (s, a) => { Object.assign(s.posts.find((p) => p.id === a.payload.id), a.payload); },
    toggleFollow: (s, a) => {
      s.following = s.following.includes(a.payload) ? s.following.filter((u) => u !== a.payload) : [...s.following, a.payload];
    },
  },
});

export const { login, logout, setDark, setPosts, addPost, patchPost, toggleFollow } = app.actions;
export const store = configureStore({ reducer: app.reducer });

const sync = () => {
  const { authed, dark } = store.getState();
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("authed", authed ? "1" : "0"); localStorage.setItem("dark", dark ? "1" : "0"); } catch { /* storage blocked */ }
};
store.subscribe(sync);
sync();
