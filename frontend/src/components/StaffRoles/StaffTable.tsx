'use client';

import React, { useState } from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Chip
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';

interface Employee {
  id: string;
  nombre: string;
  puesto: string;
  contacto: string;
}

interface StaffTableProps {
  employees: Employee[];
}

const StaffTable: React.FC<StaffTableProps> = ({ employees }) => {
  const [search, setSearch] = useState('');
  const [checked, setChecked] = useState<{[id: string]: boolean}>({ 
    EMP002: true, 
    EMP004: true 
  });

  const filteredEmployees = employees.filter(e =>
    e.nombre.toLowerCase().includes(search.toLowerCase()) ||
    e.id.toLowerCase().includes(search.toLowerCase()) ||
    e.puesto.toLowerCase().includes(search.toLowerCase())
  );

  const handleCheckChange = (id: string) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getRoleColor = (puesto: string) => {
    switch (puesto) {
      case 'Gerente':
        return { backgroundColor: '#2196f3', color: 'white' };
      case 'Admin':
        return { backgroundColor: '#ff9800', color: 'white' };
      case 'Recepcionista':
        return { backgroundColor: '#4caf50', color: 'white' };
      default:
        return { backgroundColor: '#9e9e9e', color: 'white' };
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
        <TextField
          fullWidth
          placeholder="Buscar empleado"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#2196f3' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
            },
          }}
        />
        <IconButton sx={{ color: '#2196f3' }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#e3f2fd' }}>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  ID
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Empleado
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Puesto
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Contacto
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }} align="center">
                  Acciones
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmployees.map((employee, index) => (
                <TableRow
                  key={employee.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                    '&:hover': {
                      backgroundColor: '#e3f2fd'
                    }
                  }}
                >
                  <TableCell>
                    <Checkbox
                      checked={checked[employee.id] || false}
                      onChange={() => handleCheckChange(employee.id)}
                      sx={{
                        color: '#2196f3',
                        '&.Mui-checked': {
                          color: '#2196f3'
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', color: '#1976d2', fontWeight: 'bold' }}>
                    {employee.id}
                  </TableCell>
                  <TableCell sx={{ color: '#333' }}>
                    {employee.nombre}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={employee.puesto}
                      size="small"
                      sx={getRoleColor(employee.puesto)}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#666' }}>
                    {employee.contacto}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      sx={{
                        color: '#2196f3',
                        '&:hover': {
                          backgroundColor: '#e3f2fd'
                        }
                      }}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default StaffTable;
