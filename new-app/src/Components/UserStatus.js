function UserStatus({ isLoggedIn }) {
  return (
<h2>
      {
        isLoggedIn
          ? "Please Login"
          : "Welcome User"
      }
</h2>
  );
}
export default UserStatus;