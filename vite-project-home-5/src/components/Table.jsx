import { useState } from "react";
import { users as initialUsers } from "../data";
import TableRow from "./TableRow";

function Table() {
  const [users, setUsers] = useState(initialUsers);

  const handleUpdateUser = (updatedUser) => {
    setUsers(
      users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  return (
    <div className="table">
      {users.map((user) => {
        return (
          <TableRow key={user.id} user={user} onUpdate={handleUpdateUser} />
        );
      })}
    </div>
  );
}

export default Table;
