"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-orange-50">

      {/* NAVBAR */}
      <nav className="bg-red-600 text-white px-8 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Pizza House
        </h1>

        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:text-yellow-300">
            Inicio
          </Link>

          <Link href="/login" className="hover:text-yellow-300">
            Iniciar sesión
          </Link>

          <Link
            href="/register"
            className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold"
          >
            Registrarse
          </Link>
        </div>

      </nav>

      {/* HERO */}
      <section className="min-h-[550px] flex items-center justify-center">

        <div className="text-center max-w-3xl px-6">

          <p className="text-red-600 font-bold text-lg mb-3">
            LA MEJOR PIZZA DE LA CIUDAD
          </p>

          <h2 className="text-6xl font-bold text-gray-900 mb-6">
            Pizza House 
          </h2>

          <p className="text-gray-600 text-xl mb-8">
            Disfruta pizzas recién preparadas con ingredientes de
            la mejor calidad.
          </p>

          <Link
            href="/pizzas"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg"
          >
            Ver menú
          </Link>

        </div>

      </section>

      {/* CARACTERÍSTICAS */}

      <section className="bg-white py-16">

        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-3xl font-bold text-center mb-10">
            ¿Por qué elegir Pizza House?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="text-center p-6 rounded-xl bg-orange-50">
              <div className="text-5xl mb-4"></div>
              <h3 className="font-bold text-xl">
                Ingredientes frescos
              </h3>
              <p className="text-gray-500 mt-2">
                Utilizamos ingredientes seleccionados diariamente.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-orange-50">
              <div className="text-5xl mb-4"></div>
              <h3 className="font-bold text-xl">
                Pedidos rápidos
              </h3>
              <p className="text-gray-500 mt-2">
                Realiza tu pedido de forma sencilla y rápida.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-orange-50">
              <div className="text-5xl mb-4"></div>
              <h3 className="font-bold text-xl">
                La mejor calidad
              </h3>
              <p className="text-gray-500 mt-2">
                Preparamos cada pizza con dedicación.
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}