import React, { useState } from "react";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import Calculator from "./components/Calculator";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Mi Aplicativo en React</h1>
      {!isLoggedIn ? (
        <>
          <RegisterForm />
          <LoginForm onLogin={() => setIsLoggedIn(true)} />
        </>
      ) : (
        <Calculator />
      )}
    </div>
  );
}

export default App;
