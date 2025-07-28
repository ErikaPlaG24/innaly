'use client'
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { CircularProgress, Box } from '@mui/material';

interface AdminProtectedRouteProps {
  children: React.ReactNode;
}

export default function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, userType } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Verificar si está autenticado y es staff
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (userType !== 'staff') {
      // Si es guest, redirigir al home
      router.push('/');
      return;
    }
  }, [isAuthenticated, userType, router]);

  // Si no está autenticado o no es staff, mostrar loading
  if (!isAuthenticated || userType !== 'staff') {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}
