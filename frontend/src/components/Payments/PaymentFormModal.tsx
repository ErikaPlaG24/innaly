'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Divider
} from '@mui/material';
import { 
  useCreatePaymentMutation,
  useUpdatePaymentMutation,
  useGetAllBookingsQuery 
} from '@/store/store';

interface Payment {
  payment_id: string;
  booking_id: string;
  method: string;
  status: string;
  amount: number;
  details?: string;
  transaction_id?: string;
  processed_at: string;
}

interface PaymentFormModalProps {
  open: boolean;
  onClose: () => void;
  payment: Payment | null;
  mode: 'create' | 'edit' | 'view';
}

const PaymentFormModal: React.FC<PaymentFormModalProps> = ({
  open,
  onClose,
  payment,
  mode
}) => {
  const [formData, setFormData] = useState({
    booking_id: '',
    method: 'credit_card',
    status: 'pending',
    amount: 0,
    details: '',
    transaction_id: ''
  });

  const [errors, setErrors] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [createPayment] = useCreatePaymentMutation();
  const [updatePayment] = useUpdatePaymentMutation();
  const { data: bookingsData } = useGetAllBookingsQuery();

  const bookings = bookingsData?.bookings || [];

  useEffect(() => {
    if ((mode === 'edit' || mode === 'view') && payment) {
      setFormData({
        booking_id: payment.booking_id,
        method: payment.method,
        status: payment.status,
        amount: payment.amount,
        details: payment.details || '',
        transaction_id: payment.transaction_id || ''
      });
    } else {
      setFormData({
        booking_id: '',
        method: 'credit_card',
        status: 'pending',
        amount: 0,
        details: '',
        transaction_id: ''
      });
    }
    setErrors({});
  }, [mode, payment, open]);

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.booking_id) {
      newErrors.booking_id = 'La reserva es requerida';
    }

    if (formData.amount <= 0) {
      newErrors.amount = 'El monto debe ser mayor a 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm() || mode === 'view') return;

    setIsSubmitting(true);
    try {
      if (mode === 'create') {
        await createPayment(formData).unwrap();
        console.log('Pago creado correctamente');
      } else {
        await updatePayment({ id: payment!.payment_id, payment: formData }).unwrap();
        console.log('Pago actualizado correctamente');
      }
      onClose();
    } catch (error: any) {
      console.error('Error al guardar pago:', error);
      if (error.data?.detail) {
        setErrors({ submit: error.data.detail });
      } else {
        setErrors({ submit: 'Error al guardar el pago' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev: any) => ({ ...prev, [field]: '' }));
    }
  };

  const getMethodText = (method: string) => {
    switch (method) {
      case 'credit_card':
        return 'Tarjeta de Crédito';
      case 'debit_card':
        return 'Tarjeta de Débito';
      case 'paypal':
        return 'PayPal';
      case 'transfer':
        return 'Transferencia';
      case 'cash':
        return 'Efectivo';
      default:
        return method;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completado';
      case 'pending':
        return 'Pendiente';
      case 'refunded':
        return 'Reembolsado';
      case 'failed':
        return 'Fallido';
      default:
        return status;
    }
  };

  const getModalTitle = () => {
    switch (mode) {
      case 'create':
        return 'Crear Pago';
      case 'edit':
        return 'Editar Pago';
      case 'view':
        return 'Detalles del Pago';
      default:
        return 'Pago';
    }
  };

  const isReadOnly = mode === 'view';

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden'
        }
      }}
    >
      {/* Header azul consistente */}
      <Box
        sx={{
          backgroundColor: '#1976d2',
          color: 'white',
          p: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          {getModalTitle()}
        </Typography>
      </Box>

      <DialogContent sx={{ p: 4 }}>
        {errors.submit && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {errors.submit}
          </Alert>
        )}

        {mode === 'view' && payment && (
          <Box sx={{ mb: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
              ID del Pago: {payment.payment_id}
            </Typography>
            <Typography variant="subtitle2" sx={{ color: '#666' }}>
              Fecha de Procesamiento: {new Date(payment.processed_at).toLocaleString('es-MX')}
            </Typography>
          </Box>
        )}

        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid size={12}>
            <FormControl fullWidth variant="outlined">
              <InputLabel>Reserva</InputLabel>
              <Select
                value={formData.booking_id}
                label="Reserva"
                onChange={(e) => handleChange('booking_id', e.target.value)}
                error={!!errors.booking_id}
                disabled={isReadOnly}
                displayEmpty
                sx={{ minHeight: '56px' }}
              >
                <MenuItem value="" disabled>
                  {bookings.length === 0 ? 'No hay reservas disponibles' : 'Selecciona una reserva'}
                </MenuItem>
                {bookings.map((booking) => (
                  <MenuItem key={booking.booking_id} value={booking.booking_id}>
                    Reserva #{booking.booking_id.substring(0, 8)}... 
                    {booking.room?.room_number && ` - Habitación ${booking.room.room_number}`}
                    {booking.guest?.first_name && ` - ${booking.guest.first_name} ${booking.guest.last_name}`}
                  </MenuItem>
                ))}
              </Select>
              {errors.booking_id && (
                <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1, display: 'block' }}>
                  {errors.booking_id}
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Monto"
              type="number"
              value={formData.amount}
              onChange={(e) => handleChange('amount', parseFloat(e.target.value) || 0)}
              error={!!errors.amount}
              helperText={errors.amount}
              InputProps={{
                startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>,
                endAdornment: <Typography sx={{ ml: 1 }}>MXN</Typography>
              }}
              inputProps={{ min: 0, step: 0.01 }}
              disabled={isReadOnly}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Método de Pago</InputLabel>
              <Select
                value={formData.method}
                label="Método de Pago"
                onChange={(e) => handleChange('method', e.target.value)}
                disabled={isReadOnly}
              >
                <MenuItem value="credit_card">Tarjeta de Crédito</MenuItem>
                <MenuItem value="debit_card">Tarjeta de Débito</MenuItem>
                <MenuItem value="paypal">PayPal</MenuItem>
                <MenuItem value="transfer">Transferencia</MenuItem>
                <MenuItem value="cash">Efectivo</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Estado</InputLabel>
              <Select
                value={formData.status}
                label="Estado"
                onChange={(e) => handleChange('status', e.target.value)}
                disabled={isReadOnly}
              >
                <MenuItem value="pending">Pendiente</MenuItem>
                <MenuItem value="completed">Completado</MenuItem>
                <MenuItem value="refunded">Reembolsado</MenuItem>
                <MenuItem value="failed">Fallido</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="ID de Transacción"
              value={formData.transaction_id}
              onChange={(e) => handleChange('transaction_id', e.target.value)}
              disabled={isReadOnly}
              placeholder="Opcional"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              label="Detalles"
              multiline
              rows={3}
              value={formData.details}
              onChange={(e) => handleChange('details', e.target.value)}
              disabled={isReadOnly}
              placeholder="Información adicional sobre el pago..."
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 3, backgroundColor: '#f8f9fa' }}>
        <Button 
          onClick={onClose} 
          disabled={isSubmitting}
          variant="outlined"
          sx={{ mr: 2 }}
        >
          {mode === 'view' ? 'Cerrar' : 'Cancelar'}
        </Button>
        {mode !== 'view' && (
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={isSubmitting}
            startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
            sx={{
              backgroundColor: '#1976d2',
              '&:hover': { backgroundColor: '#1565c0' }
            }}
          >
            {isSubmitting ? (
              'Guardando...'
            ) : (
              mode === 'create' ? 'Crear Pago' : 'Actualizar Pago'
            )}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default PaymentFormModal;
