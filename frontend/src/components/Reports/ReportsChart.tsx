'use client';

import React from 'react';
import { Paper, Box } from '@mui/material';

const ReportsChart: React.FC = () => {
  // Simulando datos del gráfico
  const chartData = [
    { x: 50, y: 150 },
    { x: 150, y: 100 },
    { x: 250, y: 180 },
    { x: 350, y: 120 },
    { x: 450, y: 200 },
    { x: 550, y: 140 },
    { x: 650, y: 160 }
  ];

  // Crear path para la curva SVG
  const createPath = (points: { x: number; y: number }[]) => {
    let path = `M ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      const prevPoint = points[i - 1];
      const currentPoint = points[i];
      const controlPoint1X = prevPoint.x + (currentPoint.x - prevPoint.x) / 3;
      const controlPoint1Y = prevPoint.y;
      const controlPoint2X = currentPoint.x - (currentPoint.x - prevPoint.x) / 3;
      const controlPoint2Y = currentPoint.y;
      
      path += ` C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${currentPoint.x} ${currentPoint.y}`;
    }
    
    return path;
  };

  const pathData = createPath(chartData);

  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 3,
        height: 400,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Box sx={{ flex: 1, position: 'relative', mt: 2 }}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 700 250"
          style={{ overflow: 'visible' }}
        >
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="50" height="25" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 25" fill="none" stroke="#f0f0f0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Y-axis labels */}
          <text x="20" y="30" fontSize="12" fill="#666" textAnchor="middle">100</text>
          <text x="20" y="105" fontSize="12" fill="#666" textAnchor="middle">50</text>
          <text x="20" y="180" fontSize="12" fill="#666" textAnchor="middle">0</text>
          
          {/* Chart line */}
          <path
            d={pathData}
            fill="none"
            stroke="#2196f3"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Data points */}
          {chartData.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#2196f3"
              stroke="#fff"
              strokeWidth="2"
            />
          ))}
          
          {/* X-axis labels */}
          <text x="80" y="240" fontSize="12" fill="#666" textAnchor="middle">1 mar</text>
          <text x="180" y="240" fontSize="12" fill="#666" textAnchor="middle">7 mar</text>
          <text x="280" y="240" fontSize="12" fill="#666" textAnchor="middle">13 mar</text>
          <text x="380" y="240" fontSize="12" fill="#666" textAnchor="middle">19 mar</text>
          <text x="480" y="240" fontSize="12" fill="#666" textAnchor="middle">25 mar</text>
        </svg>
      </Box>
    </Paper>
  );
};

export default ReportsChart;
