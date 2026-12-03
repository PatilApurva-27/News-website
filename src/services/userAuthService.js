
const USERS_KEY = "digitaly_users";
const CURRENT_USER_KEY = "digitaly_current_user";

// Read registered accounts from localStorage
const getStoredUsers = () => {
  try {
    const storedUsers = localStorage.getItem(USERS_KEY);
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    return Array.isArray(users) ? users : [];
  } catch (error) {
    console.error("Error reading registered accounts:", error);
    return [];
  }
};

// Login user using localStorage
// Expected input: loginUser({ email, password, rememberMe })
export const loginUser = async ({
  email,
  password,
  rememberMe = false,
} = {}) => {
  const normalizedEmail = email?.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    throw new Error("Please enter your email address and password.");
  }

  const users = getStoredUsers();

  const matchedUser = users.find(
    (user) =>
      user.email?.trim().toLowerCase() === normalizedEmail &&
      user.password === password
  );

  if (!matchedUser) {
    throw new Error("Incorrect email address or password.");
  }

  // Do not include the password in the login session
  const { password: savedPassword, ...safeUser } = matchedUser;

  const sessionData = JSON.stringify(safeUser);

  // Clear any previous session
  localStorage.removeItem(CURRENT_USER_KEY);
  sessionStorage.removeItem(CURRENT_USER_KEY);

  // Remember Me determines where the session is stored
  if (rememberMe) {
    localStorage.setItem(CURRENT_USER_KEY, sessionData);
  } else {
    sessionStorage.setItem(CURRENT_USER_KEY, sessionData);
  }

  return {
    success: true,
    user: safeUser,
  };
};

// Get currently logged-in user
export const getLoggedInUser = () => {
  try {
    const sessionUser = sessionStorage.getItem(CURRENT_USER_KEY);
    const storedUser = localStorage.getItem(CURRENT_USER_KEY);

    const userData = sessionUser || storedUser;

    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Error reading logged-in user:", error);
    return null;
  }
};

// Backward-compatible function name
export const getCurrentUser = () => {
  return getLoggedInUser();
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
  sessionStorage.removeItem(CURRENT_USER_KEY);
};

// Check whether a user is logged in
export const isUserLoggedIn = () => {
  return Boolean(getLoggedInUser());
};

// Get all registered users without passwords
export const getAllRegisteredUsers = () => {
  return getStoredUsers().map(({ password, ...user }) => user);
};
