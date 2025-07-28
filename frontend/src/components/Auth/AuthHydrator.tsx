'use client'
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { hydrateAuth } from '@/store/slices/authSlice';

export default function AuthHydrator() {
  const dispatch = useDispatch();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Marcar como montado en el cliente
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      // Solo hidratar después de que el componente se haya montado en el cliente
      console.log('AuthHydrator: Iniciando hidratación de autenticación...');
      dispatch(hydrateAuth());
    }
  }, [dispatch, isMounted]);

  return null; // Este componente no renderiza nada
}
