'use client'
import { Button, Paper, Typography, Box, Alert, CircularProgress } from '@mui/material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import RegisterFormFields from './RegisterFormFields';
import TermsCheckbox from './TermsCheckbox';
import { useCreateGuestMutation } from '@/store/store';
import { loginSuccess } from '@/store/slices/authSlice';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  birthdate: string;
  address: string;
}

export default function RegisterForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    birthdate: '',
    address: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState('');
  const [submitError, setSubmitError] = useState('');
  
  const router = useRouter();
  const dispatch = useDispatch();
  const [createGuest, { isLoading }] = useCreateGuestMutation();

  // URL de imagen de hotel para el fondo
  const backgroundImageUrl = 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';

  const handleInputChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleTermsChange = (accepted: boolean) => {
    setTermsAccepted(accepted);
    if (termsError && accepted) {
      setTermsError('');
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    let newTermsError = '';

    // Validar nombre
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es obligatorio';
    }

    // Validar apellido
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio';
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    // Validar teléfono
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    } else if (formData.phone.length < 10) {
      newErrors.phone = 'Teléfono debe tener al menos 10 dígitos';
    }

    // Validar contraseña
    if (!formData.password) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    // Validar confirmación de contraseña
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirma tu contraseña';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    // Validar términos y condiciones
    if (!termsAccepted) {
      newTermsError = 'Debes aceptar los términos y condiciones';
    }

    setErrors(newErrors);
    setTermsError(newTermsError);
    return Object.keys(newErrors).length === 0 && !newTermsError;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm()) {
      return;
    }

    try {
      // Preparar datos para enviar a la API
      const guestData = {
        first_name: formData.firstName.trim(),
        last_name: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
        birthdate: formData.birthdate || null,
        address: formData.address.trim() || null,
      };

      const result = await createGuest(guestData).unwrap();
      console.log('Guest created:', result);

      // Auto-login después del registro exitoso
      if (result && result.guest_id) {
        // Guardar en localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('guest_data', JSON.stringify(result));
          localStorage.setItem('user_type', 'guest');
          localStorage.setItem('auth_token', 'authenticated');
        }

        dispatch(loginSuccess({
          guest: result,
          userType: 'guest',
          token: 'authenticated'
        }));

        // Redirigir a la página principal de guests
        router.push('/customer/rooms');
      } else {
        // Si no hay autologin, redirigir al login
        router.push('/login?registered=true');
      }
    } catch (err: any) {
      console.error('Registration error:', err);
      const errorMessage = err?.data?.message || err?.message || 'Error en el registro. Inténtalo de nuevo.';
      setSubmitError(errorMessage);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-16">
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${backgroundImageUrl}')`,
          zIndex: 1
        }}
      />
      
      {/* Contenido del formulario */}
      <div className="relative z-10 w-full max-w-md px-4">
        <Paper 
          elevation={12}
          sx={{ 
            p: 4,
            borderRadius: '16px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}
        >
          {/* Logo/Título */}
          <Box className="text-center mb-6">
            <Typography 
              variant="h3" 
              component="h1" 
              sx={{
                fontWeight: 'bold',
                color: '#1976d2',
                mb: 1
              }}
            >
              Innaly
            </Typography>
            <Typography 
              variant="h5" 
              component="h2" 
              sx={{
                fontWeight: 600,
                color: '#333',
                mb: 3
              }}
            >
              Crear Cuenta
            </Typography>
          </Box>

          {/* Formulario */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {submitError && (
              <Alert 
                severity="error" 
                sx={{ 
                  borderRadius: '12px' 
                }}
              >
                {submitError}
              </Alert>
            )}
            
            <RegisterFormFields 
              formData={formData}
              errors={errors}
              onChange={handleInputChange}
              isLoading={isLoading}
            />
            
            <TermsCheckbox 
              accepted={termsAccepted}
              onChange={handleTermsChange}
              error={termsError}
            />
            
            <Button 
              type="submit"
              variant="contained" 
              fullWidth
              size="large"
              disabled={isLoading}
              startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : null}
              sx={{ 
                backgroundColor: '#1976d2',
                py: 1.5,
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                '&:hover': {
                  backgroundColor: '#1565c0',
                  boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
                  transform: 'translateY(-1px)'
                },
                '&:disabled': {
                  backgroundColor: '#ccc',
                  transform: 'none'
                },
                transition: 'all 0.2s ease-in-out'
              }}
            >
              {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </Button>
          </Box>

          {/* Enlaces adicionales */}
          <Box className="text-center mt-6">
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#666',
                '& a': {
                  color: '#1976d2',
                  textDecoration: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    textDecoration: 'underline'
                  }
                }
              }}
            >
              ¿Ya tienes cuenta? <Link href="/login">Inicia sesión aquí</Link>
            </Typography>
          </Box>
        </Paper>
      </div>
    </section>
  );
}
