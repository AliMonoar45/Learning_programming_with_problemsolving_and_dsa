import { useState } from "react";

const Profile = () => {
  const [user, setUser] = useState({
    name: "Ali",
    age: 29,
    location: "Dhaka,Bangladesh",
  });
  const handleAge = () => {
    // const newUser = { ...user, age: user.age + 1 };
    // setUser(newUser);

    setUser({ ...user, age: user.age + 1 });
  };
  return (
    <div className="profile">
      <h1>profile</h1>
      <h2>{user.name}</h2>
      <h2>{user.age}</h2>
      <h2>{user.location}</h2>
      <button onClick={() => handleAge()}>Increment Age</button>
    </div>
  );
};

export default Profile;
