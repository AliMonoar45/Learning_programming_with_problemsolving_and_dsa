import UserCard from "./UserCard";

const SelectedUsers = ({ selectedUsers }) => {
  return (
    <div className="selected-user-pparent">
      <h2 className="SelectedUsers-title">Selected User</h2>
      <div>
        {selectedUsers.map((su, ind) => {
          return <UserCard user={su} key={ind} />;
        })}
      </div>
    </div>
  );
};

export default SelectedUsers;
