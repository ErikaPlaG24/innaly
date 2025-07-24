

"use client";
import React from 'react';
import Header from '@/components/Home/Header';
import Footer from '@/components/Home/Footer';

export default function ReportsPage() {
  const [date, setDate] = React.useState('2024-09-02');
  const [type, setType] = React.useState('Ocupación');
  // Datos simulados para el gráfico
  const chartData = [20, 55, 40, 80, 100, 70, 55];
  const chartLabels = ['1 mar', '7 mar', '13 mar', '19 mar', '25 mar'];
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex flex-1 min-h-screen">
        {/* Sidebar */}
        <aside className="w-64 bg-white border border-blue-400 rounded-l-2xl flex flex-col py-6 px-4 mr-8 shadow-md">
          <div className="text-2xl font-bold mb-6 text-center border-b-4 border-blue-400 pb-2">Innaly</div>
          <nav className="flex flex-col gap-2 text-lg">
            <a className="px-2 py-1 rounded hover:bg-blue-100 transition cursor-pointer">Reservas</a>
            <a className="px-2 py-1 rounded hover:bg-blue-100 transition cursor-pointer">Habitaciones</a>
            <a className="px-2 py-1 rounded hover:bg-blue-100 transition cursor-pointer">Pagos</a>
            <a className="px-2 py-1 rounded hover:bg-blue-100 transition cursor-pointer">Mantenimiento</a>
            <a className="px-2 py-1 rounded font-bold underline text-blue-900 bg-blue-50 border-l-4 border-blue-400">Reportes</a>
            <a className="px-2 py-1 rounded hover:bg-blue-100 transition cursor-pointer">Staff</a>
          </nav>
        </aside>
        {/* Main panel */}
        <section className="flex-1 flex flex-col py-10 px-4">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-blue-900">Panel de reportes</h1>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-base font-semibold shadow transition ml-4" style={{boxShadow:'2px 2px 0 #b3c6e0'}}>Exportar</button>
          </div>
          <div className="flex gap-4 mb-6">
            <select value={type} onChange={e => setType(e.target.value)} className="border border-blue-400 rounded px-4 py-2 text-base shadow focus:outline-none">
              <option value="Ocupación">Tipo de reporte</option>
              <option value="Ingresos">Ingresos</option>
              <option value="Pagos">Pagos</option>
            </select>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="border border-blue-400 rounded px-4 py-2 text-base shadow focus:outline-none" />
          </div>
          {/* Gráfico simulado */}
          <div className="bg-white rounded-xl border border-blue-200 shadow p-4 w-full max-w-xl">
            <svg viewBox="0 0 400 150" width="100%" height="120">
              <polyline
                fill="none"
                stroke="#1976d2"
                strokeWidth="3"
                points="0,100 80,40 160,60 240,20 320,10 400,50"
              />
              {/* Ejes y labels */}
              <text x="0" y="140" fontSize="14" fill="#444">1 mar</text>
              <text x="80" y="140" fontSize="14" fill="#444">7 mar</text>
              <text x="160" y="140" fontSize="14" fill="#444">13 mar</text>
              <text x="240" y="140" fontSize="14" fill="#444">19 mar</text>
              <text x="320" y="140" fontSize="14" fill="#444">25 mar</text>
              <line x1="0" y1="100" x2="400" y2="100" stroke="#bbb" strokeDasharray="2 2" />
              <line x1="0" y1="50" x2="400" y2="50" stroke="#bbb" strokeDasharray="2 2" />
              <line x1="0" y1="0" x2="400" y2="0" stroke="#bbb" strokeDasharray="2 2" />
              <text x="0" y="20" fontSize="14" fill="#444">100</text>
              <text x="0" y="70" fontSize="14" fill="#444">50</text>
              <text x="0" y="120" fontSize="14" fill="#444">0</text>
            </svg>
          </div>
        </section>
      </div>
    </main>
  );
}
