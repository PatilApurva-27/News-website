import {
  storageService,
  seedDemoData,
} from "./storageService";

const RESET_OTP_KEY = "digitaly_admin_reset_otp";

const getAdmins = () => {
  const admins = storageService.getAdmins();
  return Array.isArray(admins) ? admins : [];
};

const saveAdmins = (admins) => storageService.saveAdmins(admins);

const notifyAuthChange = () => {
  window.dispatchEvent(new Event("digitaly-auth-change"));
};

export const adminLogin = (email, password) => {
  seedDemoData();

  const normalizedEmail = String(email || "").trim().toLowerCase();
  const admin = getAdmins().find(
    (item) =>
      String(item.email || "").toLowerCase() === normalizedEmail &&
      item.password === password
  );

  if (!admin) throw new Error("Invalid admin email or password.");
  if (admin.active === false) {
    throw new Error("This admin account is inactive. Contact the Super Admin.");
  }

  const session = {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    active: admin.active !== false,
  };

  storageService.saveAdminSession(session);
  notifyAuthChange();
  return session;
};

export const getAdminDetails = () => {
  const admin = storageService.getAdminSession();
  return admin && typeof admin === "object" ? admin : null;
};

export const isAdminLoggedIn = () => {
  const admin = getAdminDetails();
  return Boolean(admin && admin.active !== false);
};

export const adminLogout = () => {
  storageService.clearAdminSession();
  notifyAuthChange();
};

export const getAllAdminAccounts = () => getAdmins();

export const createAdminAccount = (data, actor) => {
  if (actor?.role !== "super_admin") {
    throw new Error("Only the Super Admin can create admin accounts.");
  }

  const name = String(data?.name || "").trim();
  const email = String(data?.email || "").trim().toLowerCase();
  const password = String(data?.password || "");
  const role = String(data?.role || "");

  const validRoles = [
    "super_admin", "chief_editor", "language_editor",
    "reporter", "category_manager", "reviewer",
  ];

  if (!name || !email || !password || !validRoles.includes(role)) {
    throw new Error("Enter a name, valid email, password and role.");
  }

  const admins = getAdmins();
  if (admins.some((item) => item.email?.toLowerCase() === email)) {
    throw new Error("An admin account with this email already exists.");
  }

  const created = {
    id: `admin-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    email,
    password,
    role,
    active: true,
    createdAt: new Date().toISOString(),
  };

  saveAdmins([...admins, created]);
  return { ...created, password: undefined };
};

export const updateAdminAccount = (updatedAdmin, actor) => {
  if (actor?.role !== "super_admin") {
    throw new Error("Only the Super Admin can update admin accounts.");
  }

  const admins = getAdmins();
  const index = admins.findIndex(
    (item) => String(item.id) === String(updatedAdmin.id)
  );
  if (index < 0) throw new Error("Admin account not found.");

  const current = admins[index];
  if (String(current.id) === String(actor.id) && updatedAdmin.role &&
      updatedAdmin.role !== current.role) {
    throw new Error("You cannot change your own Super Admin role.");
  }

  admins[index] = {
    ...current,
    ...updatedAdmin,
    id: current.id,
    updatedAt: new Date().toISOString(),
  };
  saveAdmins(admins);
  return { ...admins[index], password: undefined };
};

export const setAdminActive = (adminId, active, actor) =>
  updateAdminAccount({ id: adminId, active: Boolean(active) }, actor);

export const requestAdminPasswordReset = (email) => {
  seedDemoData();
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail) throw new Error("Please enter your registered admin email.");

  const admin = getAdmins().find(
    (item) => item.email?.toLowerCase() === normalizedEmail
  );
  if (!admin) throw new Error("No admin account found with this email address.");

  const demoOtp = String(Math.floor(100000 + Math.random() * 900000));
  localStorage.setItem(RESET_OTP_KEY, JSON.stringify({
    email: normalizedEmail,
    otp: demoOtp,
    expiresAt: Date.now() + 5 * 60 * 1000,
  }));
  return { email: normalizedEmail, demoOtp };
};

export const verifyAdminPasswordResetOtp = (email, otp) => {
  let resetData = null;
  try { resetData = JSON.parse(localStorage.getItem(RESET_OTP_KEY)); } catch {}
  if (!resetData) throw new Error("Please generate a new OTP.");
  if (resetData.email !== String(email || "").trim().toLowerCase()) {
    throw new Error("Email address does not match.");
  }
  if (Date.now() > resetData.expiresAt) {
    localStorage.removeItem(RESET_OTP_KEY);
    throw new Error("OTP expired. Please generate a new OTP.");
  }
  if (String(otp).trim() !== resetData.otp) throw new Error("Invalid OTP.");
  return true;
};

export const resetAdminPassword = (email, newPassword) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (String(newPassword || "").length < 8) {
    throw new Error("Password must contain at least 8 characters.");
  }
  const admins = getAdmins();
  const index = admins.findIndex(
    (item) => item.email?.toLowerCase() === normalizedEmail
  );
  if (index < 0) throw new Error("Admin account not found.");
  admins[index] = { ...admins[index], password: newPassword };
  saveAdmins(admins);
  localStorage.removeItem(RESET_OTP_KEY);
  return true;
};
