
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gestão de Cadeiras",
  description: "Lista e detalhes das cadeiras",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body>
        {children}
      </body>
    </html>
  );
}
