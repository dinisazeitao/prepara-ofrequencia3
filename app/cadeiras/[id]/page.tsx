
"use client";
import useSWR from "swr";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Cadeira } from "@/app/models/interfaces";

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) {
      throw new Error("Erro ao obter cadeira");
    }
    return res.json();
  });

export default function CadeiraDetalhePage() {
  const params = useParams();
  const id = params.id as string;

  const { data, error, isLoading } = useSWR<Cadeira>(
    `https://cadeiras.diw.lusofona.mdmourao.com/cadeiras/${id}`,
    fetcher
  );

  if (isLoading) {
    return <p>A carregar cadeira...</p>;
  }

  if (error) {
    return <p>Erro ao carregar os detalhes da cadeira.</p>;
  }

  if (!data) {
    return <p>Cadeira não encontrada.</p>;
  }

  return (
    <main>
      <h1>{data.nome}</h1>

      <p><strong>Ano:</strong> {data.ano}</p>

      <p><strong>Semestre:</strong> {data.semestre}</p>

      <p><strong>ECTS:</strong> {data.ects}</p>

      <h2>Apresentação</h2>
      <p>{data.apresentacao}</p>

      <h2>Objetivos</h2>

      {Array.isArray(data.objetivos) ? (
        <ul>
          {data.objetivos.map((objetivo, index) => (
            <li key={index}>{objetivo}</li>
          ))}
        </ul>
      ) : (
        <p>{data.objetivos}</p>
      )}

      <Link href="/cadeiras">Voltar</Link>
    </main>
  );
}
