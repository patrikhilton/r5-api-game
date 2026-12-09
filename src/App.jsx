import { useState } from "react";
import NameGame from "./components/NameGame";
import Register from "./components/Register";
import Login from "./components/Login";

function App() {
  const [page, setPage] = useState("register");

  return (
    <>
      {page === "register" && <Register onRegistered={() => setPage("login")} />}
      {page === "login" && <Login onLogin={() => setPage("game")} />}
      {page === "game" && <NameGame />}
    </>
  );
}

export default App;