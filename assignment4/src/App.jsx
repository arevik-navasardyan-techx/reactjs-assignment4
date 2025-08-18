import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "./pages/signIn/SignIn";
import Dashboard from "./pages/dashboard/Dashboard";
import Error from "./pages/error/Error";
import Article from "./pages/article/Article";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/user/:id" element={<Dashboard />} />
        <Route path="/article" element={<Article />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </Router>
  );
}

export default App;
