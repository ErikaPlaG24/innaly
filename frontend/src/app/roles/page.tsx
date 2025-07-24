
"use client";
import React from 'react';
import Header from '@/components/Home/Header';
import Footer from '@/components/Home/Footer';

export default function RolesPage() {
  // Datos de roles y permisos para la tabla
  type PermKey = 'ver' | 'crear' | 'editar' | 'eliminar';
  const permisosKeys: PermKey[] = ['ver', 'crear', 'editar', 'eliminar'];
  const roles: { nombre: string; permisos: Record<PermKey, boolean> }[] = [
    {
      nombre: 'Admin',
      permisos: { ver: true, crear: true, editar: true, eliminar: true },
    },
    {
      nombre: 'Recepcionista',
      permisos: { ver: true, crear: true, editar: true, eliminar: false },
    },
  ];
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
            <a className="px-2 py-1 rounded hover:bg-blue-100 transition cursor-pointer">Reportes</a>
            <a className="px-2 py-1 rounded font-bold underline text-blue-900 bg-blue-50 border-l-4 border-blue-400">Staff</a>
          </nav>
        </aside>
        {/* Main panel */}
        <section className="flex-1 flex flex-col py-10 px-4">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">Asignación de roles<br />y permisos</h1>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-base font-semibold shadow transition mb-4" style={{boxShadow:'2px 2px 0 #b3c6e0'}}>Crear Rol</button>
          <div className="w-full max-w-2xl">
            <table className="min-w-full border border-blue-800 rounded">
              <thead>
                <tr className="bg-blue-200 text-blue-900">
                  <th className="px-4 py-2 text-left border border-blue-800">Rol</th>
                  <th className="px-4 py-2 text-center border border-blue-800">Ver</th>
                  <th className="px-4 py-2 text-center border border-blue-800">Crear</th>
                  <th className="px-4 py-2 text-center border border-blue-800">Editar</th>
                  <th className="px-4 py-2 text-center border border-blue-800">Eliminar</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((rol, idx) => (
                  <tr key={rol.nombre} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                    <td className="px-4 py-2 border border-blue-800 font-semibold text-blue-900">{rol.nombre}</td>
                    {permisosKeys.map((perm) => (
                      <td key={perm} className="px-4 py-2 border border-blue-800 text-center">
                        {rol.permisos[perm] ? (
                          <svg className="w-6 h-6 mx-auto text-green-600" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
                        ) : (
                          <svg className="w-6 h-6 mx-auto text-gray-400" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
                        )}
                      </td>
                    ))}
                    <td className="px-4 py-2 border border-blue-800 text-center">
                      <button className="hover:scale-110 transition">
                        <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18L18 6" /></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
