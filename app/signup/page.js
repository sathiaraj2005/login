"use client";

import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Email signup
  const handleEmailSignup = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin + "/dashboard", 
      },
    });

    if (error) {
      console.error("Signup error:", error.message);
      alert(error.message);
    } else {
      alert("Check your email for confirmation link!");
      router.push("/login"); 
    }
  };

 const EyeIcon = ({ open }) => (
  open ? (
    // Closed eye (dark)
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#111" viewBox="0 0 640 512">
      <path d="M320 400c-88.22 0-160-71.78-160-160 0-29.73 8.33-57.47 22.67-81.01L32.47 38.63C25.03 31.14 25.37 19.7 33.06 12.91l16-14.51c7.7-6.79 19.1-6.46 26.55.03L588.6 475.1c7.44 6.49 7.08 17.93-0.62 24.72l-16 14.51c-7.7 6.79-19.1 6.46-26.55-.03L374.3 342.1C349.7 356.7 321.9 364 320 364zm0-308c-88.22 0-160 71.78-160 160 0 29.73 8.33 57.47 22.67 81.01l-22.87 18.39c-7.44 6.49-7.08 17.93 0.62 24.72l16 14.51c7.7 6.79 19.1 6.46 26.55-.03l243.9-196.3C377.7 199.5 368 165.7 368 128c0-70.7-57.31-128-128-128z"/>
    </svg>
  ) : (
    // Open eye (dark)
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#111" viewBox="0 0 576 512">
      <path d="M572.52 241.4c-1.66-1.9-41.6-49.4-112.7-99.7C392.6 89.7 360.3 80 320 80s-72.6 9.7-139.8 61.7C44.1 191.9 4.1 239.5 2.45 241.4c-4.43 5.07-4.43 12.7 0 17.8 1.66 1.9 41.6 49.4 112.7 99.7C247.4 422.3 279.7 432 320 432s72.6-9.7 139.8-61.7c71.1-50.3 111.1-98 112.7-99.7 4.43-5.1 4.43-12.7 0-17.8zM320 400c-88.4 0-160-71.6-160-160s71.6-160 160-160 160 71.6 160 160-71.6 160-160 160zm0-272a112 112 0 1 0 112 112A112.14 112.14 0 0 0 320 128z"/>
    </svg>
  )
);

  return (
    <div className="body">
      <form className="form" onSubmit={(e) => e.preventDefault()}>

        {/* Email Input */}
        <div className="flex-column">
          <label>Email</label>
        </div>
        <div className="inputForm">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="black" viewBox="0 0 512 512">
            <path d="M502.3 190.8L327.4 338.7c-18.7 16.7-46.1 16.7-64.8 0L9.7 190.8C3.9 186.1 0 178.8 0 170.9V448c0 35.3 28.7 
              64 64 64h384c35.3 0 64-28.7 64-64V170.9c0-7.9-3.9-15.2-9.7-20.1zM256 320l192-160H64l192 160z"/>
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
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="black" viewBox="0 0 448 512">
            <path d="M400 192h-24V128C376 57.31 318.7 0 248 0S120 57.31 120 128v64H96c-17.7 0-32 14.3-32 
              32v256c0 17.7 14.3 32 32 32h304c17.7 0 
              32-14.3 32-32V224c0-17.7-14.3-32-32-32zM184 
              128c0-35.3 28.7-64 64-64s64 28.7 
              64 64v64H184v-64z"/>
          </svg>
          <input
            placeholder="Enter your Password"
            className="input"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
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
            <EyeIcon open={showPassword} />
          </span>
        </div>

        {/* Confirm Password */}
        <div className="flex-column">
          <label>Confirm Password</label>
        </div>
        <div className="inputForm" style={{ position: "relative" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="black" viewBox="0 0 448 512">
            <path d="M400 192h-24V128C376 57.31 318.7 0 248 0S120 
              57.31 120 128v64H96c-17.7 0-32 
              14.3-32 32v256c0 17.7 14.3 
              32 32 32h304c17.7 0 32-14.3 
              32-32V224c0-17.7-14.3-32-32-32z"/>
          </svg>
          <input
            placeholder="Re-enter your Password"
            className="input"
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <span
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <EyeIcon open={showConfirmPassword} />
          </span>
        </div>

        {/* Sign Up Button */}
        <button type="button" className="button-submit" onClick={handleEmailSignup}>
          Sign Up
        </button>

        {/* Link to Login */}
        <p className="p">
          Already have an account? <span className="span" onClick={() => router.push("/login")}>Sign In</span>
        </p>
      </form>
    </div>
  );
}
