import GuestProfile from '@/components/Profile/GuestProfile';
import GuestNavigation from '@/components/Navigation/GuestNavigation';
import { Box } from '@mui/material';

export default function CustomerProfilePage() {
  return (
    <main 
      className="min-h-screen"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        paddingTop: '20px' // Espacio para la navegación
      }}
    >
      <GuestNavigation currentPage="profile" />
      <Box sx={{ py: 2 }}>
        <GuestProfile />
      </Box>
    </main>
  );
}
