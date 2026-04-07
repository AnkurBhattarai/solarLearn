import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function ProfileMenu() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });
  const [photo, setPhoto] = useState("/default-user.png");

  // 🔁 Load user data
  useEffect(() => {
    const logged = localStorage.getItem("loggedIn") === "true";
    setIsLoggedIn(logged);

    if (logged) {
      const name = localStorage.getItem("userName") || "User";
      const email = localStorage.getItem("userEmail") || "-";
      const dob = localStorage.getItem("userDOB");
      const gender = localStorage.getItem("userGender") || "-";

      let age = "-";
      if (dob) {
        const birth = new Date(dob);
        const today = new Date();
        age = today.getFullYear() - birth.getFullYear();

        // more accurate age
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
          age--;
        }
      }

      setUser({ name, email, age, gender });

      const savedPhoto = localStorage.getItem("profilePhoto");
      if (savedPhoto) setPhoto(savedPhoto);
    }
  }, [location]);

  // 📸 Upload photo
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setPhoto(e.target.result);
      localStorage.setItem("profilePhoto", e.target.result);
    };
    reader.readAsDataURL(file);
  };

  // ❌ Delete photo
  const deletePhoto = () => {
    localStorage.removeItem("profilePhoto");
    setPhoto("/default-user.png");
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("profilePhoto");

    alert("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="profile-menu">
      <img
        src={photo}
        alt="profile"
        className="profile-icon"
        onClick={() => setDropdown(!dropdown)}
      />

      {dropdown && (
        <div className="profile-dropdown">
          
          {/* NOT LOGGED IN */}
          {!isLoggedIn && (
            <button onClick={() => navigate("/login")}>
              Login
            </button>
          )}

          {/* LOGGED IN */}
          {isLoggedIn && (
            <>
              <div className="profile-info">
                <p><b>Name:</b> {user.name}</p>
                <p><b>Email:</b> {user.email}</p>
                <p><b>Age:</b> {user.age}</p>
                <p><b>Gender:</b> {user.gender}</p>
              </div>

              <div className="profile-actions">
                <input type="file" onChange={handleUpload} />
                <button onClick={deletePhoto}>Delete Photo</button>
                <button onClick={logout}>Logout</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;