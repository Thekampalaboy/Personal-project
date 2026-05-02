import React, { useState } from "react";
import "./App.css";
import Login from "./Pages/LogInPage";
import Register from "./Pages/RegisterPage";

export default function App() {
  const [page, setPage] = useState("login");

  return (
    <div className="app-container">
      <div className="card">
        {page === "login" ? (
          <Login switchPage={() => setPage("register")} />
        ) : (
          <Register switchPage={() => setPage("login")} />
        )}
      </div>
    </div>
  );
}
