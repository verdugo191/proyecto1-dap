"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {

  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {

    e.preventDefault();

    if (!nombre || !email || !password) {
      alert("Completa todos los campos");
      return;
    }

    alert("Usuario registrado correctamente");

    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-orange-50 flex items-center justify-center px-6">

      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">

        <div className="text-center mb-8">

          <div className="text-5xl mb-3">
            
          </div>

          <h1 className="text-3xl font-bold">
            Crear cuenta
          </h1>

          <p className="text-gray-500 mt-2">
            Regístrate en Pizza House
          </p>

        </div>

        <form
          onSubmit={handleRegister}
          className="space-y-5"
        >

          <div>
            <label className="block font-semibold mb-2">
              Nombre completo
            </label>

            <input
              type="text"
              placeholder="Alexander Breton"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Correo electrónico
            </label>

            <input
              type="email"
              placeholder="correo@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Contraseña
            </label>

            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold"
          >
            Crear cuenta
          </button>

        </form>

        <p className="text-center mt-6 text-gray-500">

          ¿Ya tienes una cuenta?{" "}

          <Link
            href="/login"
            className="text-red-600 font-semibold"
          >
            Iniciar sesión
          </Link>

        </p>

      </div>

    </main>
  );
}