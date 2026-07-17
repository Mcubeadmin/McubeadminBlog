import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageLayout from "./pages/PageLayout";
import Resume from "./pages/Resume";
import ProjectsPage from "./pages/Projects";
import Blogs from "./pages/Blogs";
import Article from "./pages/Article";
import Videos from "./pages/Videos";
import "./styles/global.css";

export default function App() {
  return (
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
  );
}