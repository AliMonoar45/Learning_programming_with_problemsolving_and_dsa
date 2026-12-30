import { useEffect, useState } from "react";
import SelectedUsers from "./SelectedUsers";
import UserCard from "./UserCard";
const Users = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        (setUsers(data), setIsLoading(false));
      });
  }, []);

  const [selectedUsers, setSelectedUsers] = useState([]);
  if (isLoading) {
    return <div className="users">Loading.....</div>;
  }

  return (
    <div className="users">
      <SelectedUsers selectedUsers={selectedUsers}/>
      <h2 className="user-title">Users</h2>
      <div className="users-grid">
        {users.map((user, ind) => (
          <UserCard
            user={user}
            key={ind}
            selectedUsers={selectedUsers}
            setSelectedUsers={setSelectedUsers}
          />
        ))}
      </div>
    </div>
  );
};

export default Users;
