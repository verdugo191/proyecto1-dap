"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-red-600 text-white px-8 py-4 flex justify-between items-center shadow-md">

      {/* LOGO */}
      <Link
        href="/"
        className="text-2xl font-bold hover:text-yellow-300 transition"
      >
         Pizza House
      </Link>

      {/* MENÚ */}
      <div className="flex items-center gap-6">

        <Link
          href="/"
          className="hover:text-yellow-300 transition"
        >
          Inicio
        </Link>

        <Link
          href="/pizzas"
          className="hover:text-yellow-300 transition"
        >
          Menú
        </Link>

        <Link
          href="/pedidos"
          className="hover:text-yellow-300 transition"
        >
          Pedidos
        </Link>

        <Link
          href="/login"
          className="hover:text-yellow-300 transition"
        >
          Iniciar sesión
        </Link>

        <Link
          href="/register"
          className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-100 transition"
        >
          Registrarse
        </Link>

      </div>

    </nav>
  );
}