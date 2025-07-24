

"use client";
import React from 'react';
import Header from '@/components/Home/Header';
import Footer from '@/components/Home/Footer';

export default function BookingsPage() {
  const bookings = [
    { id: 558, huesped: 'Juan Pérez', fecha: '25/06/2025', estado: 'Pendiente' },
    { id: 580, huesped: 'María López', fecha: '25/06/2025', estado: 'Confirmada' },
    { id: 777, huesped: 'Laura Torres', fecha: '25/06/2025', estado: 'Cancelada' },
  ];
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('Todos');
  const filtered = bookings.filter(b =>
    (filter === 'Todos' || b.estado === filter) &&
    (b.huesped.toLowerCase().includes(search.toLowerCase()) || b.id.toString().includes(search))
  );
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center py-10 px-2 w-full">
        <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow border border-blue-200 p-8 overflow-x-auto">
          <h1 className="text-3xl font-bold text-center mb-6 text-blue-900">Lista de reservas</h1>
          <div className="flex flex-wrap gap-3 mb-4 justify-center">
            {['Pendiente', 'Confirmada', 'Cancelada'].map(f => (
              <button
                key={f}
                className={`px-4 py-1 rounded-full text-sm font-semibold border transition focus:outline-none ${filter === f ? 'bg-blue-500 text-white border-blue-600' : 'bg-blue-100 text-blue-700 border-blue-300 hover:bg-blue-200'}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Buscar por huésped o ID"
            className="w-full mb-4 px-4 py-2 border border-blue-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="overflow-x-auto">
            <table className="min-w-full border border-blue-300 rounded">
              <thead>
                <tr className="bg-blue-100 text-blue-900">
                  <th className="px-4 py-2 text-left">ID del huésped</th>
                  <th className="px-4 py-2 text-left">Huésped</th>
                  <th className="px-4 py-2 text-left">Fecha</th>
                  <th className="px-4 py-2 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b, idx) => (
                  <tr key={b.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                    <td className="px-4 py-2 font-mono text-blue-800 font-semibold">{b.id}</td>
                    <td className="px-4 py-2 text-blue-900">{b.huesped}</td>
                    <td className="px-4 py-2 text-blue-800">{b.fecha}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold">Ver</button>
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold">Modificar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
