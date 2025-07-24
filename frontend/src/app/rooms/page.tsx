"use client";
import React from 'react';

export default function RoomDetailPage() {
  // Mock data
  const habitacion = {
    codigo: 'RM-DELUXE-302',
    tipo: 'Deluxe',
    numero: '302',
    piso: 3,
    estado: 'Ocupada',
    huesped: 'María González',
    fechas: '20 Nov - 25 Nov 2023 (5 noches)',
    checkin: '20 Nov 2023',
    checkout: '25 Nov 2023',
    limpieza: 'Programada',
    notas: 'Vista al mar, balcón privado',
  };
  const items = [
    { descripcion: 'Alojamiento Deluxe - 5 noches', cantidad: 1, precio: 180, subtotal: 900 },
    { descripcion: 'Impuestos (12%)', cantidad: 1, precio: 108, subtotal: 108 },
    { descripcion: 'Cargo por servicio', cantidad: 1, precio: 45, subtotal: 45 },
    { descripcion: 'Desayuno buffet (2 personas x 5 días)', cantidad: 10, precio: 15, subtotal: 150 },
  ];
  const subtotal = 1050;
  const impuestos = 126;
  const descuento = -123;
  const total = 1053;

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-2">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Detalle de habitación</h1>
        <div className="text-gray-700 mb-6">Habitación <span className="font-mono font-bold">#{habitacion.codigo}</span></div>

        {/* Información de la reserva */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 21h8"/><circle cx="12" cy="12" r="3"/></svg>
            <span className="font-semibold text-blue-900">Información de la habitación</span>
          </div>
          <div className="bg-white rounded-xl border border-blue-100 shadow p-4 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-gray-500">Código</div>
              <div className="font-mono font-bold">{habitacion.codigo}</div>
            </div>
            <div>
              <div className="text-gray-500">Tipo</div>
              <div className="font-bold">{habitacion.tipo}</div>
            </div>
            <div>
              <div className="text-gray-500">Número</div>
              <div className="font-bold">{habitacion.numero}</div>
            </div>
            <div>
              <div className="text-gray-500">Piso</div>
              <div className="font-bold">{habitacion.piso}</div>
            </div>
            <div>
              <div className="text-gray-500">Estado</div>
              <div className="font-bold">{habitacion.estado}</div>
            </div>
            <div>
              <div className="text-gray-500">Huésped</div>
              <div className="font-bold">{habitacion.huesped}</div>
            </div>
            <div>
              <div className="text-gray-500">Fechas</div>
              <div className="font-bold">{habitacion.fechas}</div>
            </div>
            <div>
              <div className="text-gray-500">Notas</div>
              <div className="font-bold">{habitacion.notas}</div>
            </div>
          </div>
        </section>

        {/* Detalle de limpieza */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            <span className="font-semibold text-blue-900">Detalle de limpieza</span>
          </div>
          <div className="bg-white rounded-xl border border-blue-100 shadow p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-500">Estado limpieza</div>
              <div className="font-bold">{habitacion.limpieza}</div>
            </div>
            <div>
              <div className="text-gray-500">Check-in</div>
              <div className="font-bold">{habitacion.checkin}</div>
            </div>
            <div>
              <div className="text-gray-500">Check-out</div>
              <div className="font-bold">{habitacion.checkout}</div>
            </div>
          </div>
        </section>

        {/* Items facturados */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            <span className="font-semibold text-blue-900">Items facturados</span>
          </div>
          <div className="bg-white rounded-xl border border-blue-100 shadow p-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-blue-100 text-blue-900">
                  <th className="px-4 py-2 text-left">DESCRIPCIÓN</th>
                  <th className="px-4 py-2 text-center">CANTIDAD</th>
                  <th className="px-4 py-2 text-right">PRECIO UNITARIO</th>
                  <th className="px-4 py-2 text-right">SUBTOTAL</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={item.descripcion} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                    <td className="px-4 py-2 text-gray-900">{item.descripcion}</td>
                    <td className="px-4 py-2 text-center">{item.cantidad}</td>
                    <td className="px-4 py-2 text-right">${item.precio.toFixed(2)}</td>
                    <td className="px-4 py-2 text-right font-semibold">${item.subtotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-col items-end mt-4 gap-1 text-sm">
              <div className="flex gap-8">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex gap-8">
                <span className="text-gray-600">Impuestos:</span>
                <span className="font-semibold">${impuestos.toFixed(2)}</span>
              </div>
              <div className="flex gap-8">
                <span className="text-gray-600">Descuento:</span>
                <span className="font-semibold text-red-600">${descuento.toFixed(2)}</span>
              </div>
              <div className="flex gap-8 text-lg mt-2">
                <span className="font-bold text-blue-900">Total:</span>
                <span className="font-bold text-blue-900">${total.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
