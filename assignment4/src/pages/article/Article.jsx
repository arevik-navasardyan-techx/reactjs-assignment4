import { useState } from "react";
import "./Article.css";

export default function Article() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (!title || !content) {
      alert("Please fill in both fields");
      return;
    }

    const savedArticles = JSON.parse(localStorage.getItem("articles")) || [];

    const newArticle = {
      title,
      content,
      createdAt: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "articles",
      JSON.stringify([...savedArticles, newArticle])
    );

    alert("Article saved!");
    setTitle("");
    setContent("");
  };

  return (
    <div className="write-article-container">
      <h1>Write an Article</h1>
      <input
        type="text"
        placeholder="Article Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Write your content here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>
      <button onClick={handleSave}>Save Article</button>
    </div>
  );
}
