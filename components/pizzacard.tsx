"use client";

interface Pizza {
  nombre: string;
  categoria: string;
  precio: number;
  descripcion: string;
  imagen: string;
}

interface PizzaCardProps {
  pizza: Pizza;
}

export default function PizzaCard({ pizza }: PizzaCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={pizza.imagen}
        alt={pizza.nombre}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <span className="text-sm text-red-600 font-semibold">
          {pizza.categoria}
        </span>

        <h3 className="text-xl font-bold text-gray-800 mt-1">
          {pizza.nombre}
        </h3>

        <p className="text-gray-500 text-sm mt-2">
          {pizza.descripcion}
        </p>

        <div className="flex justify-between items-center mt-5">

          <span className="text-xl font-bold text-red-600">
            Bs. {pizza.precio}
          </span>

          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg">
            Agregar
          </button>

        </div>

      </div>
    </div>
  );
}