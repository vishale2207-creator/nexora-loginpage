import { useState } from "react";
function Dashboard() {
    const [activePage, setActivePage] = useState("Dashboard");
  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <h2>NEXORA</h2>
        <p className="menu-title">MENU</p>
        
<a
  className={activePage === "Dashboard" ? "active" : ""}
  onClick={() => setActivePage("Dashboard")}
>
  Dashboard
</a>

<a
  className={activePage === "My Profile" ? "active" : ""}
  onClick={() => setActivePage("My Profile")}
>
  My Profile
</a>

<a
  className={activePage === "Settings" ? "active" : ""}
  onClick={() => setActivePage("Settings")}
>
  Settings
</a>

      </aside>

      <main className="main-content">

        <header className="topbar">
          <h3>Dashboard</h3>
          <button onClick={() => window.location.reload()}>
            Logout
          </button>
        </header>

        
{activePage === "Dashboard" && (
  <>
    <section className="hero">
      <p>WELCOME BACK</p>
      <h1>Hello, Vishal!</h1>
      <span>Here's what's happening with your account today.</span>
    </section>

    <section className="stats">
      <div className="stat-card">
        <p>ACCOUNT STATUS</p>
        <h2>Active</h2>
      </div>

      <div className="stat-card">
        <p>LOGIN STATUS</p>
        <h2>Verified</h2>
      </div>

      <div className="stat-card">
        <p>MEMBERSHIP</p>
        <h2>Standard</h2>
      </div>
    </section>

    <section className="activity-card">
      <h3>Recent Activity</h3>
      <p>Your login was successful.</p>
      <span>Welcome to NEXORA!</span>
    </section>
  </>
)}

{activePage === "My Profile" && (
  <section className="activity-card">
    <h2>My Profile</h2>
    <p>Name: Vishal</p>
    <p>Email: vishal@gmail.com</p>
    <p>Account Status: Active</p>
  </section>
)}

{activePage === "Settings" && (
  <section className="activity-card">
    <h2>Settings</h2>
    <p>Account Settings</p>
    <p>Profile settings coming soon.</p>
  </section>
)}


      </main>
    </div>
  );
}

export default Dashboard;
