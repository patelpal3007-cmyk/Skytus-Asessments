import React, { useState } from "react";
import "./App.css";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";

function App() {
  const [blogs] = useState([
    {
      id: 1,
      title: "Master ReactJS in 2026",
      author: "Patel Pal",
      date: "27 May 2026",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      description:
        "ReactJS is one of the most popular JavaScript libraries for building modern web applications.",
      content:
        "ReactJS helps developers build fast, interactive, and reusable user interfaces. It uses components, props, state, and hooks to create powerful single-page applications."
    },
    {
      id: 2,
      title: "Why UI Design Matters",
      author: "Design Studio",
      date: "20 May 2026",
      image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
      description:
        "A beautiful UI improves user experience and makes websites more professional.",
      content:
        "Good UI design focuses on colors, spacing, typography, layout, and responsiveness. A clean design helps users understand content easily."
    },
    {
      id: 3,
      title: "JavaScript Tips for Beginners",
      author: "Code Expert",
      date: "15 May 2026",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      description:
        "Learn simple JavaScript tips that every beginner should know.",
      content:
        "JavaScript is used to add interactivity to websites. Beginners should focus on variables, functions, arrays, objects, DOM manipulation, and events."
    }
  ]);

  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <div className="app">
      <header className="header">
        <h1>My Blog Space</h1>
        <p>Read latest articles about React, UI Design and JavaScript</p>
      </header>

      {selectedBlog ? (
        <BlogDetail blog={selectedBlog} onBack={() => setSelectedBlog(null)} />
      ) : (
        <BlogList blogs={blogs} onSelectBlog={setSelectedBlog} />
      )}
    </div>
  );
}

export default App;