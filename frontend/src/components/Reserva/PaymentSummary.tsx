'use client'
import { Box, Typography, Paper } from '@mui/material';

interface PaymentItem {
  description: string;
  amount: number;
}

interface PaymentSummaryProps {
  items: PaymentItem[];
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  cancellationPolicy: string;
}

export default function PaymentSummary({ 
  items, 
  total, 
  paymentMethod, 
  paymentStatus, 
  cancellationPolicy 
}: PaymentSummaryProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
        Resumen de pago
      </Typography>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: '12px',
          border: '1px solid #e0e0e0'
        }}
      >
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4
        }}>
          {/* Payment Breakdown */}
          <Box>
            {items.map((item, index) => (
              <Box 
                key={index}
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  mb: 1,
                  py: 1,
                  backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'transparent',
                  px: 1,
                  borderRadius: '4px'
                }}
              >
                <Typography variant="body2">
                  {item.description}
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  ${item.amount.toFixed(2)}
                </Typography>
              </Box>
            ))}
            
            <Box 
              sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mt: 2,
                pt: 2,
                borderTop: '2px solid #333'
              }}
            >
              <Typography variant="h6" fontWeight={700}>
                Total
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                ${total.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          {/* Payment Details */}
          <Box>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Método de pago
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {paymentMethod}
              </Typography>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Pago realizado
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {paymentStatus}
              </Typography>
            </Box>

            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Política de cancelación
              </Typography>
              <Typography variant="body2">
                {cancellationPolicy}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
