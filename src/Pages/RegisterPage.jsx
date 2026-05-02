import { AuthSwitch, Button, InputField } from "../Components/Form";
import { useState } from "react";

function Register({ switchPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register:", { name, email, password });
  };

  return (
    <div>
      <h2 className="title">Register</h2>
      <form onSubmit={handleSubmit} className="form">
        <InputField
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
        <Button text="Register" variant="secondary" />
      </form>
      <AuthSwitch
        text="Already have an account?"
        actionText="Login"
        onClick={switchPage}
      />
    </div>
  );
}
export default Register;
