import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';

// Public Pages
import HomePage from './pages/public/HomePage';
import CourseListingPage from './pages/public/CourseListingPage';
import CourseDetailPage from './pages/public/CourseDetailPage';
import WorkshopDetailPage from './pages/public/WorkshopDetailPage';
import QRRegistrationPage from './pages/public/QRRegistrationPage';
import CertificatePage from './pages/public/CertificatePage';
import CertificateVerifyPage from './pages/public/CertificateVerifyPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import WorkshopsListPage from './pages/admin/WorkshopsListPage';
import WorkshopFormPage from './pages/admin/WorkshopFormPage';
import QRGeneratorPage from './pages/admin/QRGeneratorPage';
import RegistrationsListPage from './pages/admin/RegistrationsListPage';
import StudentProfilePage from './pages/admin/StudentProfilePage';
import CertificatesModulePage from './pages/admin/CertificatesModulePage';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import SettingsPage from './pages/admin/SettingsPage';
import AdminSignInPage from './pages/admin/AdminSignInPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CourseListingPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/workshops/:id" element={<WorkshopDetailPage />} />
        <Route path="/register" element={<QRRegistrationPage />} />
        <Route path="/certificate/:id" element={<CertificatePage />} />
        <Route path="/verify" element={<CertificateVerifyPage />} />

        {/* Admin Routes */}
        <Route path="/admin/signin" element={<AdminSignInPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="workshops" element={<WorkshopsListPage />} />
          <Route path="workshops/new" element={<WorkshopFormPage />} />
          <Route path="workshops/:id/edit" element={<WorkshopFormPage />} />
          <Route path="workshops/:id/qr" element={<QRGeneratorPage />} />
          <Route path="registrations" element={<RegistrationsListPage />} />
          <Route path="students/:id" element={<StudentProfilePage />} />
          <Route path="certificates" element={<CertificatesModulePage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
