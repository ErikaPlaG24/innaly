'use client';

import React from 'react';
import {
  Paper, 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent,
  CircularProgress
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
}

const ReportsChart: React.FC<ReportsChartProps> = ({
  reportType,
  startDate,
  endDate
}) => {
  // Obtener datos según el tipo de reporte
  const { data: occupancyData, isLoading: occupancyLoading } = useGetOccupancyReportQuery(
    { startDate, endDate },
    { skip: reportType !== 'occupancy' }
  );
  
  const { data: revenueData, isLoading: revenueLoading } = useGetRevenueReportQuery(
    { startDate, endDate },
    { skip: reportType !== 'revenue' }
  );
  
  const { data: bookingsData, isLoading: bookingsLoading } = useGetBookingsReportQuery(
    { startDate, endDate },
    { skip: reportType !== 'bookings' }
  );
  
  const { data: roomsData, isLoading: roomsLoading } = useGetRoomsReportQuery(
    undefined,
    { skip: reportType !== 'rooms' }
  );

  const isLoading = occupancyLoading || revenueLoading || bookingsLoading || roomsLoading;

  // Configuraciones de colores
  const colors = {
    primary: '#2196f3',
    success: '#4caf50',
    warning: '#ff9800',
    error: '#f44336',
    info: '#00bcd4'
  };

  const renderOccupancyChart = () => {
    if (!occupancyData?.data) return null;

    const { total_rooms, occupancy_data } = occupancyData.data;
    
    const chartData = {
      labels: occupancy_data.map((item: any) => 
        new Date(item.date).toLocaleDateString('es-ES', { 
          month: 'short', 
          day: 'numeric' 
        })
      ),
      datasets: [
        {
          label: 'Habitaciones Ocupadas',
          data: occupancy_data.map((item: any) => item.occupied_rooms),
          borderColor: colors.primary,
          backgroundColor: colors.primary + '20',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Capacidad Total',
          data: occupancy_data.map(() => total_rooms),
          borderColor: colors.warning,
          backgroundColor: colors.warning + '20',
          borderDash: [5, 5],
          fill: false,
        }
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top' as const,
        },
        title: {
          display: true,
          text: 'Ocupación de Habitaciones'
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: total_rooms + 2,
        },
      },
    };

    const totalOccupied = occupancy_data.reduce((sum: number, item: any) => sum + item.occupied_rooms, 0);
    const averageOccupancy = occupancy_data.length > 0 ? (totalOccupied / occupancy_data.length / total_rooms * 100).toFixed(1) : 0;

    return (
      <Box>
        {/* Estadísticas arriba del gráfico */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.primary + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Hotel sx={{ fontSize: 35, color: colors.primary, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.primary }}>
                  {totalOccupied}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Reservas
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.success + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <EventAvailable sx={{ fontSize: 35, color: colors.success, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.success }}>
                  {averageOccupancy}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Ocupación Promedio
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
        {/* Gráfico ocupando todo el ancho */}
        <Paper sx={{ p: 3, borderRadius: 3, height: '500px' }}>
          <Line data={chartData} options={{...options, maintainAspectRatio: false}} />
        </Paper>
      </Box>
    );
  };

  const renderRevenueChart = () => {
    if (!revenueData?.data) return null;

    const { total_revenue, revenue_data } = revenueData.data;
    
    const chartData = {
      labels: revenue_data.map((item: any) => 
        new Date(item.date).toLocaleDateString('es-ES', { 
          month: 'short', 
          day: 'numeric' 
        })
      ),
      datasets: [
        {
          label: 'Ingresos Diarios ($)',
          data: revenue_data.map((item: any) => parseFloat(item.daily_revenue)),
          backgroundColor: colors.success,
          borderColor: colors.success,
          borderWidth: 2,
        }
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top' as const,
        },
        title: {
          display: true,
          text: 'Ingresos por Día'
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value: any) {
              return '$' + value.toFixed(2);
            }
          }
        },
      },
    };

    const averageDaily = revenue_data.length > 0 ? (total_revenue / revenue_data.length).toFixed(2) : 0;

    return (
      <Box>
        {/* Estadísticas arriba del gráfico */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.success + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <AttachMoney sx={{ fontSize: 35, color: colors.success, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.success }}>
                  ${total_revenue.toFixed(0)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Ingresos Totales
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.info + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Payment sx={{ fontSize: 35, color: colors.info, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.info }}>
                  ${averageDaily}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Promedio Diario
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
        {/* Gráfico ocupando todo el ancho */}
        <Paper sx={{ p: 3, borderRadius: 3, height: '500px' }}>
          <Bar data={chartData} options={{...options, maintainAspectRatio: false}} />
        </Paper>
      </Box>
    );
  };

  const renderBookingsChart = () => {
    if (!bookingsData?.data) return null;

    const { bookings_data, total_bookings, total_confirmed, total_cancelled } = bookingsData.data;
    
    const chartData = {
      labels: bookings_data.map((item: any) => 
        new Date(item.date).toLocaleDateString('es-ES', { 
          month: 'short', 
          day: 'numeric' 
        })
      ),
      datasets: [
        {
          label: 'Reservas Confirmadas',
          data: bookings_data.map((item: any) => item.confirmed_bookings),
          backgroundColor: colors.success,
        },
        {
          label: 'Reservas Canceladas',
          data: bookings_data.map((item: any) => item.cancelled_bookings),
          backgroundColor: colors.error,
        }
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top' as const,
        },
        title: {
          display: true,
          text: 'Reservas por Día'
        },
      },
      scales: {
        x: {
          stacked: true,
        },
        y: {
          stacked: true,
          beginAtZero: true,
        },
      },
    };

    const confirmationRate = total_bookings > 0 ? ((total_confirmed / total_bookings) * 100).toFixed(1) : 0;

    return (
      <Box>
        {/* Estadísticas arriba del gráfico */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.primary + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <EventAvailable sx={{ fontSize: 35, color: colors.primary, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.primary }}>
                  {total_bookings}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Reservas
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.success + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.success }}>
                  {confirmationRate}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Tasa de Confirmación
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
        {/* Gráfico ocupando todo el ancho */}
        <Paper sx={{ p: 3, borderRadius: 3, height: '500px' }}>
          <Bar data={chartData} options={{...options, maintainAspectRatio: false}} />
        </Paper>
      </Box>
    );
  };

  const renderRoomsChart = () => {
    if (!roomsData?.data) return null;

    const { general_stats } = roomsData.data;
    
    const chartData = {
      labels: ['Limpias', 'Sucias', 'Mantenimiento'],
      datasets: [
        {
          data: [
            general_stats.clean_rooms,
            general_stats.dirty_rooms,
            general_stats.maintenance_rooms
          ],
          backgroundColor: [
            colors.success,
            colors.warning,
            colors.error
          ],
          borderWidth: 0,
        },
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom' as const,
        },
        title: {
          display: true,
          text: 'Estado de Habitaciones'
        },
      },
    };

    const availabilityRate = general_stats.total_rooms > 0 ? 
      ((general_stats.available_rooms / general_stats.total_rooms) * 100).toFixed(1) : 0;

    return (
      <Box>
        {/* Estadísticas arriba del gráfico */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.primary + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Hotel sx={{ fontSize: 35, color: colors.primary, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.primary }}>
                  {general_stats.total_rooms}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Habitaciones
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={6}>
            <Card sx={{ borderRadius: 3, bgcolor: colors.success + '10' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: colors.success }}>
                  {availabilityRate}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Disponibilidad
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
        {/* Gráfico ocupando todo el ancho */}
        <Paper sx={{ p: 3, borderRadius: 3, textAlign: 'center', height: '500px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Doughnut data={chartData} options={{...options, maintainAspectRatio: false}} />
        </Paper>
      </Box>
    );
  };

  if (isLoading) {
    return (
      <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3, minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <CircularProgress size={60} />
        <Typography sx={{ mt: 3, fontSize: '1.2rem' }}>Cargando reporte...</Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Paper sx={{ p: 4, borderRadius: 3, minHeight: '650px' }}>
        {reportType === 'occupancy' && renderOccupancyChart()}
        {reportType === 'revenue' && renderRevenueChart()}
        {reportType === 'bookings' && renderBookingsChart()}
        {reportType === 'rooms' && renderRoomsChart()}
      </Paper>
    </Box>
  );
};

export default ReportsChart;
