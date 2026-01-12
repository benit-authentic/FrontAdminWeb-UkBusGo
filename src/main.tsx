import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { useEffect } from "react";

const setInitialTheme = () => {
  // Prend le thème du localStorage ou du système
  const userTheme = localStorage.getItem("theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (userTheme === "dark" || (!userTheme && systemDark)) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

setInitialTheme();

createRoot(document.getElementById("root")!).render(<App />);
