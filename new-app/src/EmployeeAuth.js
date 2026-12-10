export const getStoredUser = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  const storedUser = localStorage.getItem('loggedInUser');
  return storedUser ? JSON.parse(storedUser) : null;
};

export const saveStoredUser = (user) => {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.setItem('loggedInUser', JSON.stringify(user));
};

export const canViewEmployeeList = (user) => user?.role === 'Admin';

export const canEditEmployeeDetails = (user, isExistingEmployee = false) => {
  if (!user) {
    return false;
  }

  if (user.role === 'Admin') {
    return false;
  }

  return isExistingEmployee ? true : true;
};
