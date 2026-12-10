import { useEffect, useState } from "react";

function Users() {

  const [users, setUsers] = useState([]);

  const [error, setError] = useState("");

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")

      .then((res) => {

        if (!res.ok) {

          throw new Error("Failed to fetch users");

        }

        return res.json();

      })

      .then((data) => setUsers(data))

      .catch((err) => setError(err.message));

  }, []);


  if (error) return <p>{error}</p>;


  return (

    <>

      {users.map((user) => (

        <p key={user.id}>{user.name}</p>

      ))}

    </>

  );

}


export default Users;
 