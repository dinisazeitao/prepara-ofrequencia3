
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Bem-vindo!</h1>

      <p>Consulta a lista de cadeiras disponíveis.</p>

      <Link href="/cadeiras">
        Ver Cadeiras
      </Link>
    </main>
  );
}
