'use client';

import React, { useMemo } from 'react';
import { 
  Paper, 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent,
  CircularProgress,
  Chip
} from '@mui/material';
import {
  Hotel,
  Payment,
  EventAvailable,
  AttachMoney
} from '@mui/icons-material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  useGetOccupancyReportQuery,
  useGetRevenueReportQuery,
  useGetBookingsReportQuery,
  useGetRoomsReportQuery
} from '@/store/store';
import type { Booking, Payment as PaymentType, Room } from '@/store/api/innalyCoreApi';

// Registrar componentes de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface ReportsChartProps {
  reportType: string;
  startDate: string;
  endDate: string;
  bookings: Booking[];
  payments: PaymentType[];
  rooms: Room[];
  isLoading: boolean;
}

const ReportsChart: React.FC<ReportsChartProps> = ({
  reportType,
  startDate,
  endDate,
  bookings,
  payments,
  rooms,
  isLoading
}) => {
  // Calcular estadísticas basadas en los datos
  const statistics = useMemo(() => {
    const filteredBookings = bookings.filter((booking) => {
      const bookingDate = new Date(booking.created_at);
      const start = new Date(startDate);
      const end = new Date(endDate);
      return bookingDate >= start && bookingDate <= end;
    });

    const filteredPayments = payments.filter((payment) => {
      const paymentDate = new Date(payment.processed_at);
      const start = new Date(startDate);
      const end = new Date(endDate);
      return paymentDate >= start && paymentDate <= end;
    });

    const totalBookings = filteredBookings.length;
    const totalRevenue = filteredPayments
      .filter((p) => p.status === 'completed')
      .reduce((sum, payment) => {
        return sum + payment.amount;
      }, 0);
    
    const occupiedRooms = rooms.filter((room) => room.status === 'occupied').length;
    const totalRooms = rooms.length;
    const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms) * 100 : 0;

    const averageBookingValue = totalBookings > 0 ? totalRevenue / totalBookings : 0;

    return {
      totalBookings,
      totalRevenue,
      occupancyRate,
      occupiedRooms,
      totalRooms,
      averageBookingValue,
      completedPayments: filteredPayments.filter((p) => p.status === 'completed').length,
      pendingPayments: filteredPayments.filter((p) => p.status === 'pending').length
    };
  }, [bookings, payments, rooms, startDate, endDate]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const getReportTitle = () => {
    switch (reportType) {
      case 'occupancy':
        return 'Reporte de Ocupación';
      case 'revenue':
        return 'Reporte de Ingresos';
      case 'bookings':
        return 'Reporte de Reservas';
      case 'payments':
        return 'Reporte de Pagos';
      case 'rooms':
        return 'Estado de Habitaciones';
      default:
        return 'Reporte General';
    }
  };

  if (isLoading) {
    return (
      <Paper elevation={2} sx={{ p: 4, borderRadius: 3, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Cargando datos del reporte...
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" gutterBottom sx={{ color: '#1976d2', fontWeight: 'bold', mb: 3 }}>
        {getReportTitle()}
      </Typography>

      <Grid container spacing={3}>
        {/* Tarjeta de Reservas */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <CardContent sx={{ color: 'white', textAlign: 'center' }}>
              <EventAvailable sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" fontWeight="bold">
                {statistics.totalBookings}
              </Typography>
              <Typography variant="body2">
                Total Reservas
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Tarjeta de Ingresos */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <CardContent sx={{ color: 'white', textAlign: 'center' }}>
              <AttachMoney sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" fontWeight="bold">
                {formatCurrency(statistics.totalRevenue)}
              </Typography>
              <Typography variant="body2">
                Ingresos Totales
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Tarjeta de Ocupación */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
            <CardContent sx={{ color: 'white', textAlign: 'center' }}>
              <Hotel sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" fontWeight="bold">
                {statistics.occupancyRate.toFixed(1)}%
              </Typography>
              <Typography variant="body2">
                Ocupación ({statistics.occupiedRooms}/{statistics.totalRooms})
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Tarjeta de Pagos */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
            <CardContent sx={{ color: 'white', textAlign: 'center' }}>
              <Payment sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" fontWeight="bold">
                {statistics.completedPayments}
              </Typography>
              <Typography variant="body2">
                Pagos Completados
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Sección de detalles según el tipo de reporte */}
      <Box sx={{ mt: 4 }}>
        {reportType === 'occupancy' && (
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Detalles de Ocupación
            </Typography>
            <Grid container spacing={2}>
              <Grid size={6}>
                <Typography variant="body1">
                  <strong>Habitaciones Ocupadas:</strong> {statistics.occupiedRooms}
                </Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="body1">
                  <strong>Habitaciones Disponibles:</strong> {statistics.totalRooms - statistics.occupiedRooms}
                </Typography>
              </Grid>
              <Grid size={12}>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" color="textSecondary">
                    Tasa de ocupación: {statistics.occupancyRate.toFixed(2)}%
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Card>
        )}

        {reportType === 'revenue' && (
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Análisis de Ingresos
            </Typography>
            <Grid container spacing={2}>
              <Grid size={6}>
                <Typography variant="body1">
                  <strong>Ingresos Totales:</strong> {formatCurrency(statistics.totalRevenue)}
                </Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="body1">
                  <strong>Valor Promedio por Reserva:</strong> {formatCurrency(statistics.averageBookingValue)}
                </Typography>
              </Grid>
            </Grid>
          </Card>
        )}

        {reportType === 'payments' && (
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Estado de Pagos
            </Typography>
            <Grid container spacing={2}>
              <Grid size={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Chip 
                    label={`${statistics.completedPayments} Completados`} 
                    color="success" 
                    sx={{ mb: 1 }}
                  />
                </Box>
              </Grid>
              <Grid size={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Chip 
                    label={`${statistics.pendingPayments} Pendientes`} 
                    color="warning" 
                    sx={{ mb: 1 }}
                  />
                </Box>
              </Grid>
              <Grid size={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" color="textSecondary">
                    Total: {statistics.completedPayments + statistics.pendingPayments}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Card>
        )}
      </Box>
    </Paper>
  );
};

export default ReportsChart;
