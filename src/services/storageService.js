
const KEYS = {
  NEWS: "digitaly_news",
  ADMINS: "digitaly_demo_admins",
  USERS: "digitaly_demo_users",
  ADMIN_SESSION: "digitaly_admin",
  USER_SESSION: "digitaly_user",
  SOCIAL_POSTS: "digitaly_social_posts",
  SOCIAL_SETTINGS: "digitaly_social_settings",
  CATEGORIES: "digitaly_categories",
};

const read = (key, fallback = []) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`Could not read ${key}`, error);
    return fallback;
  }
};

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("digitaly-storage", {
    detail: { key },
  }));
};

export const storageService = {
  KEYS,

  get(key, fallback = []) {
    return read(key, fallback);
  },

  set(key, value) {
    write(key, value);
  },

  remove(key) {
    localStorage.removeItem(key);
    window.dispatchEvent(new CustomEvent("digitaly-storage", {
      detail: { key },
    }));
  },

  getNews() {
    return read(KEYS.NEWS, []);
  },

  saveNews(news) {
    write(KEYS.NEWS, news);
  },

  getAdmins() {
    return read(KEYS.ADMINS, []);
  },

  saveAdmins(admins) {
    write(KEYS.ADMINS, admins);
  },

  getUsers() {
    return read(KEYS.USERS, []);
  },

  saveUsers(users) {
    write(KEYS.USERS, users);
  },

  getSocialPosts() {
    return read(KEYS.SOCIAL_POSTS, []);
  },

  saveSocialPosts(posts) {
    write(KEYS.SOCIAL_POSTS, posts);
  },

  getAdminSession() {
    return read(KEYS.ADMIN_SESSION, null);
  },

  saveAdminSession(admin) {
    write(KEYS.ADMIN_SESSION, admin);
  },

  clearAdminSession() {
    localStorage.removeItem(KEYS.ADMIN_SESSION);
  },

  getUserSession() {
    return read(KEYS.USER_SESSION, null);
  },

  saveUserSession(user) {
    write(KEYS.USER_SESSION, user);
  },

  clearUserSession() {
    localStorage.removeItem(KEYS.USER_SESSION);
  },
};

export const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const seedDemoData = () => {
  if (!localStorage.getItem(KEYS.ADMINS)) {
    // Migrate accounts created by the earlier AdminUsers.jsx implementation.
    let legacyAdmins = [];
    try {
      const parsed = JSON.parse(localStorage.getItem("admins") || "[]");
      if (Array.isArray(parsed)) legacyAdmins = parsed;
    } catch {
      legacyAdmins = [];
    }

    const demoAdmins = [
      { id: "admin-1", name: "Super Admin", email: "superadmin@digitaly.com", password: "Admin@123", role: "super_admin", active: true },
      { id: "admin-2", name: "Chief Editor", email: "editor@digitaly.com", password: "Editor@123", role: "chief_editor", active: true },
      { id: "admin-3", name: "Reviewer", email: "reviewer@digitaly.com", password: "Review@123", role: "reviewer", active: true },
      { id: "admin-4", name: "Reporter", email: "reporter@digitaly.com", password: "Reporter@123", role: "reporter", active: true },
      { id: "admin-5", name: "Language Editor", email: "language@digitaly.com", password: "Language@123", role: "language_editor", active: true },
      { id: "admin-6", name: "Category Manager", email: "category@digitaly.com", password: "Category@123", role: "category_manager", active: true },
    ];

    write(KEYS.ADMINS, legacyAdmins.length ? legacyAdmins : demoAdmins);
  }

  if (!localStorage.getItem(KEYS.USERS)) {
    write(KEYS.USERS, [
      {
        id: "user-1",
        name: "Demo User",
        email: "user@digitaly.com",
        password: "User@123",
        role: "user",
        active: true,
      },
    ]);
  }

  if (!localStorage.getItem(KEYS.NEWS)) {
    write(KEYS.NEWS, []);
  }

  if (!localStorage.getItem(KEYS.SOCIAL_POSTS)) {
    write(KEYS.SOCIAL_POSTS, []);
  }

  if (!localStorage.getItem(KEYS.CATEGORIES)) {
    write(KEYS.CATEGORIES, [
      "World",
      "Business",
      "Technology",
      "Culture",
      "Science",
      "Opinion",
      "In Pictures",
      "Longform",
    ]);
  }

  if (!localStorage.getItem(KEYS.SOCIAL_SETTINGS)) {
    write(KEYS.SOCIAL_SETTINGS, {
      facebook: false,
      instagram: false,
      x: false,
      linkedin: false,
      youtube: false,
    });
  }
};
