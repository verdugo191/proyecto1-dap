"use client";

interface Pedido {
  id: string;
  cliente: string;
  pizza: string;
  cantidad: number;
  total: number;
  estado: string;
}

interface PedidoCardProps {
  pedido: Pedido;
}

export default function PedidoCard({
  pedido,
}: PedidoCardProps) {

  const getEstadoColor = () => {

    switch (pedido.estado) {

      case "Entregado":
        return "bg-green-100 text-green-700";

      case "Preparando":
        return "bg-yellow-100 text-yellow-700";

      case "En camino":
        return "bg-blue-100 text-blue-700";

      case "Cancelado":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">

      {/* PARTE SUPERIOR */}

      <div className="flex justify-between items-start mb-5">

        <div>

          <p className="text-sm text-gray-500">
            Pedido
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            {pedido.id}
          </h2>

        </div>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${getEstadoColor()}`}
        >
          {pedido.estado}
        </span>

      </div>

      {/* INFORMACIÓN */}

      <div className="space-y-3">

        <div className="flex justify-between">

          <span className="text-gray-500">
            Cliente
          </span>

          <span className="font-semibold">
            {pedido.cliente}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-500">
            Pizza
          </span>

          <span className="font-semibold">
            {pedido.pizza}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-500">
            Cantidad
          </span>

          <span className="font-semibold">
            {pedido.cantidad}
          </span>

        </div>

      </div>

      {/* TOTAL */}

      <div className="border-t mt-5 pt-4 flex justify-between items-center">

        <span className="text-gray-500">
          Total
        </span>

        <span className="text-2xl font-bold text-red-600">
          Bs. {pedido.total}
        </span>

      </div>

      {/* BOTÓN */}

      <button
        className="w-full mt-5 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition"
      >
        Ver detalles
      </button>

    </div>
  );
}