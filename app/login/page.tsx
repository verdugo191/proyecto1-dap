"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Completa todos los campos");
      return;
    }

    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-orange-50 flex items-center justify-center px-6">

      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">

        <div className="text-center mb-8">

          <div className="text-5xl mb-3">
            
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Iniciar sesión
          </h1>

          <p className="text-gray-500 mt-2">
            Accede a Pizza House
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>
            <label className="block font-semibold mb-2">
              Correo electrónico
            </label>

            <input
              type="email"
              placeholder="correo@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-500"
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
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold"
          >
            Ingresar
          </button>

        </form>

        <p className="text-center text-gray-500 mt-6">

          ¿No tienes una cuenta?{" "}

          <Link
            href="/register"
            className="text-red-600 font-semibold"
          >
            Regístrate
          </Link>

        </p>

      </div>

    </main>
  );
}