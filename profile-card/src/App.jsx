import { useState, useEffect } from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  const [profiles, setProfiles] = useState([
    { id: 1, name: "Ali Khan", bio: "Frontend Developer", avatar: "https://i.pravatar.cc/150?img=1", details: "Loves React, JS, and Coffee ☕", isFollowed: false },
    { id: 2, name: "Sara Ahmed", bio: "UI/UX Designer", avatar: "https://i.pravatar.cc/150?img=2", details: "Expert in Figma & Adobe XD", isFollowed: true },
    { id: 3, name: "Usman Tariq", bio: "Backend Engineer", avatar: "https://i.pravatar.cc/150?img=3", details: "Node.js and Express specialist", isFollowed: false },
    { id: 4, name: "Hassan Raza", bio: "Full Stack Developer", avatar: "https://i.pravatar.cc/150?img=4", details: "Loves MERN stack projects", isFollowed: false },
    { id: 5, name: "Fatima Noor", bio: "Mobile App Developer", avatar: "https://i.pravatar.cc/150?img=5", details: "Builds apps with Flutter & React Native", isFollowed: true },
    { id: 6, name: "Bilal Ahmed", bio: "DevOps Engineer", avatar: "https://i.pravatar.cc/150?img=6", details: "Kubernetes and CI/CD enthusiast", isFollowed: false },
    { id: 7, name: "Ayesha Malik", bio: "Product Designer", avatar: "https://i.pravatar.cc/150?img=7", details: "Focus on intuitive user experiences", isFollowed: false },
    { id: 8, name: "Omar Farooq", bio: "AI Engineer", avatar: "https://i.pravatar.cc/150?img=8", details: "Works on ML and NLP models", isFollowed: true },
    { id: 9, name: "Zainab Khan", bio: "Data Analyst", avatar: "https://i.pravatar.cc/150?img=9", details: "Excel, SQL, and Python data wizard", isFollowed: false },
    { id: 10, name: "Raza Ali", bio: "Cybersecurity Specialist", avatar: "https://i.pravatar.cc/150?img=10", details: "Pen-testing and network security", isFollowed: false },
    { id: 11, name: "Maryam Siddiqui", bio: "Frontend Developer", avatar: "https://i.pravatar.cc/150?img=11", details: "React & Tailwind CSS expert", isFollowed: true },
    { id: 12, name: "Hamza Iqbal", bio: "Backend Developer", avatar: "https://i.pravatar.cc/150?img=12", details: "Python Django and API development", isFollowed: false },
    { id: 13, name: "Sadia Qureshi", bio: "Graphic Designer", avatar: "https://i.pravatar.cc/150?img=13", details: "Photoshop, Illustrator, Figma", isFollowed: false },
    { id: 14, name: "Ahmed Shah", bio: "Cloud Engineer", avatar: "https://i.pravatar.cc/150?img=14", details: "AWS, Azure, and GCP certified", isFollowed: true },
    { id: 15, name: "Noor Fatima", bio: "UI Designer", avatar: "https://i.pravatar.cc/150?img=15", details: "Creating pixel-perfect interfaces", isFollowed: false },
    { id: 16, name: "Fahad Riaz", bio: "Full Stack Developer", avatar: "https://i.pravatar.cc/150?img=16", details: "Enjoys building scalable apps", isFollowed: true },
    { id: 17, name: "Hina Ijaz", bio: "Machine Learning Engineer", avatar: "https://i.pravatar.cc/150?img=17", details: "Specializes in neural networks", isFollowed: false },
    { id: 18, name: "Asad Javed", bio: "Game Developer", avatar: "https://i.pravatar.cc/150?img=18", details: "Unity & Unreal Engine enthusiast", isFollowed: false },
    { id: 19, name: "Zoya Khan", bio: "Content Creator", avatar: "https://i.pravatar.cc/150?img=19", details: "Writes tech blogs & tutorials", isFollowed: true },
    { id: 20, name: "Imran Tariq", bio: "Blockchain Developer", avatar: "https://i.pravatar.cc/150?img=20", details: "Smart contracts and DApps", isFollowed: false }
  ]);

  const [selectedProfile, setSelectedProfile] = useState(null);

  // Log follow/unfollow changes
  useEffect(() => {
    console.log("Follow status updated:", profiles);
  }, [profiles]);

  const toggleFollow = (id) => {
    setProfiles(
      profiles.map(profile =>
        profile.id === id
          ? { ...profile, isFollowed: !profile.isFollowed }
          : profile
      )
    );
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Header + Theme Toggle */}
      <div className="header">
        <h1>🌟 Developer Profiles</h1>
        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards */}
      <div className="card-container">
        {profiles
          .filter(profile =>
            profile.name.toLowerCase().includes(search.toLowerCase())
          )
          .map(profile => (
            <ProfileCard
              key={profile.id}
              name={profile.name}
              bio={profile.bio}
              avatar={profile.avatar}
              isFollowed={profile.isFollowed}
              onToggle={() => toggleFollow(profile.id)}
              onClick={() => setSelectedProfile(profile)}
            />
          ))}
      </div>

      {/* Modal for selected profile */}
      {selectedProfile && (
        <div className="modal" onClick={() => setSelectedProfile(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedProfile.avatar} alt={selectedProfile.name} />
            <h2>{selectedProfile.name}</h2>
            <p className="bio">{selectedProfile.bio}</p>
            <p className="details">{selectedProfile.details}</p>
            <p><strong>Experience:</strong> 5 years in tech</p>
            <p><strong>Email:</strong> {selectedProfile.name.split(" ").join(".").toLowerCase()}@example.com</p>
            <p><strong>Location:</strong> Karachi, Pakistan</p>

            <button
              className={selectedProfile.isFollowed ? "unfollow" : "follow"}
              onClick={() => toggleFollow(selectedProfile.id)}
            >
              {selectedProfile.isFollowed ? "Unfollow" : "Follow"}
            </button>

            <button className="close-btn" onClick={() => setSelectedProfile(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;