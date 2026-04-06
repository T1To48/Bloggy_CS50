import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router";
import SharedLayouts from "./sharedLayouts/SharedLayouts.component";
import { Home, Register, Login, Post, UserPosts } from "./pages";
import { useCheckDeviceType } from "./customHooks";
import { RedirectUndefinedRoute } from "./sharedComponents";

const App = () => {
  useCheckDeviceType()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SharedLayouts />}>
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route index element={<Home />} />
          <Route path="user-posts" element={<UserPosts/>}/>
          <Route path="post/:postId" element={<Post />} />
          <Route path="*" element={<RedirectUndefinedRoute/>} />
          </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
