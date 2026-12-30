const UserCard = ({ user, selectedUsers, setSelectedUsers }) => {
  const handleUserClick = () => {
    setSelectedUsers([...selectedUsers, user]);
  };

  // console.log(selectedUsers, "selectedUsers");

  return (
    <div className="user-card" key={user.id} onClick={handleUserClick}>
      <h3>{user.name}</h3>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>City:</strong> {user.address.city}
      </p>
      <p>
        <strong>Company:</strong> {user.company.name}
      </p>
      <p>
        <strong>Website:</strong>{" "}
        <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
          {user.website}
        </a>
      </p>
    </div>
  );
};

export default UserCard;
