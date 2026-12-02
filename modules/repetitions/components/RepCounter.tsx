
"use client";

import { useState } from "react";
import { increment, decrement, reset } from "../counter";

export default function RepCounter() {
  const [count, setCount] = useState(0);

  return (
    <section className="mx-auto w-full max-w-md space-y-8 p-6">
      <header className="text-center">
        <h1 className="text-2xl font-bold">
          Contador de repeticiones
        </h1>

        <p className="text-sm text-gray-500">
          Registro manual de entrenamiento
        </p>
      </header>

      <div className="rounded-2xl border p-10 text-center">
        <p className="text-8xl font-bold" aria-live="polite">
          {count}
        </p>

        <p className="mt-2 text-gray-500">
          Repeticiones
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setCount(decrement)}
          disabled={count === 0}
          aria-label="Restar repetición"
          className="rounded-xl border p-5 text-3xl disabled:opacity-40"
        >
          −
        </button>

        <button
          onClick={() => setCount(increment)}
          aria-label="Sumar repetición"
          className="rounded-xl bg-blue-600 p-5 text-3xl text-white"
        >
          +
        </button>
      </div>

      <button
        onClick={() => setCount(reset())}
        className="w-full rounded-xl border p-4"
      >
        Reiniciar contador
      </button>
    </section>
  );
}
