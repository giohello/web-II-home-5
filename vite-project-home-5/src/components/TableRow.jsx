import { useState } from "react";
import facebook from "../assets/facebook-svgrepo-com.svg";
import twitter from "../assets/twitter-154-svgrepo-com.svg";
import github from "../assets/github-142-svgrepo-com.svg";
import google from "../assets/google-svgrepo-com.svg";

function TableRow({ user, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const socialIcons = {
    facebook,
    github,
    twitter,
    google,
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    onUpdate(editedUser);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditedUser({ ...editedUser, [field]: value });
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="table-row edit-mode">
        <input
          type="text"
          value={editedUser.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Name"
        />
        <select
          value={editedUser.role}
          onChange={(e) => handleChange("role", e.target.value)}
        >
          <option>Administrator</option>
          <option>Moderator</option>
          <option>Viewer</option>
        </select>
        <select
          value={editedUser.status}
          onChange={(e) => handleChange("status", e.target.value)}
        >
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <input
          type="number"
          step="0.1"
          max="5"
          value={editedUser.rating}
          onChange={(e) => handleChange("rating", parseFloat(e.target.value))}
          placeholder="Rating"
        />
        <input
          type="text"
          value={editedUser.lastLogin}
          onChange={(e) => handleChange("lastLogin", e.target.value)}
          placeholder="Last Login"
        />
        <div className="edit-buttons">
          <button onClick={handleSave} className="save-btn">
            Save
          </button>
          <button onClick={handleCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="table-row">
      <img src={user.avatar} alt={user.name} />
      <p>{user.name}</p>
      <p>{user.role}</p>
      <div>
        {user.status === "Active" ? (
          <div className="circle-green"></div>
        ) : (
          <div className="circle-red"></div>
        )}
        <p>{user.status}</p>
      </div>
      <div className="socials">
        {user.social.map(
          (social) =>
            socialIcons[social] && (
              <img
                className="svg"
                key={social}
                src={socialIcons[social]}
                alt={social}
              />
            )
        )}
      </div>
      <div>
        {user.rating >= 4.5 ? (
          <div className="circle-green"></div>
        ) : (
          <div className="circle-red"></div>
        )}
        <p>{user.rating}</p>
      </div>
      <p>{user.lastLogin}</p>
      <button onClick={handleEdit}>Edit</button>
    </div>
  );
}

export default TableRow;
