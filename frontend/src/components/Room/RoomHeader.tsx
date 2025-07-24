'use client'
import { Box, Typography, Button } from '@mui/material';
import { Edit as EditIcon } from '@mui/icons-material';

interface RoomHeaderProps {
  roomName: string;
  onEdit?: () => void;
}

export default function RoomHeader({ roomName, onEdit }: RoomHeaderProps) {
  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      mb: 4 
    }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#333' }}>
        {roomName}
      </Typography>
      <Button
        variant="contained"
        startIcon={<EditIcon />}
        onClick={onEdit}
        sx={{
          backgroundColor: '#2196f3',
          borderRadius: '12px',
          px: 3,
          py: 1,
          textTransform: 'none',
          fontWeight: 600
        }}
      >
        Editar
      </Button>
    </Box>
  );
}
