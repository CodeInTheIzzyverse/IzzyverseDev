import { setRequestLocale } from 'next-intl/server';
import { HomeView } from '@/features/home/components/HomeView';

const HomePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeView />;
};

export default HomePage;
