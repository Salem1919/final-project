import React, { useState, useEffect } from "react";
import axios from "axios";

function Profile({ user }) {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setMessage("No token found. Please log in.");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5001/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
        setFullName(res.data.full_name);
        setEmail(res.data.email);
      } catch (err) {
        console.error("Profile fetch error:", err);
        setMessage("Could not load profile.");
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.put(
        "http://localhost:5001/api/profile",
        { full_name: fullName, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile({ ...profile, full_name: fullName, email });
      setMessage(res.data.msg);
      setEditing(false);
    } catch (err) {
      console.error("Profile update error:", err);
      setMessage("Failed to update profile.");
    }
  };

  if (!profile) return <p>{message || "Loading profile..."}</p>;

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Welcome, {profile.full_name}!</h2>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Joined:</strong> {new Date(profile.created_at).toLocaleDateString()}</p>

      {editing ? (
        <div style={{ marginTop: "20px" }}>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </div>
      ) : (
        <button onClick={() => setEditing(true)} style={{ marginTop: "20px" }}>
          Edit Profile
        </button>
      )}

      {message && <p style={{ color: "green", marginTop: "10px" }}>{message}</p>}
    </div>
  );
}

export default Profile;
