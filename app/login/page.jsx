"use client";

import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Email/password login
  const handleEmailLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      console.error("Email login error:", error.message);
    } else {
      router.push("/dashboard"); // redirect to dashboard
    }
  };

  // Google OAuth
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + "/dashboard" },
    });
    if (error) console.error("Google login error:", error.message);
  };

  // Apple OAuth
  const handleAppleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "apple",
      options: { redirectTo: window.location.origin + "/dashboard" },
    });
    if (error) console.error("Apple login error:", error.message);
  };

  return (
    <div className="body">
      <form className="form" onSubmit={(e) => e.preventDefault()}>
        {/* Email Input */}
        <div className="flex-column">
          <label>Email</label>
        </div>
        <div className="inputForm">
          {/* Black Email Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 512 512" fill="black">
            <path d="M502.3 190.8L327.4 338.7c-18.7 16.7-46.1 16.7-64.8 0L9.7 190.8C3.9 186.1 0 178.8 0 170.9V448c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64V170.9c0-7.9-3.9-15.2-9.7-20.1zM256 320l192-160H64l192 160z" />
          </svg>
          <input
            placeholder="Enter your Email"
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password Input */}
        <div className="flex-column">
          <label>Password</label>
        </div>
        <div className="inputForm" style={{ position: "relative" }}>
          {/* Black Lock Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 448 512" fill="black">
            <path d="M400 192h-24V128C376 57.31 318.7 0 248 0S120 57.31 120 128v64H96c-17.7 0-32 14.3-32 32v256c0 17.7 14.3 32 32 32h304c17.7 0 32-14.3 32-32V224c0-17.7-14.3-32-32-32zM184 128c0-35.3 28.7-64 64-64s64 28.7 64 64v64H184v-64z" />
          </svg>
          <input
            placeholder="Enter your Password"
            className="input"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {/* Eye Toggle */}
          <span
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              // Closed eye SVG
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="gray" viewBox="0 0 640 512">
                <path d="M320 400c-88.22 0-160-71.78-160-160 0-29.73 8.33-57.47 22.67-81.01L32.47 38.63C25.03 31.14 25.37 19.7 33.06 12.91l16-14.51c7.7-6.79 19.1-6.46 26.55.03L588.6 475.1c7.44 6.49 7.08 17.93-0.62 24.72l-16 14.51c-7.7 6.79-19.1 6.46-26.55-.03L374.3 342.1C349.7 356.7 321.9 364 320 364zm0-308c-88.22 0-160 71.78-160 160 0 29.73 8.33 57.47 22.67 81.01l-22.87 18.39c-7.44 6.49-7.08 17.93 0.62 24.72l16 14.51c7.7 6.79 19.1 6.46 26.55-.03l243.9-196.3C377.7 199.5 368 165.7 368 128c0-70.7-57.31-128-128-128z"/>
              </svg>
            ) : (
              // Open eye SVG
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="gray" viewBox="0 0 576 512">
                <path d="M572.52 241.4c-1.66-1.9-41.6-49.4-112.7-99.7C392.6 89.7 360.3 80 320 80s-72.6 9.7-139.8 61.7C44.1 191.9 4.1 239.5 2.45 241.4c-4.43 5.07-4.43 12.7 0 17.8 1.66 1.9 41.6 49.4 112.7 99.7C247.4 422.3 279.7 432 320 432s72.6-9.7 139.8-61.7c71.1-50.3 111.1-98 112.7-99.7 4.43-5.1 4.43-12.7 0-17.8zM320 400c-88.4 0-160-71.6-160-160s71.6-160 160-160 160 71.6 160 160-71.6 160-160 160zm0-272a112 112 0 1 0 112 112A112.14 112.14 0 0 0 320 128z"/>
              </svg>
            )}
          </span>
        </div>

        {/* Remember & Forgot */}
        <div className="flex-row">
          <div>
            <input type="radio" />
            <label>Remember me</label>
          </div>
          <span className="span">Forgot password?</span>
        </div>

        {/* Sign In Button */}
        <button type="button" className="button-submit" onClick={handleEmailLogin}>
          Sign In
        </button>

        {/* Sign Up Redirect */}
        <div
          className="flex-row"
          style={{ justifyContent: "center", marginTop: "10px", gap: "6px" }}
        >
          <p className="p" style={{ color: "black", margin: 0 }}>
            Don’t have an account?
          </p>
          <span
            className="span"
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/signup")}
          >
            Sign Up
          </span>
        </div>

        <p className="p line">Or With</p>

        {/* OAuth Buttons */}
        <div className="flex-row">
          <button type="button" className="btn google" onClick={handleGoogleLogin}>
            {/* Google SVG */}
            <svg xmlSpace="preserve" style={{ enableBackground: "new 0 0 512 512" }} viewBox="0 0 512 512" width="20" height="20">
              <path d="M113.47,309.408L95.648,375.94l-65.139,1.378C11.042,341.211,0,299.9,0,256 c0-42.451,10.324-82.483,28.624-117.732h0.014l57.992,10.632l25.404,57.644c-5.317,15.501-8.215,32.141-8.215,49.456 C103.821,274.792,107.225,292.797,113.47,309.408z" style={{ fill: "#FBBB00" }} />
              <path d="M507.527,208.176C510.467,223.662,512,239.655,512,256c0,18.328-1.927,36.206-5.598,53.451 c-12.462,58.683-45.025,109.925-90.134,146.187l-0.014-0.014l-73.044-3.727l-10.338-64.535 c29.932-17.554,53.324-45.025,65.646-77.911h-136.89V208.176h138.887L507.527,208.176L507.527,208.176z" style={{ fill: "#518EF8" }} />
              <path d="M416.253,455.624l0.014,0.014C372.396,490.901,316.666,512,256,512 c-97.491,0-182.252-54.491-225.491-134.681l82.961-67.91c21.619,57.698,77.278,98.771,142.53,98.771 c28.047,0,54.323-7.582,76.87-20.818L416.253,455.624z" style={{ fill: "#28B446" }} />
              <path d="M419.404,58.936l-82.933,67.896c-23.335-14.586-50.919-23.012-80.471-23.012 c-66.729,0-123.429,42.957-143.965,102.724l-83.397-68.276h-0.014C71.23,56.123,157.06,0,256,0 C318.115,0,375.068,22.126,419.404,58.936z" style={{ fill: "#F14336" }} />
            </svg>
            Google
          </button>

          <button type="button" className="btn apple" onClick={handleAppleLogin}>
            {/* Apple SVG */}
            <svg xmlSpace="preserve" style={{ enableBackground: "new 0 0 22.773 22.773" }} viewBox="0 0 22.773 22.773" width="20" height="20">
              <g>
                <g>
                  <path d="M15.769,0c0.053,0,0.106,0,0.162,0c0.13,1.606-0.483,2.806-1.228,3.675c-0.731,0.863-1.732,1.7-3.351,1.573 c-0.108-1.583,0.506-2.694,1.25-3.561C13.292,0.879,14.557,0.16,15.769,0z" />
                  <path d="M20.67,16.716c0,0.016,0,0.03,0,0.045c-0.455,1.378-1.104,2.559-1.896,3.655c-0.723,0.995-1.609,2.334-3.191,2.334 c-1.367,0-2.275-0.879-3.676-0.903c-1.482-0.024-2.297,0.735-3.652,0.926c-0.155,0-0.31,0-0.462,0 c-0.995-0.144-1.798-0.932-2.383-1.642c-1.725-2.098-3.058-4.808-3.306-8.276c0-0.34,0-0.679,0-1.019 c0.105-2.482,1.311-4.5,2.914-5.478c0.846-0.52,2.009-0.963,3.304-0.765c0.555,0.086,1.122,0.276,1.619,0.464 c0.471,0.181,1.06,0.502,1.618,0.485c0.378-0.011,0.754-0.208,1.135-0.347c1.116-0.403,2.21-0.865,3.652-0.648 c1.733,0.262,2.963,1.032,3.723,2.22c-1.466,0.933-2.625,2.339-2.427,4.74C17.818,14.688,19.086,15.964,20.67,16.716z" />
                </g>
              </g>
            </svg>
            Apple
          </button>
        </div>
      </form>
    </div>
  );
}
