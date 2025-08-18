import Title from "../../components/title/Title";
import Header from "../../components/header/Header";
import Input from "../../components/input/Input";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/ContextProvider";

import "./SignIn.css";

export default function SignIn() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userName || !email) {
      setError("Both fields are required!");
      return;
    }
    setError("");
    const newUser = login({ userName, email });
    navigate(`/user/${newUser.id}`);
  };

  return (
    <>
      <Header></Header>
      <Title
        mainText="Welcome Back"
        smallText="Sign in to access your personal dashboard"
      ></Title>
      <form className="inputs" onSubmit={handleSubmit}>
        <Input
          inputType="text"
          labelIcon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-user w-4 h-4"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          }
          label="Username"
          placeHolder="Enter your username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        ></Input>
        <Input
          inputType="email"
          labelIcon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-mail w-4 h-4"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
          }
          label="Email"
          placeHolder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></Input>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="signIn-btn">
          Sign In
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-arrow-right w-4 h-4 ml-2"
          >
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </button>
      </form>
    </>
  );
}
