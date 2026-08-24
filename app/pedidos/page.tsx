"use client";

function Sidebar() {
  return (
    <aside className="w-64 shrink-0 border-r bg-white p-6">
      <h2 className="mb-8 text-xl font-bold">Pizza Gestión</h2>
      <nav className="space-y-3">
        <a href="/" className="block text-gray-600 hover:text-gray-900">
          Inicio
        </a>
        <a href="/pedidos" className="block font-semibold text-red-600">
          Pedidos
        </a>
      </nav>
    </aside>
  );
}

const pedidos = [
  {
    id: "#001",
    cliente: "Juan Pérez",
    pizza: "Pepperoni",
    total: 90,
    estado: "Entregado"
  },
  {
    id: "#002",
    cliente: "María López",
    pizza: "Hawaiana",
    total: 48,
    estado: "Preparando"
  },
  {
    id: "#003",
    cliente: "Carlos Flores",
    pizza: "Cuatro Quesos",
    total: 55,
    estado: "En camino"
  }
];

export default function Pedidos() {

  return (
    <main className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <section className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Gestión de Pedidos
        </h1>

        <p className="text-gray-500 mb-8">
          Consulta y administra los pedidos realizados.
        </p>

        <div className="grid gap-5">

          {pedidos.map((pedido) => (

            <div
              key={pedido.id}
              className="bg-white rounded-xl shadow p-6 flex justify-between items-center"
            >

              <div>

                <h2 className="font-bold text-lg">
                  Pedido {pedido.id}
                </h2>

                <p className="text-gray-500">
                  Cliente: {pedido.cliente}
                </p>

                <p className="text-gray-500">
                  Pizza: {pedido.pizza}
                </p>

              </div>

              <div className="text-right">

                <p className="font-bold text-xl">
                  Bs. {pedido.total}
                </p>

                <p className="text-red-600 font-semibold">
                  {pedido.estado}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}