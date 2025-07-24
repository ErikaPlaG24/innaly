export default function PaymentDetailPage() {
  // Mock data de ejemplo
  const pago = {
    id: 'PG-20250723-001',
    estado: 'Completado',
    fecha: '2025-07-23',
    monto: 2500.00,
    metodo: 'Tarjeta de crédito',
    reserva: 'RSV-1001',
    huesped: 'Juan Pérez',
    habitacion: '201',
    descripcion: 'Pago de reserva por 3 noches',
    transaccion: 'TXN-987654321',
  };

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Detalle de Pago</h1>
      <section className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">ID Pago:</span>
          <span className="font-mono text-gray-700">{pago.id}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Estado:</span>
          <span className={`px-2 py-1 rounded text-xs font-semibold ${pago.estado === 'Completado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{pago.estado}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Fecha:</span>
          <span>{pago.fecha}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Monto:</span>
          <span className="text-lg font-bold text-blue-700">${pago.monto.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Método de pago:</span>
          <span>{pago.metodo}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Reserva:</span>
          <span className="font-mono">{pago.reserva}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Huésped:</span>
          <span>{pago.huesped}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Habitación:</span>
          <span>{pago.habitacion}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Transacción:</span>
          <span className="font-mono">{pago.transaccion}</span>
        </div>
        <div className="mb-4">
          <span className="text-sm text-gray-500 block mb-1">Descripción:</span>
          <span>{pago.descripcion}</span>
        </div>
        <div className="flex gap-3 mt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">Descargar Recibo</button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded transition">Ver Reserva</button>
        </div>
      </section>
    </main>
  );
}
