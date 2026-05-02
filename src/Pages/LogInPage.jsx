import { AuthSwitch, Button, InputField } from "../Components/Form";
import { useState } from "react";

function Login({ switchPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", { email, password });
  };

  return (
    <div>
      <h2 className="title">Login</h2>
      <form onSubmit={handleSubmit} className="form">
        <InputField
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button text="Login" variant="primary" />
      </form>
      <AuthSwitch
        text="Don't have an account?"
        actionText="Register"
        onClick={switchPage}
      />
    </div>
  );
}

export default Login;
