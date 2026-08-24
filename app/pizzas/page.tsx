"use client";

function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white p-6">
      <h2 className="text-xl font-bold">Pizzería</h2>
    </aside>
  );
}

const pizzas = [
  {
    id: 1,
    nombre: "Pepperoni",
    categoria: "Clásica",
    precio: 45,
    estado: "Disponible",
    descripcion: "Salsa de tomate, mozzarella y pepperoni."
  },
  {
    id: 2,
    nombre: "Hawaiana",
    categoria: "Clásica",
    precio: 48,
    estado: "Disponible",
    descripcion: "Jamón, piña y mozzarella."
  },
  {
    id: 3,
    nombre: "Cuatro Quesos",
    categoria: "Especial",
    precio: 55,
    estado: "Disponible",
    descripcion: "Mozzarella, cheddar, parmesano y queso azul."
  },
  {
    id: 4,
    nombre: "BBQ Chicken",
    categoria: "Especial",
    precio: 58,
    estado: "Agotada",
    descripcion: "Pollo, salsa BBQ, mozzarella y cebolla."
  }
];

export default function Pizzas() {

  return (
    <main className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <section className="flex-1 p-8">

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-3xl font-bold">
              Gestión de Pizzas
            </h1>

            <p className="text-gray-500">
              Administra las pizzas del menú
            </p>
          </div>

          <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg font-semibold">
            + Nueva pizza
          </button>

        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-gray-900 text-white">

              <tr>
                <th className="text-left p-4">
                  Nombre
                </th>

                <th className="text-left p-4">
                  Categoría
                </th>

                <th className="text-left p-4">
                  Precio
                </th>

                <th className="text-left p-4">
                  Estado
                </th>

                <th className="text-left p-4">
                  Acciones
                </th>
              </tr>

            </thead>

            <tbody>

              {pizzas.map((pizza) => (

                <tr
                  key={pizza.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 font-semibold">
                     {pizza.nombre}
                  </td>

                  <td className="p-4">
                    {pizza.categoria}
                  </td>

                  <td className="p-4">
                    Bs. {pizza.precio}
                  </td>

                  <td className="p-4">

                    <span
                      className={
                        pizza.estado === "Disponible"
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {pizza.estado}
                    </span>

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