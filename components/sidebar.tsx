"use client";

import Link from "next/link";

export default function Sidebar() {

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-5">

      <div className="text-2xl font-bold mb-10">
        Pizza House
      </div>

      <nav className="space-y-2">

        <Link
          href="/dashboard"
          className="block px-4 py-3 rounded-lg hover:bg-red-600"
        >
          Dashboard
        </Link>

        <Link
          href="/pizzas"
          className="block px-4 py-3 rounded-lg hover:bg-red-600"
        >
        Pizzas
        </Link>

        <Link
          href="/pedidos"
          className="block px-4 py-3 rounded-lg hover:bg-red-600"
        >
          Pedidos
        </Link>

        <Link
          href="/clientes"
          className="block px-4 py-3 rounded-lg hover:bg-red-600"
        >
          Clientes
        </Link>

        <Link
          href="/"
          className="block px-4 py-3 rounded-lg hover:bg-red-600"
        >
        Página principal
        </Link>

      </nav>

    </aside>
  );
}