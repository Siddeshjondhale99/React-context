import React, { useContext } from "react";
import usercontext from "../context/Usercontext";

function Profile() {
  const { user } = useContext(usercontext);

  if (!user) return <div> Plz Login</div>;

  return <div> Welcome {user.username}</div>;
}

export default Profile;
