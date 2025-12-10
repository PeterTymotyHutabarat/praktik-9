import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";

export default function UserProfile() {
  const { user } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`user-profile ${theme}`}>
      <h2>Profil Pengguna</h2>
      <div className="profile-info">
        <div className="avatar">👤</div>

        <div className="details">
          <p><strong>Nama:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      </div>
    </div>
  );
}
