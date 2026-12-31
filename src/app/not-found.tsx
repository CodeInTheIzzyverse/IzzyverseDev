import Link from 'next/link';
import { Button } from '@/components/ui/button';

const GlobalNotFound = () => (
  <html lang="es">
    <body className="flex min-h-screen flex-col items-center justify-center bg-[#0A0A0F] px-6 text-center text-[#F5F7FA]">
      <p className="font-mono text-sm text-[#2DD4BF]">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-[#A7B3C2]">
        This route does not exist inside Izzyverse.dev.
      </p>
      <Button asChild className="mt-6">
        <Link href="/es">Go home</Link>
      </Button>
    </body>
  </html>
);

export default GlobalNotFound;
