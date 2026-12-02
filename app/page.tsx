
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold text-center">
        Plataforma de Alto Rendimiento Deportivo
      </h1>

      <p className="text-center text-gray-500">
        Sistema de seguimiento y rendimiento deportivo.
      </p>

      <Link
        href="/entrenamiento/contador"
        className="rounded-lg bg-blue-600 px-6 py-3 text-white"
      >
        Contador de repeticiones
      </Link>
    </main>
  );
}
