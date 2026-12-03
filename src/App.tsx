import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import { AuthProvider } from './context/AuthContext';
import { LearningProgressProvider } from './context/LearningProgressContext';
import { PreferencesProvider } from './context/PreferencesContext';
import { AdminShell } from './layouts/AdminShell';
import { MobileAppShell } from './layouts/MobileAppShell';
import { AdminEditTitlePage } from './pages/admin/AdminEditTitlePage';
import { AdminLearnersPage } from './pages/admin/AdminLearnersPage';
import { AdminNewTitlePage } from './pages/admin/AdminNewTitlePage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminSubscriptionsPage } from './pages/admin/AdminSubscriptionsPage';
import { AudiobooksPage } from './pages/app/AudiobooksPage';
import { BookDetailPage } from './pages/app/BookDetailPage';
import { BooksPage } from './pages/app/BooksPage';
import { InstallAppPage } from './pages/app/InstallAppPage';
import { LibraryPage } from './pages/app/LibraryPage';
import { ProfilePage } from './pages/app/ProfilePage';
import { AboutPage } from './pages/AboutPage';
import { LandingPage } from './pages/LandingPage';
import { SignInPage } from './pages/SignInPage';

export default function App() {
  return (
    <PreferencesProvider>
      <AuthProvider>
        <LearningProgressProvider>
          <AudioPlayerProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/signin" element={<SignInPage />} />

                {/* Responsive Web App (Full-width Desktop + Mobile Bottom Nav Shell) */}
                <Route path="/app" element={<MobileAppShell />}>
                  <Route index element={<LibraryPage />} />
                  <Route path="audiobooks" element={<AudiobooksPage />} />
                  <Route path="books" element={<BooksPage />} />
                  <Route path="books/:id" element={<BookDetailPage />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="install" element={<InstallAppPage />} />
                </Route>

                {/* Admin Panel — Shared 256px Sidebar Shell Wired to API */}
                <Route path="/admin" element={<AdminShell />}>
                  <Route index element={<AdminOverviewPage />} />
                  <Route path="books" element={<AdminOverviewPage catalogOnly />} />
                  <Route path="titles/new" element={<AdminNewTitlePage />} />
                  <Route path="titles/:id/edit" element={<AdminEditTitlePage />} />
                  <Route path="learners" element={<AdminLearnersPage />} />
                  <Route path="subscriptions" element={<AdminSubscriptionsPage />} />
                  <Route path="settings" element={<AdminSettingsPage />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </AudioPlayerProvider>
        </LearningProgressProvider>
      </AuthProvider>
    </PreferencesProvider>
  );
}
