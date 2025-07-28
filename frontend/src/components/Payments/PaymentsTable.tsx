'use client';

import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Typography,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PaymentFormModal from './PaymentFormModal';
import { useDeletePaymentMutation } from '@/store/store';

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

interface PaymentsTableProps {
  payments: Payment[];
  isLoading: boolean;
  error: any;
}

const PaymentsTable: React.FC<PaymentsTableProps> = ({
  payments,
  isLoading,
  error
}) => {
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('view');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [paymentToDelete, setPaymentToDelete] = useState<Payment | null>(null);

  const [deletePayment, { isLoading: isDeleting }] = useDeletePaymentMutation();

  const handleEdit = (payment: Payment) => {
    setSelectedPayment(payment);
    setModalMode('edit');
    setFormModalOpen(true);
  };

  const handleView = (payment: Payment) => {
    setSelectedPayment(payment);
    setModalMode('view');
    setFormModalOpen(true);
  };

  const handleDeleteClick = (payment: Payment) => {
    setPaymentToDelete(payment);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (paymentToDelete) {
      try {
        await deletePayment(paymentToDelete.payment_id).unwrap();
        setDeleteDialogOpen(false);
        setPaymentToDelete(null);
      } catch (error) {
        console.error('Error al eliminar pago:', error);
      }
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setPaymentToDelete(null);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'completado':
        return 'success';
      case 'pending':
      case 'pendiente':
        return 'warning';
      case 'failed':
      case 'fallido':
        return 'error';
      default:
        return 'default';
    }
  };

  const getMethodDisplay = (method: string) => {
    switch (method.toLowerCase()) {
      case 'credit_card':
        return 'Tarjeta de Crédito';
      case 'debit_card':
        return 'Tarjeta de Débito';
      case 'cash':
        return 'Efectivo';
      case 'bank_transfer':
        return 'Transferencia Bancaria';
      default:
        return method;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        Error al cargar los pagos: {error?.data?.message || error?.message || 'Error desconocido'}
      </Alert>
    );
  }

  if (!payments || payments.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6" color="textSecondary">
          No hay pagos registrados
        </Typography>
      </Paper>
    );
  }

  return (
    <>
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell><strong>ID de Pago</strong></TableCell>
              <TableCell><strong>ID de Reserva</strong></TableCell>
              <TableCell><strong>Método</strong></TableCell>
              <TableCell><strong>Estado</strong></TableCell>
              <TableCell><strong>Monto</strong></TableCell>
              <TableCell><strong>ID de Transacción</strong></TableCell>
              <TableCell><strong>Fecha de Procesamiento</strong></TableCell>
              <TableCell><strong>Acciones</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.payment_id} hover>
                <TableCell>
                  <Typography variant="body2" fontFamily="monospace">
                    {payment.payment_id.substring(0, 8)}...
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontFamily="monospace">
                    {payment.booking_id.substring(0, 8)}...
                  </Typography>
                </TableCell>
                <TableCell>{getMethodDisplay(payment.method)}</TableCell>
                <TableCell>
                  <Chip
                    label={payment.status}
                    color={getStatusColor(payment.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="bold">
                    {formatCurrency(payment.amount)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontFamily="monospace">
                    {payment.transaction_id || 'N/A'}
                  </Typography>
                </TableCell>
                <TableCell>{formatDate(payment.processed_at)}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleView(payment)}
                      sx={{ color: '#2196f3' }}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleEdit(payment)}
                      sx={{ color: '#ff9800' }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteClick(payment)}
                      sx={{ color: '#f44336' }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal de formulario */}
      <PaymentFormModal
        open={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setSelectedPayment(null);
        }}
        payment={selectedPayment}
        mode={modalMode}
      />

      {/* Dialog de confirmación de eliminación */}
      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Estás seguro de que deseas eliminar este pago? Esta acción no se puede deshacer.
          </DialogContentText>
          {paymentToDelete && (
            <Box sx={{ mt: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
              <Typography variant="subtitle2">
                <strong>Pago ID:</strong> {paymentToDelete.payment_id.substring(0, 8)}...
              </Typography>
              <Typography variant="subtitle2">
                <strong>Monto:</strong> {formatCurrency(paymentToDelete.amount)}
              </Typography>
              <Typography variant="subtitle2">
                <strong>Estado:</strong> {paymentToDelete.status}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} disabled={isDeleting}>
            Cancelar
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={isDeleting}
            startIcon={isDeleting ? <CircularProgress size={16} /> : null}
          >
            {isDeleting ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PaymentsTable;
