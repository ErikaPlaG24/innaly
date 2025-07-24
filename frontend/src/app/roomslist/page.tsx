"use client";
import React from 'react';
import Header from '@/components/Home/Header';
import Footer from '@/components/Home/Footer';

export default function RoomsListPage() {
  const rooms = [
    { numero: 580, tipo: 'Indivuudal', estado: 'Available' },
    { numero: 777, tipo: 'Doble', estado: 'Maintenance' },
    { numero: 610, tipo: 'Suite', estado: 'Cleaning' },
  ];

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center py-10 px-2">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-900">Lista de Habitaciones</h1>
        <div className="w-full max-w-xl mx-auto mb-6">
          <table className="min-w-full border border-blue-800 rounded">
            <thead>
              <tr className="bg-blue-200 text-blue-900">
                <th className="px-4 py-2 text-left border border-blue-800">Numero</th>
                <th className="px-4 py-2 text-left border border-blue-800">Tipo</th>
                <th className="px-4 py-2 text-left border border-blue-800">Estado actual</th>
                <th className="px-4 py-2 text-center border border-blue-800">Action</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room, idx) => (
                <tr key={room.numero} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                  <td className="px-4 py-2 border border-blue-800 font-mono text-blue-900">{room.numero}</td>
                  <td className="px-4 py-2 border border-blue-800 text-blue-900">{room.tipo}</td>
                  <td className="px-4 py-2 border border-blue-800 text-blue-900">{room.estado}</td>
                  <td className="px-4 py-2 border border-blue-800 text-center">
                    {room.estado === 'Maintenance' ? (
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold">Marcar mantenimiento</button>
                    ) : (
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold">Ver detalles</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg text-base font-semibold shadow transition" style={{boxShadow:'2px 2px 0 #b3c6e0'}}>Agregar habitación</button>
      </div>
      <Footer />
    </main>
  );
}
