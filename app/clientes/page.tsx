"use client";

function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white p-6">
      <h2 className="text-xl font-bold">Gestión</h2>
    </aside>
  );
}

const clientes = [
  {
    id: 1,
    nombre: "Juan Pérez",
    email: "juan@gmail.com",
    telefono: "70000001",
    pedidos: 8
  },
  {
    id: 2,
    nombre: "María López",
    email: "maria@gmail.com",
    telefono: "70000002",
    pedidos: 12
  },
  {
    id: 3,
    nombre: "Carlos Flores",
    email: "carlos@gmail.com",
    telefono: "70000003",
    pedidos: 5
  }
];

export default function Clientes() {

  return (
    <main className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <section className="flex-1 p-8">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-3xl font-bold">
              Clientes
            </h1>

            <p className="text-gray-500">
              Administración de clientes registrados.
            </p>

          </div>

          <button className="bg-red-600 text-white px-5 py-3 rounded-lg font-semibold">
            + Nuevo cliente
          </button>

        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-gray-900 text-white">

              <tr>

                <th className="text-left p-4">
                  Cliente
                </th>

                <th className="text-left p-4">
                  Correo
                </th>

                <th className="text-left p-4">
                  Teléfono
                </th>

                <th className="text-left p-4">
                  Pedidos
                </th>

                <th className="text-left p-4">
                  Acción
                </th>

              </tr>

            </thead>

            <tbody>

              {clientes.map((cliente) => (

                <tr
                  key={cliente.id}
                  className="border-b"
                >

                  <td className="p-4 font-semibold">
                     {cliente.nombre}
                  </td>

                  <td className="p-4">
                    {cliente.email}
                  </td>

                  <td className="p-4">
                    {cliente.telefono}
                  </td>

                  <td className="p-4">
                    {cliente.pedidos}
                  </td>

                  <td className="p-4">

                    <button className="text-blue-600 mr-4">
                      Editar
                    </button>

                    <button className="text-red-600">
                      Eliminar
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

    </main>
  );
}