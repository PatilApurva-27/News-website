
const USERS_KEY = "digitaly_users";

export const registerUser = async ({ name, email, password }) => {
  const normalizedEmail = email?.trim().toLowerCase();
  const trimmedName = name?.trim();

  if (!trimmedName || !normalizedEmail || !password) {
    throw new Error("Please fill in all required fields.");
  }

  let users = [];

  try {
    users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    if (!Array.isArray(users)) {
      users = [];
    }
  } catch {
    users = [];
  }

  const existingUser = users.find(
    (user) => user.email?.trim().toLowerCase() === normalizedEmail
  );

  if (existingUser) {
    throw new Error("An account with this email already exists.");
  }

  const newUser = {
    id: `user_${Date.now()}`,
    name: trimmedName,
    email: normalizedEmail,
    password,
    role: "user",
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const { password: savedPassword, ...safeUser } = newUser;

  return {
    success: true,
    user: safeUser,
  };
};
