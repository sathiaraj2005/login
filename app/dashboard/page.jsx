"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  // --- Login / Auth check ---
  useEffect(() => {
    if (user) {
      fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          confirmationURL: "https://yourapp.com/confirm",  
        }),
      })
        .then((res) => res.json())
        .then((data) => console.log("Confirmation email sent!", data))
        .catch((err) => console.error(err));
    }
  }, [user]);


  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUser(data.session.user);
      } else {
        router.push("/login");
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) router.push("/login");
    });

    return () => listener.subscription.unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      {/* Sidebar Toggle Icon */}
      <div
        className={`menu-icon ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "active" : ""}`}>
        <div className="profile-section">
          <div className="avatar">{user.email.charAt(0).toUpperCase()}</div>
          <p className="user-email">{user.email}</p>
        </div>

        <nav className="menu">
          <button className="menu-btn">Profile</button>
          <button className="menu-btn">Registration</button>
          <button className="menu-btn logout" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Welcome, {user.email}!</h1>
        <p>You are now logged in to your dashboard.</p>
      </div>
    </div>
  );
}
