import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'MicroFuel', description: 'Nutrient-density meal planner for GLP-1 drug users that optimizes protein-per-bite and prevents malnutrition when eating' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
