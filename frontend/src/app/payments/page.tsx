

"use client";
import React from 'react';
import Header from '@/components/Home/Header';
import Footer from '@/components/Home/Footer';

export default function PaymentsPage() {
  const payments = [
    { estado: 'Pendiente', monto: 2500, metodo: 'Tarjeta de crédito', reserva: 'TR-872350' },
    { estado: 'Completado', monto: 1777, metodo: 'PayPal', reserva: 'TR-102034' },
    { estado: 'Reembolsado', monto: 580, metodo: 'PayPal', reserva: 'TR-872350' },
  ];
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center py-10 px-2 w-full">
        <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow border border-blue-200 p-8 overflow-x-auto">
          <h1 className="text-3xl font-bold text-center mb-6 text-blue-900">Lista de pagos</h1>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-blue-300 rounded">
              <thead>
                <tr className="bg-blue-100 text-blue-900">
                  <th className="px-4 py-2 text-left">Estado</th>
                  <th className="px-4 py-2 text-left">Monto</th>
                  <th className="px-4 py-2 text-left">Método</th>
                  <th className="px-4 py-2 text-left">Reserva asociada</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p, idx) => (
                  <tr key={p.reserva + p.monto} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                    <td className="px-4 py-2 text-blue-900 font-semibold">{p.estado}</td>
                    <td className="px-4 py-2 text-blue-800 font-mono">${p.monto.toLocaleString()}</td>
                    <td className="px-4 py-2 text-blue-800">{p.metodo}</td>
                    <td className="px-4 py-2 text-blue-800">{p.reserva}</td>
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
