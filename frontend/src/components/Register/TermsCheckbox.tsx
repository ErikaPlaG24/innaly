'use client'
import { Checkbox, FormControlLabel, Typography, Link } from '@mui/material';

interface TermsCheckboxProps {
  accepted: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export default function TermsCheckbox({ accepted, onChange, error }: TermsCheckboxProps) {
  return (
    <div className="mb-4">
      <FormControlLabel
        control={
          <Checkbox
            checked={accepted}
            onChange={(e) => onChange(e.target.checked)}
            sx={{
              color: error ? '#d32f2f' : '#1976d2',
              '&.Mui-checked': {
                color: '#1976d2',
              },
            }}
          />
        }
        label={
          <Typography 
            variant="body2" 
            sx={{ 
              color: error ? '#d32f2f' : '#666',
              fontSize: '14px'
            }}
          >
            Acepto los{' '}
            <Link 
              href="/terms" 
              target="_blank"
              sx={{ 
                color: '#1976d2',
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
            >
              términos y condiciones
            </Link>
            {' '}y la{' '}
            <Link 
              href="/privacy" 
              target="_blank"
              sx={{ 
                color: '#1976d2',
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
            >
              política de privacidad
            </Link>
          </Typography>
        }
      />
      {error && (
        <Typography 
          variant="caption" 
          sx={{ 
            color: '#d32f2f',
            fontSize: '12px',
            ml: 4,
            display: 'block'
          }}
        >
          {error}
        </Typography>
      )}
    </div>
  );
}
