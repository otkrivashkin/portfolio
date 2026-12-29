import type { AppEntry } from "./types";

/**
 * Plated. The app opens /plated/privacy and /plated/terms, and the stores link to
 * /plated/delete-account and /plated/support: do not change these addresses.
 * The legal texts are drafts by the owner, not legal advice. Update `updated` when they change.
 */
export const plated: AppEntry = {
  slug: "plated",
  name: "Plated",
  supportEmail: "hello@boniho.dev",
  updated: "2026-12-29",
  stores: { appStore: "", googlePlay: "" },
  copy: {
    en: {
      tagline: "Cook from what's in your fridge.",
      description:
        "Plated keeps track of the food you have at home, reminds you before it expires and finds recipes you can cook with it. For iPhone and Android.",
      status: "In progress · iOS and Android",
      lead: "Plated keeps track of the food you have at home, reminds you before it expires, and finds recipes you can cook with it.",
      heroImage: "en/home.webp",
      heroAlt: "Plated home screen with dishes you can cook from the food you have",
      previewNote: "Screens from the app in development. The released version may look a little different.",
      features: [
        {
          title: "Know what you have",
          text: "Fridge, freezer and pantry in one list. Food that expires soon is at the top, and you can get one reminder a day.",
          image: "en/fridge.webp",
          alt: "Fridge screen with milk and spinach marked to use soon",
        },
        {
          title: "Add food with the camera",
          text: "Take a photo of a shelf and Plated suggests the list. You check it before anything is saved.",
          image: "en/scan.webp",
          alt: "Scan screen with a list of products found in a photo",
        },
        {
          title: "Find a dish that fits",
          text: "Each recipe shows time, calories and which ingredients you already have.",
          image: "en/recipe.webp",
          alt: "Shakshuka recipe with calories and ingredients",
        },
        {
          title: "Cook step by step",
          text: "One step at a time, with timers and a screen that stays on.",
          image: "en/cooking.webp",
          alt: "Cooking screen with a running timer",
        },
      ],
      facts: [
        { label: "Platforms", value: "iPhone and Android" },
        { label: "Languages", value: "English and Ukrainian" },
        { label: "Built with", value: "Flutter, NestJS, PostgreSQL, Firebase" },
        { label: "My part", value: "Everything, from design to release" },
      ],
      pages: {
        privacy: {
          title: "Plated privacy policy",
          description: "What data the Plated app keeps, why, who processes it and how to delete it.",
          intro: "This policy explains what data Plated keeps, why, and how to delete it.",
          blocks: [
            {
              heading: "Who is responsible",
              text: ["Plated is made by Ihor Bondarenko, an independent developer in Ukraine (boniho.dev). Contact: {email}."],
            },
            {
              heading: "What we keep",
              list: [
                "**Account:** your name, e-mail address and profile photo from Google or Apple sign-in, and your language.",
                "**Your kitchen:** products in your fridge, freezer and pantry (amounts, expiry dates), products you created, your shopping list, the dishes you cooked and your ratings.",
                "**Notifications:** a Firebase Installation ID for each phone that allows reminders, your reminder settings (time, days before) and a record of the reminders sent.",
                "**Scans:** for each fridge scan, the date, the number of photos and products found, and the processing cost. **Photos are not stored by Plated.**",
              ],
            },
            {
              heading: "Why we keep it",
              text: [
                "Only to make Plated work for you: to sign you in, show your kitchen, suggest recipes and send reminders if you allow them. Plated does not sell your data, show ads or use your data to train AI models.",
              ],
            },
            {
              heading: "Who processes it",
              list: [
                "**Google Firebase:** sign-in and push notifications.",
                "**Apple:** Sign in with Apple, on iPhone.",
                "**Anthropic (Claude):** when you scan your fridge, your photos are sent to Anthropic's API to recognise the products. Expiry labels are read on your phone and are never uploaded.",
                "**Hetzner:** servers in the European Union that host the Plated database and its backups.",
              ],
              text: ["Some of these companies may process data outside your country, including in the United States."],
            },
            {
              heading: "How long we keep it",
              text: [
                "We keep your data while you have an account. Database backups are kept for 14 days, so deleted data disappears from them within 14 days.",
              ],
            },
            {
              heading: "Deleting your account",
              text: [
                "In the app, open **Settings → Delete account**, or write to {email}. See {delete-account} for the steps and for what is deleted.",
              ],
            },
            {
              heading: "Your rights",
              text: [
                "You can see and change your data in the app, delete it at any time and ask us for a copy at {email}. You can also complain to the data protection authority in your country.",
              ],
            },
            {
              heading: "Changes",
              text: ["If this policy changes, we publish the new version here and update the date at the top."],
            },
          ],
        },
        terms: {
          title: "Plated terms of use",
          description: "The rules for using the Plated app.",
          intro: "By using Plated you agree to these terms.",
          blocks: [
            {
              heading: "Check your food",
              text: [
                "Expiry dates, amounts, calories and scan results are estimates. Always check the food itself and its label before eating it.",
              ],
            },
            {
              heading: "Check recipes for allergies",
              text: ["Recipes are suggestions. Check them for allergies and dietary needs that apply to you."],
            },
            {
              heading: "Scans",
              text: [
                "The number of fridge scans per household each month is limited. Do not upload photos of people or anything other than food.",
              ],
            },
            {
              heading: "Your account",
              text: [
                "You are responsible for your account. We may suspend accounts that misuse the service. You can delete your account at any time: {delete-account}.",
              ],
            },
            {
              heading: "The service",
              text: [
                "Plated is provided as is. We may change Plated and these terms; the date at the top shows the last change. Nothing here limits rights the law gives you as a consumer.",
              ],
            },
            { heading: "Contact", text: ["Ihor Bondarenko, {email}. How we handle data: {privacy}."] },
          ],
        },
        "delete-account": {
          title: "Delete your Plated account",
          description: "How to delete your Plated account and data, in the app or by e-mail.",
          blocks: [
            {
              heading: "In the app",
              ordered: true,
              list: [
                "Open Plated and sign in.",
                "Tap your photo on Home, then **Settings**.",
                "Tap **Delete account**, then **Delete my account**, and sign in again to confirm.",
              ],
            },
            {
              heading: "Without the app",
              text: [
                "Write to {email} from the e-mail address of your Plated account and ask us to delete it. We delete it within 30 days and reply when it is done.",
              ],
            },
            {
              heading: "What is deleted",
              text: [
                "Your account and sign-in, your household's fridge, products, shopping list, scan records, cooking history and ratings, your notification settings and the phones registered for reminders.",
              ],
            },
            {
              heading: "What stays",
              text: [
                "Database backups are overwritten within 14 days. We also keep the random ID of the deleted sign-in, without your name or e-mail, so that an old session cannot bring the account back.",
              ],
            },
          ],
        },
        support: {
          title: "Plated support",
          description: "Get help with the Plated app.",
          intro: "Write to {email}. I reply within one working day.",
          blocks: [
            {
              heading: "What to include",
              list: [
                "Your phone model and its iOS or Android version.",
                "What you did, and what happened instead.",
                "A screenshot, if you have one.",
              ],
            },
            {
              heading: "Reminders do not arrive",
              text: ["Check that notifications for Plated are allowed in your phone settings, and that reminders are on in **Settings** in the app."],
            },
            {
              heading: "A scan found the wrong product",
              text: ["Correct or remove it in the list before you save. Better light and fewer items hidden behind others also help."],
            },
            { heading: "Account and data", text: ["How to delete your account: {delete-account}. What we keep: {privacy}."] },
          ],
        },
      },
    },
    uk: {
      tagline: "Готуйте з того, що є в холодильнику.",
      description:
        "Plated веде облік продуктів удома, нагадує до кінця терміну придатності й знаходить рецепти з того, що є. Для iPhone та Android.",
      status: "У розробці · iOS та Android",
      lead: "Plated веде облік продуктів удома, нагадує до кінця терміну придатності й знаходить рецепти з того, що у вас є.",
      heroImage: "uk/home.webp",
      heroAlt: "Головний екран Plated зі стравами, які можна приготувати з наявних продуктів",
      previewNote: "Екрани застосунку, що ще в розробці. Готова версія може трохи відрізнятися.",
      features: [
        {
          title: "Знайте, що є вдома",
          text: "Холодильник, морозилка й комора в одному списку. Продукти, термін яких скоро спливає, вгорі, а раз на день може приходити нагадування.",
          image: "uk/fridge.webp",
          alt: "Екран холодильника: молоко та шпинат треба використати першими",
        },
        {
          title: "Додавайте продукти камерою",
          text: "Сфотографуйте полицю, і Plated запропонує список. Ви перевіряєте його перед збереженням.",
          image: "uk/scan.webp",
          alt: "Екран сканування зі списком продуктів, знайдених на фото",
        },
        {
          title: "Знаходьте відповідну страву",
          text: "У кожному рецепті видно час, калорії та інгредієнти, які у вас уже є.",
          image: "uk/recipe.webp",
          alt: "Рецепт шакшуки з калоріями та інгредієнтами",
        },
        {
          title: "Готуйте крок за кроком",
          text: "По одному кроку, з таймерами, а екран не згасає.",
          image: "uk/cooking.webp",
          alt: "Екран готування з увімкненим таймером",
        },
      ],
      facts: [
        { label: "Платформи", value: "iPhone та Android" },
        { label: "Мови", value: "Українська та англійська" },
        { label: "Технології", value: "Flutter, NestJS, PostgreSQL, Firebase" },
        { label: "Моя роль", value: "Усе, від дизайну до релізу" },
      ],
      pages: {
        privacy: {
          title: "Політика конфіденційності Plated",
          description: "Які дані зберігає застосунок Plated, навіщо, хто їх обробляє і як їх видалити.",
          intro: "Ця політика пояснює, які дані зберігає Plated, навіщо і як їх видалити.",
          blocks: [
            {
              heading: "Хто відповідає за дані",
              text: ["Plated створює Ігор Бондаренко, незалежний розробник з України (boniho.dev). Контакт: {email}."],
            },
            {
              heading: "Що ми зберігаємо",
              list: [
                "**Акаунт:** ваше ім'я, адресу e-mail і фото профілю з Google або Apple, а також мову.",
                "**Ваша кухня:** продукти в холодильнику, морозилці й коморі (кількість, терміни придатності), створені вами продукти, список покупок, приготовані страви й оцінки.",
                "**Сповіщення:** Firebase Installation ID кожного телефону, де дозволено нагадування, налаштування нагадувань (час, за скільки днів) і записи про надіслані нагадування.",
                "**Сканування:** для кожного сканування дата, кількість фото і знайдених продуктів та вартість обробки. **Plated не зберігає фото.**",
              ],
            },
            {
              heading: "Навіщо ми це зберігаємо",
              text: [
                "Лише для роботи Plated: щоб ви могли увійти, бачити свою кухню, отримувати рецепти й нагадування, якщо ви їх дозволили. Plated не продає ваші дані, не показує рекламу і не використовує ваші дані для навчання ШІ.",
              ],
            },
            {
              heading: "Хто обробляє дані",
              list: [
                "**Google Firebase:** вхід і push-сповіщення.",
                "**Apple:** вхід через Apple на iPhone.",
                "**Anthropic (Claude):** під час сканування фото надсилаються до API Anthropic, щоб розпізнати продукти. Терміни придатності на етикетках читаються на телефоні й нікуди не надсилаються.",
                "**Hetzner:** сервери в Європейському Союзі, де розміщено базу даних Plated і її резервні копії.",
              ],
              text: ["Деякі з цих компаній можуть обробляти дані за межами вашої країни, зокрема у США."],
            },
            {
              heading: "Як довго ми зберігаємо дані",
              text: [
                "Ми зберігаємо дані, поки у вас є акаунт. Резервні копії зберігаються 14 днів, тож видалені дані зникають і з них протягом 14 днів.",
              ],
            },
            {
              heading: "Видалення акаунта",
              text: [
                "У застосунку відкрийте **Налаштування → Видалити акаунт** або напишіть на {email}. Кроки та перелік того, що видаляється: {delete-account}.",
              ],
            },
            {
              heading: "Ваші права",
              text: [
                "Ви можете переглядати й змінювати дані в застосунку, будь-коли їх видалити й попросити копію за адресою {email}. Ви також можете подати скаргу до органу із захисту даних у вашій країні.",
              ],
            },
            {
              heading: "Зміни",
              text: ["Якщо ця політика зміниться, ми опублікуємо нову версію тут і оновимо дату вгорі."],
            },
          ],
        },
        terms: {
          title: "Умови користування Plated",
          description: "Правила користування застосунком Plated.",
          intro: "Користуючись Plated, ви погоджуєтеся з цими умовами.",
          blocks: [
            {
              heading: "Перевіряйте продукти",
              text: [
                "Терміни придатності, кількості, калорії й результати сканування приблизні. Завжди перевіряйте сам продукт і його етикетку, перш ніж їсти.",
              ],
            },
            {
              heading: "Перевіряйте рецепти на алергени",
              text: ["Рецепти є лише пропозиціями. Перевіряйте їх на алергени й дієтичні обмеження, важливі для вас."],
            },
            {
              heading: "Сканування",
              text: [
                "Кількість сканувань для домогосподарства щомісяця обмежена. Не завантажуйте фото людей або будь-чого, крім їжі.",
              ],
            },
            {
              heading: "Ваш акаунт",
              text: [
                "Ви відповідаєте за свій акаунт. Ми можемо призупинити акаунти, що зловживають сервісом. Акаунт можна видалити будь-коли: {delete-account}.",
              ],
            },
            {
              heading: "Сервіс",
              text: [
                "Plated надається «як є». Ми можемо змінювати Plated і ці умови; дата вгорі показує останню зміну. Ці умови не обмежують прав, які закон надає вам як споживачу.",
              ],
            },
            { heading: "Контакт", text: ["Ігор Бондаренко, {email}. Як ми працюємо з даними: {privacy}."] },
          ],
        },
        "delete-account": {
          title: "Видалення акаунта Plated",
          description: "Як видалити акаунт і дані Plated у застосунку або через e-mail.",
          blocks: [
            {
              heading: "У застосунку",
              ordered: true,
              list: [
                "Відкрийте Plated і увійдіть.",
                "Торкніться свого фото на головній, потім **Налаштування**.",
                "Торкніться **Видалити акаунт**, потім **Видалити мій акаунт** і увійдіть ще раз для підтвердження.",
              ],
            },
            {
              heading: "Без застосунку",
              text: [
                "Напишіть на {email} з адреси, прив'язаної до акаунта Plated, і попросіть його видалити. Ми видалимо акаунт протягом 30 днів і відповімо, коли це буде зроблено.",
              ],
            },
            {
              heading: "Що видаляється",
              text: [
                "Акаунт і вхід, холодильник, продукти, список покупок, записи про сканування, історія готування й оцінки вашого домогосподарства, налаштування сповіщень і зареєстровані телефони.",
              ],
            },
            {
              heading: "Що залишається",
              text: [
                "Резервні копії бази перезаписуються протягом 14 днів. Ми також зберігаємо випадковий ідентифікатор видаленого входу, без імені та e-mail, щоб стара сесія не могла відновити акаунт.",
              ],
            },
          ],
        },
        support: {
          title: "Підтримка Plated",
          description: "Допомога із застосунком Plated.",
          intro: "Пишіть на {email}. Відповідаю протягом робочого дня.",
          blocks: [
            {
              heading: "Що варто вказати",
              list: [
                "Модель телефону та версію iOS або Android.",
                "Що ви робили і що сталося натомість.",
                "Знімок екрана, якщо він є.",
              ],
            },
            {
              heading: "Нагадування не приходять",
              text: ["Перевірте, чи дозволені сповіщення Plated у налаштуваннях телефону та чи ввімкнені нагадування в **Налаштуваннях** застосунку."],
            },
            {
              heading: "Сканування знайшло не той продукт",
              text: ["Виправте або приберіть його у списку перед збереженням. Також допомагає краще світло і коли продукти не закривають один одного."],
            },
            { heading: "Акаунт і дані", text: ["Як видалити акаунт: {delete-account}. Що ми зберігаємо: {privacy}."] },
          ],
        },
      },
    },
  },
};
