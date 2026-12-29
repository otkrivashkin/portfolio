export type Lang = "en" | "uk";

/** Contact links. Leave a value empty to hide that link. */
export const contacts = {
  email: "hello@boniho.dev",
  telegram: "https://t.me/ihorbondarenko", // e.g. "https://t.me/your_username"
  linkedin: "https://www.linkedin.com/in/ihorbondarenko/", // e.g. "https://www.linkedin.com/in/your-profile"
  github: "https://github.com/otkrivashkin",
} as const;

type Project = {
  name: string;
  status: string;
  text: string;
  /** Page of the app on this site, see content/apps. */
  slug?: string;
};

type Copy = {
  htmlTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  nowBuilding: string;
  projects: Project[];
  contactTitle: string;
  contactText: string;
  emailLabel: string;
  switchLabel: string;
  switchHref: string;
  switchText: string;
  footer: string;
};

export const copy: Record<Lang, Copy> = {
  en: {
    htmlTitle: "Ihor, freelance full-stack developer · boniho.dev",
    description:
      "I build web and mobile apps for small businesses: design, backend, iOS, Android and desktop. Full portfolio coming soon.",
    eyebrow: "Freelance full-stack developer · Ukraine, UTC+2",
    title: "Web and mobile apps for small businesses.",
    lead: "I build the whole product myself: design, backend, apps for iOS, Android and desktop, and the release. The full portfolio is on its way.",
    nowBuilding: "Now building",
    projects: [
      {
        name: "LocoBus",
        status: "Client project · case study soon",
        text: "Trip management for a bus operator: desktop, iOS and Android, messaging, AI assistant.",
      },
      {
        name: "Okslot",
        status: "In progress",
        text: "AI that turns customer messages into bookings for small businesses.",
      },
      {
        name: "Plated",
        status: "In progress",
        text: "Home cooking app: what's in the fridge, expiry reminders, recipes from what you have.",
        slug: "plated",
      },
    ],
    contactTitle: "Have a project?",
    contactText: "Write to me. I reply within one working day.",
    emailLabel: "Email me",
    switchLabel: "Українською",
    switchHref: "/uk",
    switchText: "UA",
    footer: "Full portfolio coming soon.",
  },
  uk: {
    htmlTitle: "Ігор, фриланс full-stack розробник · boniho.dev",
    description:
      "Розробляю вебзастосунки та мобільні додатки для малого бізнесу: дизайн, backend, iOS, Android і десктоп. Повне портфоліо незабаром.",
    eyebrow: "Фриланс full-stack розробник · Україна, UTC+2",
    title: "Вебзастосунки та мобільні додатки для малого бізнесу.",
    lead: "Роблю весь продукт сам: дизайн, backend, застосунки для iOS, Android і десктопу, а також реліз. Повне портфоліо вже в роботі.",
    nowBuilding: "Зараз у роботі",
    projects: [
      {
        name: "LocoBus",
        status: "Клієнтський проєкт · кейс незабаром",
        text: "Керування рейсами для автобусного перевізника: десктоп, iOS і Android, розсилки, AI-асистент.",
      },
      {
        name: "Okslot",
        status: "У розробці",
        text: "AI, що перетворює повідомлення клієнтів на записи для малого бізнесу.",
      },
      {
        name: "Plated",
        status: "У розробці",
        text: "Застосунок для домашньої кухні: що є в холодильнику, нагадування про терміни, рецепти з наявного.",
        slug: "plated",
      },
    ],
    contactTitle: "Маєте проєкт?",
    contactText: "Напишіть мені. Відповідаю протягом робочого дня.",
    emailLabel: "Написати на email",
    switchLabel: "In English",
    switchHref: "/",
    switchText: "EN",
    footer: "Повне портфоліо незабаром.",
  },
};
