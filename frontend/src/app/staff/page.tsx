"use client";
import React, { useState } from 'react';
import Header from '@/components/Home/Header';
import Footer from '@/components/Home/Footer';

export default function StaffPage() {
  const [search, setSearch] = useState('');
  const [checked, setChecked] = useState<{[id:string]:boolean}>({ EMP002: true, EMP004: true });
  const empleados = [
    { id: 'EMP001', nombre: 'Juan Pérez', puesto: 'Recepcionista', contacto: '+51 987 654 322' },
    { id: 'EMP002', nombre: 'María Gómez', puesto: 'Recepcionista', contacto: '+51 987 654 322' },
    { id: 'EMP003', nombre: 'Carlos Sánchez', puesto: 'Gerente', contacto: '+51 987 654 322' },
    { id: 'EMP004', nombre: 'Laura Ramírez', puesto: 'Admin', contacto: '+51 987 654 322' },
  ];
  const filtered = empleados.filter(e =>
    e.nombre.toLowerCase().includes(search.toLowerCase()) ||
    e.id.toLowerCase().includes(search.toLowerCase()) ||
    e.puesto.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center py-10 px-2 w-full">
        <div className="w-full max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-gray-900">Gestión de personal</h1>
            <button className="bg-blue-200 hover:bg-blue-300 text-blue-900 px-4 py-2 rounded font-semibold text-sm shadow transition">Nuevo empleado</button>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <input
              type="text"
              placeholder="Buscar empleado"
              className="flex-1 px-3 py-1 border border-gray-300 rounded focus:outline-none"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="p-2 text-gray-500 hover:text-blue-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </button>
            <button className="p-2 text-gray-500 hover:text-blue-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-blue-800 rounded">
              <thead>
                <tr className="bg-blue-200 text-blue-900">
                  <th className="px-4 py-2 border border-blue-800"></th>
                  <th className="px-4 py-2 border border-blue-800 text-left">ID</th>
                  <th className="px-4 py-2 border border-blue-800 text-left">Empleado</th>
                  <th className="px-4 py-2 border border-blue-800 text-left">Puesto</th>
                  <th className="px-4 py-2 border border-blue-800 text-left">Contacto</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e, idx) => (
                  <tr key={e.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                    <td className="px-4 py-2 border border-blue-800 text-center">
                      <input
                        type="checkbox"
                        checked={!!checked[e.id]}
                        onChange={() => setChecked(c => ({ ...c, [e.id]: !c[e.id] }))}
                        className="w-5 h-5 accent-blue-600"
                      />
                    </td>
                    <td className="px-4 py-2 border border-blue-800 font-mono text-blue-900">{e.id}</td>
                    <td className="px-4 py-2 border border-blue-800 text-blue-900">{e.nombre}</td>
                    <td className="px-4 py-2 border border-blue-800 text-blue-900">{e.puesto}</td>
                    <td className="px-4 py-2 border border-blue-800 text-blue-900">{e.contacto}</td>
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
