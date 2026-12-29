import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuantumHall 3D — PES University Engineering Physics (UE26PH151A/B)",
  description:
    "Interactive 3D Virtual Classroom for PES University Engineering Physics (UE26PH151A/B) covering Unit III (Quantum Transport, Band Theory, Magnetism, Superconductivity & Qubits) and Unit IV (Lasers, Resonators, Applications, Dielectrics & Nonlinear Optics).",
  keywords: [
    "PES University",
    "UE26PH151A",
    "UE26PH151B",
    "Engineering Physics",
    "3D Virtual Classroom",
    "Quantum Mechanics",
    "Lasers",
    "Dielectrics",
    "Superconductivity",
  ],
  openGraph: {
    title: "QuantumHall 3D — Interactive 3D Engineering Physics Classroom",
    description:
      "Learn PES University Engineering Physics Unit III & Unit IV with a 3D animated professor, interactive LaTeX smartboard, holographic 3D physics simulations, and exam simulator.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-academic-950 text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-100 overflow-hidden">
        {children}
      </body>
    </html>
  );
}
