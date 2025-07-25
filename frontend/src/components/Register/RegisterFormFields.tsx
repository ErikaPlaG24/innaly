'use client'
import { TextField, Box } from '@mui/material';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface RegisterFormFieldsProps {
  formData: FormData;
  errors: Partial<FormData>;
  onChange: (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function RegisterFormFields({ formData, errors, onChange }: RegisterFormFieldsProps) {
  const textFieldStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '12px',
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      '&:hover fieldset': {
        borderColor: '#1976d2',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#1976d2',
      },
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: '#1976d2',
    }
  };

  return (
    <div className="space-y-4">
      {/* Nombre y Apellido en una fila */}
      <Box sx={{ display: 'flex', gap: 2 }}>
        <TextField 
          label="Nombre" 
          type="text"
          value={formData.firstName}
          onChange={onChange('firstName')}
          fullWidth
          required
          variant="outlined"
          error={!!errors.firstName}
          helperText={errors.firstName}
          sx={textFieldStyle}
        />
        
        <TextField 
          label="Apellido" 
          type="text"
          value={formData.lastName}
          onChange={onChange('lastName')}
          fullWidth
          required
          variant="outlined"
          error={!!errors.lastName}
          helperText={errors.lastName}
          sx={textFieldStyle}
        />
      </Box>

      <TextField 
        label="Correo electrónico" 
        type="email"
        value={formData.email}
        onChange={onChange('email')}
        fullWidth
        required
        variant="outlined"
        error={!!errors.email}
        helperText={errors.email}
        sx={textFieldStyle}
      />
      
      <TextField 
        label="Teléfono" 
        type="tel"
        value={formData.phone}
        onChange={onChange('phone')}
        fullWidth
        required
        variant="outlined"
        placeholder="+51 999 999 999"
        error={!!errors.phone}
        helperText={errors.phone}
        sx={textFieldStyle}
      />

      <TextField 
        label="Contraseña" 
        type="password"
        value={formData.password}
        onChange={onChange('password')}
        fullWidth
        required
        variant="outlined"
        error={!!errors.password}
        helperText={errors.password}
        sx={textFieldStyle}
      />

      <TextField 
        label="Confirmar contraseña" 
        type="password"
        value={formData.confirmPassword}
        onChange={onChange('confirmPassword')}
        fullWidth
        required
        variant="outlined"
        error={!!errors.confirmPassword}
        helperText={errors.confirmPassword}
        sx={{
          ...textFieldStyle,
          mb: 4
        }}
      />
    </div>
  );
}
