import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import NewsDetails from "./pages/admin/NewsDetails";
import CategoryPage from "./pages/CategoryPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Newsletter from "./pages/Newsletter";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DigitalySocialFeed from "./pages/DigitalySocialFeed";

import UserDashboard from "./pages/UserDashboard";
import UserLogin from "./pages/UserLogin";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOtp from "./pages/VerifyOtp";
import ResetPassword from "./pages/ResetPassword";

import AdminDashboard from "./pages/AdminDashboard";
import AdminHome from "./pages/AdminHome";
import AdminLogin from "./pages/AdminLogin";
import AddNews from "./pages/admin/AddNews";
import AddInternationalArticle from "./pages/admin/AddInternationalArticle";
import NewsManagement from "./pages/admin/NewsManagement";
import EditNews from "./pages/admin/EditNews";
import TranslationApproval from "./pages/admin/TranslationApproval";
import AdminUsers from "./pages/admin/AdminUsers";
import CategoryManager from "./pages/CategoryManager";
import LanguageEditorArticles from "./pages/admin/LanguageEditorArticles";
import ReviewerDashboard from "./pages/admin/reviewer/ReviewerDashboard";
import ReviewArticle from "./pages/admin/reviewer/ReviewArticle";
import SocialMediaDashboard from "./pages/admin/SocialMediaDashboard";
import SocialMediaSettings from "./pages/admin/SocialMediaSettings";
import SocialMediaPostForm from "./components/social/SocialMediaPostForm";

import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";
import RoleProtectedRoute from "./components/admin/RoleProtectedRoute";
import ProtectedUserRoute from "./components/user/ProtectedUserRoute";
import { PERMISSIONS } from "./services/adminPermissions";

function Denied() {
  return (
    <div className="mx-auto max-w-xl rounded-xl border border-red-200 bg-white p-8 text-center">
      <h1 className="text-2xl font-bold text-red-700">Access denied</h1>
      <p className="mt-2 text-slate-600">
        Your admin role does not have permission to open this page.
      </p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/news/:id" element={<NewsDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/newsletter" element={<Newsletter />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/social/digitaly" element={<DigitalySocialFeed />} />
      <Route path="/:category" element={<CategoryPage />} />

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />

          <Route path="dashboard" element={
            <RoleProtectedRoute permission={PERMISSIONS.DASHBOARD_VIEW}>
              <AdminHome />
            </RoleProtectedRoute>
          } />

          <Route path="articles" element={
            <RoleProtectedRoute anyOf={[
              PERMISSIONS.ARTICLES_VIEW_ALL,
              PERMISSIONS.ARTICLES_VIEW_OWN,
            ]}>
              <NewsManagement />
            </RoleProtectedRoute>
          } />

          <Route path="articles/:id/edit" element={
            <RoleProtectedRoute anyOf={[
              PERMISSIONS.ARTICLES_EDIT_OWN,
              PERMISSIONS.ARTICLES_EDIT_ANY,
            ]}>
              <EditNews />
            </RoleProtectedRoute>
          } />

          <Route path="add-article" element={
            <RoleProtectedRoute permission={PERMISSIONS.ARTICLES_CREATE}>
              <AddNews />
            </RoleProtectedRoute>
          } />

          <Route path="add-international-article" element={
            <RoleProtectedRoute permission={PERMISSIONS.ARTICLES_CREATE_INTERNATIONAL}>
              <AddInternationalArticle />
            </RoleProtectedRoute>
          } />

          <Route path="reviewer" element={
            <RoleProtectedRoute permission={PERMISSIONS.ARTICLES_REVIEW}>
              <ReviewerDashboard />
            </RoleProtectedRoute>
          } />

          <Route path="review/:id" element={
            <RoleProtectedRoute permission={PERMISSIONS.ARTICLES_REVIEW}>
              <ReviewArticle />
            </RoleProtectedRoute>
          } />

          <Route path="users" element={
            <RoleProtectedRoute permission={PERMISSIONS.USERS_MANAGE}>
              <AdminUsers />
            </RoleProtectedRoute>
          } />

          <Route path="categories" element={
            <RoleProtectedRoute permission={PERMISSIONS.CATEGORIES_MANAGE}>
              <CategoryManager />
            </RoleProtectedRoute>
          } />

          <Route path="translations" element={
            <RoleProtectedRoute permission={PERMISSIONS.TRANSLATIONS_SUBMIT}>
              <LanguageEditorArticles />
            </RoleProtectedRoute>
          } />

          <Route path="translations/review" element={
            <RoleProtectedRoute permission={PERMISSIONS.TRANSLATIONS_APPROVE}>
              <TranslationApproval />
            </RoleProtectedRoute>
          } />

          <Route path="social-media" element={
            <RoleProtectedRoute permission={PERMISSIONS.SOCIAL_VIEW}>
              <SocialMediaDashboard />
            </RoleProtectedRoute>
          } />

          <Route path="social-media/settings" element={
            <RoleProtectedRoute permission={PERMISSIONS.SETTINGS_MANAGE}>
              <SocialMediaSettings />
            </RoleProtectedRoute>
          } />

          <Route path="social-media/create" element={
            <RoleProtectedRoute permission={PERMISSIONS.SOCIAL_MANAGE}>
              <SocialMediaPostForm />
            </RoleProtectedRoute>
          } />

          <Route path="unauthorized" element={<Denied />} />
        </Route>
      </Route>

      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/user/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedUserRoute />}>
        <Route path="/userdashboard" element={<UserDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
