import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing, type AppLocale } from './routing';

async function loadLocaleMessages(locale: AppLocale) {
  const [common, home, projects, about, contact, game, links] = await Promise.all([
    import(`../messages/${locale}/common.json`).then((m) => m.default),
    import(`../messages/${locale}/home.json`).then((m) => m.default),
    import(`../messages/${locale}/projects.json`).then((m) => m.default),
    import(`../messages/${locale}/about.json`).then((m) => m.default),
    import(`../messages/${locale}/contact.json`).then((m) => m.default),
    import(`../messages/${locale}/game.json`).then((m) => m.default),
    import(`../messages/${locale}/links.json`).then((m) => m.default),
  ]);

  return {
    ...common,
    ...home,
    ...projects,
    ...about,
    ...contact,
    ...game,
    ...links,
  };
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale: AppLocale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: await loadLocaleMessages(locale),
  };
});
