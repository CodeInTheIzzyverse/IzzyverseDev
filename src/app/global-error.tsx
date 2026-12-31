'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Home, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const GlobalError = ({ error, reset }: GlobalErrorProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="es" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#0A0A0F] px-6 text-center text-[#F5F7FA] antialiased">
        <p className="font-mono text-sm text-[#FF5D73]">500</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Anomalía inesperada</h1>
        <p className="mt-2 max-w-md text-sm text-[#A7B3C2]">
          Ocurrió un error crítico al cargar el portafolio. Puedes reintentar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={() => reset()}>
            <RotateCcw className="h-4 w-4" />
            <span>Reintentar</span>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/es">
              <Home className="h-4 w-4" />
              <span>Ir al inicio</span>
            </Link>
          </Button>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
