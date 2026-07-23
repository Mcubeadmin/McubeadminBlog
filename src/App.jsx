import { createContext, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageLayout from "./pages/PageLayout";
import Resume from "./pages/Resume";
import ProjectsPage from "./pages/Projects";
import Blogs from "./pages/Blogs";
import Article from "./pages/Article";
import Videos from "./pages/Videos";
import "./styles/global.css";

export const ThemeContext = createContext();

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    const link = document.querySelector("link[href*='highlight.js']");
    if (link) {
      link.href =
        theme === "dark"
          ? "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css"
          : "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-light.min.css";
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <BrowserRouter>
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<Blogs />} />
            <Route path="/article/:slug" element={<Article />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/resume" element={<Resume />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}