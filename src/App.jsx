import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import Home from "./pages/Home";
import SignIn from "./pages/Signin";
import SignUp from "./pages/Signup";
import Languages from "./pages/Languages";
import Subscribe from "./pages/Subscribe";
import Documentation from "./pages/Documentation";

const App = () => {
  return (
    <Routes>
      {/* Navbar parent */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="languages" element={<Languages />} />
        <Route path="subscribe" element={<Subscribe />} />
        <Route path="documentation" element={<Documentation />} />
      </Route>
    </Routes>
  );
};

export default App;
