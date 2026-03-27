import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matriz de Conceptualización — Adm. de Empresas | Esumer",
  description:
    "Matriz de conceptualización teórica y epistemológica del programa de Administración de Empresas de la Institución Universitaria Esumer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
