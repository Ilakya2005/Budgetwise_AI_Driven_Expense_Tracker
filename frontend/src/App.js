import React, { useState } from "react";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState("");

  return (
    <>
      {page === "landing" && (
        <Landing goToLogin={() => setPage("login")} />
      )}

      {page === "login" && (
        <Login
          onLogin={(email) => {
            setUser(email.split("@")[0]);
            setPage("dashboard");
          }}
          togglePage={() => setPage("signup")}
          goToForgot={() => setPage("forgot")}
        />
      )}

      {page === "signup" && (
        <Signup togglePage={() => setPage("login")} />
      )}

      {page === "forgot" && (
        <ForgotPassword goToLogin={() => setPage("login")} />
      )}

      {page === "dashboard" && (
        <Dashboard user={user} logout={() => setPage("login")} />
      )}
    </>
  );
}

export default App;
