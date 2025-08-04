import UserProfile from '@/components/Profile/UserProfile';
import AdminLayout from '@/components/Admin/AdminLayout';
import AdminProtectedRoute from '@/components/ProtectedRoute/AdminProtectedRoute';
import { Container } from '@mui/material';

export default function StaffProfilePage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout 
        title=""
        breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Mi Perfil' }]}
      >
        <Container maxWidth="xl" sx={{ py: 3 }}>
          <UserProfile />
        </Container>
      </AdminLayout>
    </AdminProtectedRoute>
  );
}
