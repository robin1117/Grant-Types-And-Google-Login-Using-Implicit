import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import {
  GoogleLogin,
  hasGrantedAllScopesGoogle,
  useGoogleLogin,
} from "@react-oauth/google";
import { useGoogleOneTapLogin } from "@react-oauth/google";

function App() {
  useGoogleOneTapLogin({
    onSuccess: (credentialResponse) => {
      console.log(credentialResponse);
    },
    onError: () => {
      console.log("Login Failed");
    },
  });

  // Use this to get authorization-code this follows | auth-flow
  const handleGoogleSignIn = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log(tokenResponse.access_token);

      // ✅ tokenResponse object do, sirf access_token nahi
      const hasAccess = hasGrantedAllScopesGoogle(
        tokenResponse, // 👈 Poora object
        "email",
        "profile",
        "openid",
      );

      console.log("Has Access:", hasAccess);
    },
    flow: "implicit",
    scope: "openid profile email",
  });

  return (
    <>
      {/* // Use this to get id_Token this follows | GSI mechanism we can call it as implict login  */}
      <GoogleLogin
        shape="pill"
        theme="filled_blue"
        onSuccess={(credentialResponse) => {
          console.log(credentialResponse);
        }}
        onError={() => {
          console.log("Login Failed");
        }}
        // useOneTap
      />
      <button onClick={handleGoogleSignIn}>Auth-code flow for signIn</button>
    </>
  );
}

export default App;
