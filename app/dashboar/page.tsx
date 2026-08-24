"use client";

export default function Dashboard() {

  return (
    <main className="flex min-h-screen bg-gray-100">

      <aside className="w-64 border-r bg-white p-6">
        <h2 className="text-xl font-bold text-gray-900">Pizza House</h2>
        <nav className="mt-8">
          <a
            href="#"
            className="block rounded-lg bg-gray-100 px-4 py-2 font-medium text-gray-900"
          >
            Dashboard
          </a>
        </nav>
      </aside>

      <section className="flex-1 p-8">

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard
          </h1>

          <p className="text-gray-500">
            Resumen general de Pizza House
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">
              Total de pizzas
            </p>

            <h2 className="text-3xl font-bold mt-2">
              24
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">
              Pedidos hoy
            </p>

            <h2 className="text-3xl font-bold mt-2">
              38
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">
              Clientes
            </p>

            <h2 className="text-3xl font-bold mt-2">
              156
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">
              Ventas del día
            </p>

            <h2 className="text-3xl font-bold mt-2">
              Bs. 2.450
            </h2>
          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-8 p-6">

          <h2 className="text-xl font-bold mb-5">
            Pedidos recientes
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between border-b pb-4">
              <div>
                <p className="font-semibold">
                  Pedido #001
                </p>
                <p className="text-sm text-gray-500">
                  Juan Pérez
                </p>
              </div>

              <span className="text-green-600 font-semibold">
                Entregado
              </span>
            </div>

            <div className="flex justify-between border-b pb-4">
              <div>
                <p className="font-semibold">
                  Pedido #002
                </p>
                <p className="text-sm text-gray-500">
                  María López
                </p>
              </div>

              <span className="text-yellow-600 font-semibold">
                Preparando
              </span>
            </div>

            <div className="flex justify-between">
              <div>
                <p className="font-semibold">
                  Pedido #003
                </p>
                <p className="text-sm text-gray-500">
                  Carlos Flores
                </p>
              </div>

              <span className="text-blue-600 font-semibold">
                En camino
              </span>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}