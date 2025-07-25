'use client'
import { Button, Paper, Typography, Box } from '@mui/material';
import { useState } from 'react';
import Link from 'next/link';
import RegisterFormFields from './RegisterFormFields';
import TermsCheckbox from './TermsCheckbox';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState('');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Aquí puedes manejar la lógica de registro
    console.log('Register attempt:', formData);
    
    // Simulación de registro exitoso
    alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
    window.location.href = '/login';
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
          <form onSubmit={handleSubmit} className="space-y-4">
            <RegisterFormFields 
              formData={formData}
              errors={errors}
              onChange={handleInputChange}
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
                transition: 'all 0.2s ease-in-out'
              }}
            >
              Crear Cuenta
            </Button>
          </form>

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
