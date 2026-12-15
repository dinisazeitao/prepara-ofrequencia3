
"use client";
import useSWR from "swr";
import CadeiraCard from "@/components/CadeiraCard";
import { CadeiraResumo } from "@/app/models/interfaces";

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) {
      throw new Error("Erro ao obter cadeiras");
    }
    return res.json();
  });

export default function CadeirasPage() {
  const { data, error, isLoading } = useSWR<CadeiraResumo[]>(
    "https://cadeiras.diw.lusofona.mdmourao.com/cadeiras",
    fetcher
  );

  if (isLoading) {
    return <p>A carregar cadeiras...</p>;
  }

  if (error) {
    return <p>Erro ao carregar cadeiras.</p>;
  }

  return (
    <main>
      <h1>Lista de Cadeiras</h1>

      {data?.map((cadeira) => (
        <CadeiraCard
          key={cadeira.id}
          cadeira={cadeira}
        />
      ))}
    </main>
  );
}
