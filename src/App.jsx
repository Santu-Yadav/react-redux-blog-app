import React from "react";
import {
  BrowserRouter as Router,
  Routes, // 'Switch' is now 'Routes'
  Route,
  Navigate, // 'Redirect' is now 'Navigate'
} from "react-router-dom";

import { Navbar } from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import PostsPage from "./pages/PostsPage";
import SinglePostPage from "./pages/SinglePostPage";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/posts/:id" element={<SinglePostPage />} />

        {/* Catch-all route to handle redirection */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
