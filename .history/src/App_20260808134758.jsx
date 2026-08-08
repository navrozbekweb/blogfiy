import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:slug" element={<PostDetail />} />
        </Route>

        {/*
          Admin va Auth route'lari (Dashboard, CreatePost, UpdatePost, Login)
          allaqachon loyihangizda bo'lsa, ularni shu yerga, masalan:

          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/posts/create" element={<CreatePost />} />
            <Route path="/admin/posts/:id/edit" element={<UpdatePost />} />
          </Route>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
          </Route>

          tarzida qo'shing — bu fayl faqat Home/Posts qismini ko'rsatadi.
        */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
