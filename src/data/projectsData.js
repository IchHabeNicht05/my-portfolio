import { Youtube } from "lucide-react";

export const ProjectsData = [
  {
    id: 1,
    type: 'web',
    title: "Salon U Zuzky",
    slug: "salon-u-zuzky",
    category: "Web pro psí salon",
    platform: "React",
    role: "Full-Stack Developer",
    year: "2026",
    challenge: "Navrhnout a spustit kompletní webovou prezentaci pro psí salon, která bude pro majitele psů přehledná, důvěryhodná a plně responzivní na mobilech.",
    solution: "Postavil jsem rychlý frontend v Reactu propojený s Python backendem a SQLite databází. Součástí je plynulá fotogalerie proměn čtyřnohých klientů a optimalizovaný kód pro bleskové načítání.",
    features: ["Čistý moderní design", "Rychlé načítání stránek", "Optimalizace pro mobilní telefony"],
    shortDesc: "Svěží a rychlý web pro psí salon s interaktivní galerií.",
    longDesc: "Moderní webová prezentace zaměřená na maximální konverzi a příjemný uživatelský zážitek. Návštěvníci zde najdou přehledný ceník, služby a dynamickou galerii realizací, která pomáhá budovat důvěru se zákazníky.",
    tech: ["React", "Python", "TailwindCSS", "Django", "SQLite", "Render", "Vercel", "Neon"],
    metrics: [
      { label: "Performance", value: 92, type: "circle" },
      { label: "Accessibility", value: 96, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/salonuzuzky-desktop.png",
    liveLink: "https://www.salonuzuzky.cz",
    githubLink: "https://github.com/IchHabeNicht05/frontend-salon",
    desktopImg: "/salonuzuzky-desktop.png",
    tabletImg: "/salonuzuzky-tablet.webp",
    mobileImg: "/salonuzuzky-mobile.webp",
  },
  {
    id: 2,
    type: 'web',
    title: "Bohemia Path",
    category: "Turistický průvodce",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit atraktivní digitální doprovod pro známou turistickou trasu s mapovými podklady a intuitivním plánovačem výletů.",
    solution: "Využil jsem Next.js pro svižné uživatelské rozhraní. Implementoval jsem interaktivní mapu tras, profily zajímavých míst a jednoduchý formulář pro zpětnou vazbu od výletníků.",
    features: ["Interaktivní mapa tras", "Tipy na zajímavá místa", "Plánovač výletů pro turisty"],
    shortDesc: "Interaktivní webový průvodce pro českou turistickou trasu.",
    longDesc: "Aplikace navržená pro outdoorové nadšence, kteří chtějí objevovat krásy naší přírody. Hlavní důraz jsem kladl na bezchybné zobrazení na telefonech přímo v terénu a okamžitou odezvu při proklikávání trasy.",
    tech: ["Next.js", "Tailwind CSS", "Formspree", "Vercel"],
    metrics: [
      { label: "Performance", value: 96, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/bohemiapath-desktop.png",
    liveLink: "https://www.bohemia-path.com",
    githubLink: "https://github.com/IchHabeNicht05/bohemia-trails",
    desktopImg: "/bohemiapath-desktop.png",
    tabletImg: "/bohemiapath-tablet.png",
    mobileImg: "/bohemiapath-mobile.png",
  },
  {
    id: 3,
    type: 'web',
    title: "Elektro - Jan Novák",
    category: "Web pro elektrikáře",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit moderní webovou prezentaci pro lokálního elektrikáře, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem kontaktní formulář, sekci referencí a interaktivní mapu s lokalitou firmy.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce referencí a hodnocení"],
    shortDesc: "Moderní webová prezentace pro lokálního elektrikáře s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 96, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/elektro-desktop.png",
    liveLink: "https://elektro-novak.vercel.app/",
    githubLink: "#",
    desktopImg: "/elektro-desktop.png",
    tabletImg: "/elektro-tablet.png",
    mobileImg: "/elektro-mobile.png",
  },
  {
    id: 4,
    type: 'web',
    title: "AuthForge",
    category: "Security",
    platform: "Next.js",
    role: "Full-Stack Developer",
    year: "2026",

    challenge:
      "Vytvořit developer-focused authentication platformu poskytující bezpečnou autentizaci, správu sessions, RBAC, organizations, API keys a audit logging v architektuře připomínající moderní authentication services.",

    solution:
      "AuthForge jsem navrhl jako komplexní full-stack authentication platformu postavenou na Next.js a TypeScriptu. Backend využívá PostgreSQL s Prisma ORM a Next.js Route Handlers. Platforma implementuje email/password autentizaci, OAuth, session management, 2FA pomocí TOTP, RBAC, organizations, API keys a bezpečnostní audit logy. Důraz byl kladen na bezpečné ukládání credentials, validaci vstupů, session revocation, token rotation a oddělení citlivých secrets od aplikačního kódu.",

    features: [
      "Email/password authentication",
      "Google a GitHub OAuth",
      "Email verification a password recovery",
      "Secure session management a session revocation",
      "Two-factor authentication pomocí TOTP",
      "QR setup a backup recovery codes",
      "Organizations a role-based access control",
      "API key management s bezpečným hashováním secrets",
      "Security events a audit logging",
      "Developer dashboard a API documentation",
      "Demo application s ukázkovou integrací AuthForge API",
      "REST API s validací pomocí Zod"
    ],

    shortDesc:
      "Developer-focused authentication platforma pro bezpečnou autentizaci, sessions, RBAC, API keys a audit logging.",

    longDesc:
      "AuthForge je komplexní full-stack authentication platforma vytvořená jako technicky náročná portfolio ukázka. Projekt simuluje infrastrukturu moderní authentication služby a řeší autentizaci, autorizaci i bezpečnostní workflow na úrovni backendu. Uživatelé mohou využívat email/password login, OAuth, 2FA a správu aktivních sessions. Developer dashboard umožňuje vytvářet applications, API keys a organizations, zatímco audit log zaznamenává důležité bezpečnostní události. Součástí projektu je také ukázková aplikace demonstrující integraci AuthForge API.",

    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "Zod",
      "Argon2",
      "JWT",
      "Lucide Icons",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/authforge-desktop.png",

    liveLink: "https://auth-forge-omega.vercel.app/",
    githubLink: "#",

    desktopImg: "/authforge-desktop.png",
    tabletImg: "/authforge-tablet.png",
    mobileImg: "/authforge-mobile.png",
  },
  {
    id: 5,
    type: 'web',
    title: "ClientFlow",
    category: "SaaS aplikace",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",
    challenge: "Vytvořit moderní SaaS aplikaci pro efektivní správu klientů, zakázek a pracovních procesů na jednom místě.",
    solution: "ClientFlow jsem vytvořil jako full-stack webovou aplikaci v Next.js. Pro správu databáze jsem použil Prisma ORM a Neon PostgreSQL. Aplikace umožňuje efektivně organizovat klienty, sledovat zakázky a spravovat důležité informace v přehledném rozhraní.",
    features: [
      "Správa klientů a jejich informací",
      "Přehled a organizace zakázek",
      "Moderní a responzivní uživatelské rozhraní",
      "Full-stack architektura s databází",
      "Rychlé a přehledné řízení pracovních procesů"
    ],
    shortDesc: "Moderní SaaS aplikace pro správu klientů, zakázek a pracovních procesů na jednom místě.",
    longDesc: "ClientFlow je moderní full-stack SaaS aplikace navržená pro efektivní správu klientů a zakázek. Cílem projektu bylo vytvořit přehledné a intuitivní prostředí, které uživatelům umožní mít důležité informace a pracovní procesy organizované na jednom místě. Aplikace kombinuje moderní frontend vytvořený v Next.js a Tailwind CSS s robustním backendem a databází PostgreSQL hostovanou na platformě Neon.",
    tech: [
      "Next.js",
      "Prisma",
      "Neon PostgreSQL",
      "Tailwind CSS",
      "Vercel"
    ],
    metrics: [
      { label: "Performance", value: 99, type: "circle" },
      { label: "Accessibility", value: 100, type: "circle" },
      { label: "Best Practices", value: 96, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/ClientFlow-desktop.png",
    liveLink: "https://clientflow-pink.vercel.app/",
    githubLink: "#",
    desktopImg: "/ClientFlow-desktop.png",
    tabletImg: "/ClientFlow-tablet.png",
    mobileImg: "/ClientFlow-mobile.png",
  },
  {
    id: 6,
    type: 'web',
    title: "BookingOS",
    category: "SaaS aplikace",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",

    challenge:
      "Vytvořit univerzální full-stack rezervační systém pro malé podniky poskytující služby, který umožní efektivní správu rezervací, zaměstnanců, služeb a dostupných termínů.",

    solution:
      "BookingOS jsem navrhl jako moderní SaaS aplikaci postavenou na Next.js a TypeScriptu. Backend využívá PostgreSQL databázi spravovanou pomocí Prisma ORM a REST API vytvořené pomocí Next.js Route Handlers. Systém obsahuje autentizaci, správu podniků, služeb, zaměstnanců, pracovních hodin a rezervační systém s backendovou kontrolou kolizí termínů.",

    features: [
      "Autentizace a správa uživatelských rolí",
      "Správa podniků, služeb a zaměstnanců",
      "Inteligentní výpočet dostupných termínů",
      "Rezervační systém s kontrolou kolizí",
      "Business dashboard se statistikami",
      "Kalendář s denním a týdenním pohledem",
      "REST API s validací pomocí Zod",
      "Responzivní moderní SaaS rozhraní"
    ],

    shortDesc:
      "Univerzální full-stack SaaS rezervační systém pro malé podniky poskytující služby.",

    longDesc:
      "BookingOS je moderní full-stack SaaS aplikace určená pro malé podniky, které potřebují efektivně spravovat své rezervace. Systém je navržen pro širokou škálu služeb, například kadeřnictví, kosmetické salony, psí salony, fitness trenéry nebo autoservisy. Business owner může spravovat svůj podnik, služby, zaměstnance, pracovní dobu a rezervace, zatímco zákazníci mohou jednoduše vybrat službu, zaměstnance, datum a dostupný čas. Důležitou součástí aplikace je backendová kontrola dostupnosti, která zabraňuje vytváření kolidujících rezervací.",

    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma ORM",
      "Zod",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 100, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/bookingos-desktop.png",

    liveLink: "https://booking-os-two.vercel.app/",
    githubLink: "#",

    desktopImg: "/bookingos-desktop.png",
    tabletImg: "/bookingos-tablet.png",
    mobileImg: "/bookingos-mobile.png",
  },
  {
    id: 7,
    type: 'web',
    title: "TechStore",
    category: "E-commerce",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",

    challenge:
      "Vytvořit kompletní moderní full-stack e-shop s elektronikou, který nebude pouze vizuální ukázkou, ale bude obsahovat skutečnou práci s databází, autentizací, košíkem, objednávkami a administračním systémem.",

    solution:
      "TechStore jsem navrhl jako moderní full-stack e-commerce aplikaci postavenou na Next.js a TypeScriptu. Frontend využívá Tailwind CSS, shadcn/ui a Framer Motion, zatímco backend je řešen pomocí Next.js Route Handlers a REST API. Data jsou ukládána v PostgreSQL databázi spravované pomocí Prisma ORM. Aplikace obsahuje autentizaci, správu produktů, košík, vícekrokový checkout, objednávky, uživatelský účet a samostatnou administraci.",

    features: [
      "Moderní responzivní e-shop s technologickým designem",
      "Vyhledávání, filtrování a řazení produktů",
      "Detailní produktové stránky s variantami a recenzemi",
      "Plně funkční nákupní košík",
      "Vícekrokový checkout se simulací platby",
      "Autentizace a správa uživatelských účtů",
      "Historie a správa objednávek",
      "Admin dashboard se statistikami a grafy",
      "CRUD správa produktů, kategorií a objednávek",
      "REST API s validací pomocí Zod"
    ],

    shortDesc:
      "Moderní full-stack e-commerce aplikace s produkty, košíkem, objednávkami, autentizací a administračním systémem.",

    longDesc:
      "TechStore je profesionální full-stack e-shop zaměřený na elektroniku a technologické produkty. Projekt simuluje reálnou e-commerce platformu a pokrývá celý proces od procházení produktů přes filtrování a nákup až po správu objednávek. Nepřihlášení uživatelé mohou pracovat s lokálním košíkem, zatímco data přihlášených uživatelů jsou ukládána do databáze. Součástí aplikace je také samostatný administrační dashboard, který umožňuje spravovat produkty, kategorie a objednávky a sledovat základní obchodní statistiky.",

    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "React Hook Form",
      "Zod",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 96, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/techstore-desktop.png",

    liveLink: "https://tech-store-ten-pink.vercel.app/",
    githubLink: "#",

    desktopImg: "/techstore-desktop.png",
    tabletImg: "/techstore-tablet.png",
    mobileImg: "/techstore-mobile.png",
  },
  {
    id: 8,
    type: 'web',
    title: "Brew & Bean",
    category: "E-commerce",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",

    challenge:
      "Vytvořit prémiový full-stack e-shop pro výběrovou kávu, který propojí moderní e-commerce funkcionalitu s výrazným artisan coffee designem a personalizovaným doporučením produktů.",

    solution:
      "Brew & Bean jsem vytvořil jako moderní full-stack e-commerce aplikaci postavenou na Next.js a TypeScriptu. PostgreSQL databáze je spravována pomocí Prisma ORM a backend využívá Next.js Route Handlers. Aplikace obsahuje kompletní e-commerce funkcionalitu, uživatelské účty, předplatné kávy, Coffee Finder s recommendation algoritmem a administrační systém pro správu produktů, objednávek a skladu.",

    features: [
      "Prémiový artisan coffee design",
      "E-shop s výběrovou kávou a kávovým vybavením",
      "Detailní informace o původu, odrůdě a zpracování kávy",
      "Coffee Finder s personalizovaným doporučením",
      "Kávové předplatné s možností pozastavení a zrušení",
      "Plně funkční košík a objednávkový systém",
      "Uživatelský účet s historií objednávek a předplatným",
      "Admin dashboard s analytikou",
      "Správa produktů, objednávek, předplatného a skladu",
      "REST API s validací pomocí Zod"
    ],

    shortDesc:
      "Prémiový full-stack e-shop s výběrovou kávou, předplatným a personalizovaným Coffee Finderem.",

    longDesc:
      "Brew & Bean je moderní full-stack e-commerce aplikace zaměřená na výběrovou kávu. Projekt kombinuje prémiový editorial design s reálnou e-commerce logikou a personalizovanými funkcemi. Uživatelé mohou procházet nabídku kávy, filtrovat produkty podle jejich vlastností, vytvářet objednávky a nastavit si pravidelné předplatné. Součástí projektu je také interaktivní Coffee Finder, který na základě preferencí uživatele doporučuje vhodné produkty. Administrace umožňuje spravovat produkty, objednávky, předplatné a skladové zásoby.",

    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "Zod",
      "React Hook Form",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 99, type: "circle" },
      { label: "Accessibility", value: 92, type: "circle" },
      { label: "Best Practices", value: 96, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/brew-and-bean-desktop.png",

    liveLink: "https://brew-and-bean-silk.vercel.app/",
    githubLink: "#",

    desktopImg: "/brew-and-bean-desktop.png",
    tabletImg: "/brew-and-bean-tablet.png",
    mobileImg: "/brew-and-bean-mobile.png",
  },
  {
    id: 9,
    type: 'web',
    title: "SupportDesk",
    category: "SaaS aplikace",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",

    challenge:
      "Vytvořit kompletní full-stack ticketovací systém pro zákaznickou podporu s různými uživatelskými rolemi, správou ticketů, konverzacemi a bezpečně řízenými oprávněními.",

    solution:
      "SupportDesk jsem navrhl jako moderní SaaS aplikaci postavenou na Next.js a TypeScriptu. Backend využívá Next.js Route Handlers, PostgreSQL a Prisma ORM. Aplikace obsahuje autentizaci, autorizaci podle uživatelských rolí, kompletní správu ticketů a konverzace mezi zákazníky a support agenty. Všechny důležité operace jsou validovány pomocí Zod a přístup k datům je omezen podle oprávnění uživatele.",

    features: [
      "Autentizace a autorizace podle uživatelských rolí",
      "Vytváření a správa zákaznických ticketů",
      "Konverzace mezi zákazníkem a support agentem",
      "Přiřazování ticketů jednotlivým agentům",
      "Správa statusů a priorit ticketů",
      "Pokročilé filtrování a vyhledávání ticketů",
      "Dashboard se statistikami a přehledem aktivity",
      "Role Customer, Support Agent a Admin",
      "REST API s validací pomocí Zod",
      "Bezpečná práce s PostgreSQL databází"
    ],

    shortDesc:
      "Moderní full-stack SaaS ticketovací systém pro efektivní správu zákaznické podpory.",

    longDesc:
      "SupportDesk je moderní full-stack SaaS aplikace určená pro správu zákaznické podpory a komunikace prostřednictvím ticketovacího systému. Zákazníci mohou vytvářet tickety, sledovat jejich stav, komunikovat se support týmem a uzavírat vyřešené požadavky. Support agenti mohou tickety spravovat, odpovídat na zprávy, měnit jejich priority a statusy. Administrátoři mají navíc přístup ke správě uživatelů, agentů a statistikám. Aplikace využívá role-based access control pro bezpečné omezení přístupu k jednotlivým funkcím a datům.",

    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma ORM",
      "Zod",
      "Next.js Route Handlers",
      "Auth.js",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 93, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/supportdesk-desktop.png",

    liveLink: "https://support-desk-lyart-phi.vercel.app/",
    githubLink: "#",

    desktopImg: "/supportdesk-desktop.png",
    tabletImg: "/supportdesk-tablet.png",
    mobileImg: "/supportdesk-mobile.png",
  },
  {
    id: 10,
    type: 'web',
    title: "PetMarket",
    category: "E-commerce",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",

    challenge:
      "Vytvořit moderní full-stack e-shop pro domácí mazlíčky s personalizovaným doporučením produktů podle profilu konkrétního zvířete.",

    solution:
      "PetMarket jsem navrhl jako kompletní full-stack e-commerce aplikaci postavenou na Next.js a TypeScriptu. Backend využívá Next.js Route Handlers, PostgreSQL a Prisma ORM. Kromě klasické e-commerce funkcionality obsahuje aplikace vlastní Pet Profile systém a recommendation engine, který doporučuje produkty podle typu zvířete, věku a velikosti.",

    features: [
      "Moderní a hravý e-commerce design",
      "Výběr produktů podle typu domácího mazlíčka",
      "Kompletní produktový katalog a filtrování",
      "Personalizované Pet Profiles",
      "Doporučení produktů podle vlastností mazlíčka",
      "Databázový košík pro přihlášené uživatele",
      "Vícekrokový checkout se simulací platby",
      "Uživatelský účet s adresami a historií objednávek",
      "Admin dashboard se správou produktů a skladu",
      "REST API s autorizací a Zod validací"
    ],

    shortDesc:
      "Moderní full-stack e-shop pro domácí mazlíčky s personalizovanými doporučeními produktů.",

    longDesc:
      "PetMarket je moderní full-stack e-commerce aplikace zaměřená na produkty pro psy, kočky a další domácí mazlíčky. Kromě klasického nákupního procesu nabízí unikátní funkci Pet Profile, kde si uživatel může vytvořit profil svého mazlíčka včetně typu zvířete, plemene, věku a velikosti. Recommendation systém následně využívá tyto informace k doporučení relevantních produktů. Součástí projektu je také kompletní správa objednávek, zákazníků, produktů, kategorií a skladových zásob prostřednictvím administračního dashboardu.",

    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "Zod",
      "React Hook Form",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 95, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/pet-market-desktop.png",

    liveLink: "https://pet-market-six.vercel.app/",
    githubLink: "#",

    desktopImg: "/pet-market-desktop.png",
    tabletImg: "/pet-market-tablet.png",
    mobileImg: "/pet-market-mobile.png",
  },
  {
    id: 11,
    type: 'web',
    title: "CineVibe - Filmový Match",
    category: "Zábavná aplikace",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",
    challenge: "Vytvořit zábavnou webovou aplikaci, která na základě uživatelských preferencí doporučí film a umožní sdílení výsledků s přáteli.",
    solution: "Použil jsem Next.js pro rychlé a interaktivní rozhraní. Implementoval jsem jednoduchý algoritmus pro doporučení filmů a možnost sdílení výsledků přes sociální sítě.",
    features: ["Personalizovaná doporučení", "Sdílení výsledků", "Rychlá a intuitivní navigace"],
    shortDesc: "Zábavná aplikace pro filmové nadšence s možností sdílení výsledků.",
    longDesc: "CineVibe je navrženo pro všechny, kteří hledají inspiraci pro večerní filmový zážitek. Uživatelé mohou zadat své oblíbené žánry a filmy, a aplikace jim nabídne personalizovaná doporučení, která mohou okamžitě sdílet s přáteli.",
    tech: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 93, type: "circle" },
      { label: "Accessibility", value: 95, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/cinevibe-desktop.png",
    liveLink: "https://cine-vibe-three.vercel.app/",
    githubLink: "https://github.com/IchHabeNicht05/CineVibe",
    desktopImg: "/cinevibe-desktop.png",
    tabletImg: "/cinevibe-tablet.png",
    mobileImg: "/cinevibe-mobile.png",
  },
  {
    id: 12,
    type: 'web',
    title: "HireFlow",
    category: "B2B SaaS",
    platform: "Next.js",
    role: "Full-Stack Developer",
    year: "2026",

    challenge:
      "Vytvořit profesionální B2B recruitment platformu, která firmám umožní spravovat pracovní pozice, kandidáty, hiring pipeline, pohovory a týmovou spolupráci v jednom centralizovaném prostředí.",

    solution:
      "HireFlow jsem navrhl jako komplexní full-stack ATS platformu pro firmy a recruitment týmy. Aplikace využívá Next.js, TypeScript, PostgreSQL a Prisma a poskytuje kompletní workflow od vytvoření pracovní pozice přes správu kandidátů až po pohovory a hiring. Součástí je Kanban hiring pipeline s drag & drop přesouváním kandidátů, týmové notes, interview scorecards, email abstraction, analytický dashboard a role-based access control. Data jsou izolována na úrovni organizace a backend využívá Zod validaci a server-side authorization.",

    features: [
      "Company workspace a správa organizace",
      "Role Owner, Admin, Recruiter, Hiring Manager a Interviewer",
      "Správa oddělení, členů týmu a oprávnění",
      "Vytváření a správa pracovních pozic",
      "Candidate profiles s CV, skills, zkušenostmi a odkazy",
      "CV upload abstraction připravená pro storage provider",
      "Kanban hiring pipeline s drag & drop",
      "Applied, Screening, Interview, Technical Interview, Final Interview, Offer, Hired a Rejected stages",
      "Interview scheduling a management",
      "Interview scorecards a hodnocení kandidátů",
      "Interní candidate notes pro recruitment tým",
      "Activity log všech důležitých změn",
      "Email system abstraction s development mock providerem",
      "Email templates pro application, interview, rejection a offer",
      "Recruitment analytics a profesionální dashboard",
      "Time to hire a conversion rate statistiky",
      "Candidates by source a pipeline distribution",
      "Organization isolation a role-based authorization",
      "REST API pomocí Next.js Route Handlers",
      "Validace formulářů pomocí Zod a React Hook Form"
    ],

    shortDesc:
      "Moderní B2B ATS platforma pro správu pracovních pozic, kandidátů, pohovorů a kompletního hiring procesu.",

    longDesc:
      "HireFlow je moderní full-stack recruitment platforma vytvořená jako ukázka komplexního B2B SaaS produktu. Platforma umožňuje firmám vytvářet pracovní pozice, spravovat kandidáty a organizovat celý hiring proces prostřednictvím Kanban pipeline. Recruitment týmy mohou plánovat pohovory, používat strukturované scorecards, přidávat interní notes a sledovat historii aktivit jednotlivých kandidátů. Dashboard poskytuje přehled o otevřených pozicích, počtu kandidátů, pohovorech, hires, time to hire, zdrojích kandidátů a konverzích. Backend je postavený na PostgreSQL a Prisma s důrazem na bezpečnost, organization isolation, RBAC a validaci API vstupů.",

    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "Zod",
      "React Hook Form",
      "Next.js Route Handlers",
      "Recharts",
      "Lucide Icons",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 96, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/hireflow-desktop.png",

    liveLink: "https://hire-flow-pi.vercel.app/",
    githubLink: "#",

    desktopImg: "/hireflow-desktop.png",
    tabletImg: "/hireflow-tablet.png",
    mobileImg: "/hireflow-mobile.png",
  },
  {
    id: 13,
    type: 'web',
    title: "UrbanWear",
    category: "E-commerce",
    platform: "Next.js",
    role: "Frontend a Backend Developer",
    year: "2026",

    challenge:
      "Vytvořit kompletní full-stack fashion e-shop s výrazně odlišným vizuálním stylem od technologického e-shopu a zároveň implementovat reálnou e-commerce logiku včetně produktových variant, skladu, wishlistu, košíku a objednávek.",

    solution:
      "UrbanWear jsem navrhl jako moderní full-stack e-commerce aplikaci postavenou na Next.js a TypeScriptu. Frontend využívá fashion editorial design s velkými fotografiemi, výraznou typografií, asymetrickými sekcemi a minimalistickým layoutem. Backend je propojen s PostgreSQL databází pomocí Prisma ORM a zajišťuje správu produktů, variant, skladu, wishlistů, košíků a objednávek. Aplikace obsahuje autentizaci, autorizaci podle rolí a administrační systém.",

    features: [
      "Fashion editorial design s unikátním vizuálním stylem",
      "Produktový katalog s velikostmi a barevnými variantami",
      "Detailní produktové stránky s image galerií",
      "Wishlist ukládaný do databáze",
      "Moderní slide-in nákupní košík",
      "Vícekrokový checkout se simulací platby",
      "Automatická aktualizace skladového množství po objednávce",
      "Správa uživatelského profilu, adres a objednávek",
      "Admin panel pro správu produktů a skladu",
      "Role-based access control a zabezpečené API"
    ],

    shortDesc:
      "Moderní full-stack fashion e-shop zaměřený na streetwear s produkty, variantami, wishlistem, košíkem a administračním systémem.",

    longDesc:
      "UrbanWear je profesionální full-stack e-commerce aplikace zaměřená na streetwear a urban fashion. Projekt kombinuje výrazný fashion editorial design s reálnou backendovou logikou. Uživatelé mohou procházet kolekce, vybírat velikosti a barvy produktů, ukládat oblíbené produkty do wishlistu a dokončit objednávku prostřednictvím vícekrokového checkoutu. Po vytvoření objednávky systém uloží data do databáze a aktualizuje skladové množství. Součástí aplikace je také administrační panel pro správu produktů, variant, skladu, objednávek a zákazníků.",

    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "Zod",
      "React Hook Form",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 99, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/urbanwear-desktop.png",

    liveLink: "https://urban-wear-seven.vercel.app/",
    githubLink: "#",

    desktopImg: "/urbanwear-desktop.png",
    tabletImg: "/urbanwear-tablet.png",
    mobileImg: "/urbanwear-mobile.png",
  },
  {
    id: 14,
    type: 'web',
    title: "Flow - Instalatérské služby",
    category: "Web pro instalatéry",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit moderní webovou prezentaci pro instalatérské služby, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem kontaktní formulář, sekci referencí a interaktivní mapu s lokalitou firmy.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce referencí a hodnocení"],
    shortDesc: "Moderní webová prezentace pro instalatérské služby s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 98, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "2/2", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/flow-instalater-desktop.png",
    liveLink: "https://flow-instalater.vercel.app/",
    githubLink: "#",
    desktopImg: "/flow-instalater-desktop.png",
    tabletImg: "/flow-instalater-tablet.png",
    mobileImg: "/flow-instalater-mobile.png",
  },
  {
    id: 15,
    type: 'web',
    title: "Topenářství - Therma Warmth Engineered",
    category: "Web pro topenářství",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit moderní webovou prezentaci pro topenářské služby, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem kontaktní formulář, sekci referencí a interaktivní mapu s lokalitou firmy.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce referencí a hodnocení"],
    shortDesc: "Moderní webová prezentace pro topenářské služby s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 100, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "3/3", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/therma-desktop.png",
    liveLink: "https://therma-five.vercel.app/",
    githubLink: "#",
    desktopImg: "/therma-desktop.png",
    tabletImg: "/therma-tablet.png",
    mobileImg: "/therma-mobile.png",
  },
  {
    id: 16,
    type: 'web',
    title: "MONOLIT STAVBY",
    category: "Web pro stavební firmu",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit moderní webovou prezentaci pro stavební firmu, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem kontaktní formulář, sekci referencí a interaktivní mapu s lokalitou firmy.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce referencí a hodnocení"],
    shortDesc: "Moderní webová prezentace pro stavební firmu s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 99, type: "circle" },
      { label: "Accessibility", value: 100, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" }, 
      { label: "Agentic Browsing", value: "3/3", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/monolit-desktop.png",
    liveLink: "https://monolit-rho.vercel.app/",
    githubLink: "#",
    desktopImg: "/monolit-desktop.png",
    tabletImg: "/monolit-tablet.png",
    mobileImg: "/monolit-mobile.png",
  },
  {
    id: 17,
    type: 'web',
    title: "Truhlářství Krčil",
    category: "Web pro řemeslníky",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit moderní webovou prezentaci pro truhlářství, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem sekci produktů, kontaktní formulář a informace o firmě.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce produktů a služeb"],
    shortDesc: "Moderní webová prezentace pro truhlářství s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["JavaScript", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 100, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" }, 
      { label: "Agentic Browsing", value: "3/3", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/truhlarstvi-desktop.png",
    liveLink: "https://truhlarstvi-krcil.vercel.app/",
    githubLink: "#",
    desktopImg: "/truhlarstvi-desktop.png",
    tabletImg: "/truhlarstvi-tablet.png",
    mobileImg: "/truhlarstvi-mobile.png",
  },
  {
    id: 18,
    type: 'web',
    title: "Motus - Autoservis",
    category: "Web pro autoservis",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit moderní webovou prezentaci pro autoservis, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem sekci služeb, kontaktní formulář a informace o firmě.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce služeb a referencí"],
    shortDesc: "Moderní webová prezentace pro autoservis s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 100, type: "circle" },
      { label: "Accessibility", value: 100, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "3/3", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/motus-desktop.png",
    liveLink: "https://motus-servis.vercel.app/",
    githubLink: "#",
    desktopImg: "/motus-desktop.png",
    tabletImg: "/motus-tablet.png",
    mobileImg: "/motus-mobile.png",
  },
  {
    id: 19,
    type: 'web',
    title: "Verde Studio - Zahradní architektura",
    category: "Web pro zahradnické služby",
    platform: "Next.js",
    role: "Frontend Developer",
    year: "2026",
    challenge: "Vytvořit moderní webovou prezentaci pro zahradní architekturu, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem sekci projektů, kontaktní formulář a informace o firmě.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce projektů a referencí"],
    shortDesc: "Moderní webová prezentace pro zahradní architekturu s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 96, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "3/3", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/verde-desktop.png",
    liveLink: "https://verde-studio-one.vercel.app/",
    githubLink: "#",
    desktopImg: "/verde-desktop.png",
    tabletImg: "/verde-tablet.png",
    mobileImg: "/verde-mobile.png",
  },
  {
    id: 20,
    type: 'web',
    title: "Tidy - Úklidová služba",
    category: 'Web pro úlidovou službu',
    platform: 'Next.js',
    role: 'Frontend Developer',
    year: '2026',
    challenge: "Vytvořit moderní webovou prezentaci pro úklidovou službu Tidy, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem sekci projektů, kontaktní formulář a informace o firmě.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce projektů a referencí"],
    shortDesc: "Moderní webová prezentace pro úklidoovu službu s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 96, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "3/3", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/tidy-desktop.png",
    liveLink: "https://tidy-livid.vercel.app/",
    githubLink: "#",
    desktopImg: "/tidy-desktop.png",
    tabletImg: "/tidy-tablet.png",
    mobileImg: "/tidy-mobile.png",
  },
  {
    id: 21,
    type: 'web',
    title: 'Roof North',
    category: 'Web pro pokrývačství střech',
    platform: 'Next.js',
    role: 'Frontend Developer',
    year: '2026',
    challenge: "Vytvořit moderní webovou prezentaci pro pokrývačství střech, která bude přehledná, rychlá a optimalizovaná pro vyhledávače.",
    solution: "Použil jsem Next.js pro rychlé načítání a SEO optimalizaci. Implementoval jsem sekci projektů, kontaktní formulář a informace o firmě.",
    features: ["Rychlá a responzivní prezentace", "Kontaktní formulář pro zákazníky", "Sekce projektů a referencí"],
    shortDesc: "Moderní webová prezentace pro pokrývačství s kontaktním formulářem.",
    longDesc: "Web navržený pro malé podnikatele, kteří chtějí být vidět online. Stránka je optimalizovaná pro mobilní zařízení a obsahuje všechny potřebné informace pro potenciální zákazníky, včetně kontaktních údajů a ukázek realizovaných projektů.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Performance", value: 96, type: "circle" },
      { label: "Accessibility", value: 98, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "3/3", type: "pill" }
    ],
    hasMultiDevice: true,
    image: "/roof-desktop.png",
    liveLink: "https://roof-north.vercel.app/",
    githubLink: "#",
    desktopImg: "/roof-desktop.png",
    tabletImg: "/roof-tablet.png",
    mobileImg: "/roof-mobile.png",
  },
    {
    id: 22,
    type: 'web',
    title: "GameVault",
    category: "Gaming platforma",
    platform: "Next.js",
    role: "Full-Stack Developer",
    year: "2026",

    challenge:
      "Vytvořit moderní full-stack gaming platformu, která nepůsobí jako databáze her, ale jako skutečný produkt: s cinematic vizuálem, 3D scénou řízenou scrollem, sociální vrstvou a reálnou prací s databází, autentizací a oprávněními.",

    solution:
      "GameVault jsem navrhl jako komplexní full-stack aplikaci postavenou na Next.js a TypeScriptu. Backend využívá PostgreSQL (Neon) s Prisma ORM a REST API vytvořené pomocí Next.js Route Handlers. Herní katalog se synchronizuje z veřejného RAWG API do vlastní databáze, takže aplikace za běhu nezávisí na externí službě. Úvodní sekce obsahuje 3D scénu v React Three Fiber, jejíž kamera, rotace i prstence reagují na scroll a pohyb myši. Scéna je device-aware, na slabších zařízeních automaticky snižuje rozlišení a počet částic a respektuje prefers-reduced-motion. Autentizace běží přes Auth.js s rolemi USER, MODERATOR a ADMIN, vstupy validuje Zod a veřejné endpointy chrání rate limiting.",

    features: [
      "Cinematic hero s 3D scénou v React Three Fiber řízenou scrollem a myší",
      "Device-aware 3D (adaptivní DPR, počet částic a stíny) s podporou reduced motion",
      "Herní katalog synchronizovaný z RAWG API",
      "Detail hry s trailerem, asymetrickou galerií screenshotů a lightboxem",
      "Knihovna her se stavy Playing, Completed, Backlog a progress trackingem 0–100 %",
      "Wishlist, hodnocení 1–10 a recenze se spoiler tagem",
      "Lajky a komentáře u recenzí",
      "Follow systém a activity feed komunity",
      "Gaming profil se statistikami a grafy v Recharts",
      "Achievement systém ve stylu sběratelských karet s tiery Bronze až Platinum",
      "Command Search přes ⌘K / Ctrl+K s live výsledky a klávesovou navigací",
      "Vyhledávání a filtrování podle žánru, platformy a roku vydání",
      "Admin panel s moderací uživatelů, recenzí a nahlášení",
      "Role-based access control a ochrana API endpointů",
      "Rate limiting citlivých endpointů",
      "REST API s validací pomocí Zod"
    ],

    shortDesc:
      "Cinematic gaming platforma s 3D úvodem, herní knihovnou, recenzemi, achievementy a sociální komunitou.",

    longDesc:
      "GameVault je full-stack gaming platforma vytvořená jako technicky náročná ukázka produktu, který spojuje cinematic design, 3D a komunitní funkce. Uživatelé mohou objevovat hry, budovat si knihovnu s procentuálním postupem, hodnotit tituly, psát recenze a sledovat ostatní hráče. Každý profil obsahuje statistiky, oblíbený žánr, průměrné hodnocení a odemčené achievementy. Úvodní stránka je postavená jako scroll-driven cesta do 3D trezoru, kde se kamera propadá do scény a odhaluje jednotlivé kapitoly příběhu. Za rozhraním stojí PostgreSQL databáze s Prisma ORM, rozdělená autentizace pro Edge middleware a Node.js runtime, role-based oprávnění a administrace s moderací obsahu.",

    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Radix UI",
      "Framer Motion",
      "Three.js",
      "React Three Fiber",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "Zod",
      "React Hook Form",
      "Recharts",
      "Upstash Redis",
      "RAWG API",
      "Lucide Icons",
      "Neon",
      "Vercel"
    ],

    metrics: [
      { label: "Performance", value: 95, type: "circle" },
      { label: "Accessibility", value: 87, type: "circle" },
      { label: "Best Practices", value: 100, type: "circle" },
      { label: "SEO", value: 100, type: "circle" },
      { label: "Agentic Browsing", value: "1/2", type: "pill" }
    ],

    hasMultiDevice: true,

    image: "/gamevault-desktop.png",

    liveLink: "https://game-vault-rho-six.vercel.app/",
    githubLink: "https://github.com/IchHabeNicht05/GameVault",

    desktopImg: "/gamevault-desktop.png",
    tabletImg: "/gamevault-tablet.png",
    mobileImg: "/gamevault-mobile.png",
  },
  {
    id: 'video-1',
    type: 'video',
    title: 'Dokument: Nejhorší období historie',
    category: 'Střih videa',
    shortDesc: 'Atmosférický historický střih s důrazem na filmový color grading a zvukový design.',
    tech: ['DaVinci Resolve'],
    image: '/thumb_1.webp',
    videoUrl: "https://www.youtube.com/embed/OoRRRd2NSWI",
    youtubeLink: "https://www.youtube.com/watch?v=OoRRRd2NSWI&t",
    fps: '60',
    role: 'Video Editor',
    features: ['Filmový Color Grading', 'Hluboký Sound Design', 'Informativní Motion Graphics'],
    resolution: '1920x1080',
    duration: '12 minut',
    challenge: "Udržet divákovu pozornost po celých 12 minut u historického tématu pomocí správného tempa střihu a vtahující atmosféry.",
    solution: "V DaVinci Resolve jsem zkombinoval dynamic grading pro temnější nádech obrazu, vystavěl vrstvený zvukový design na pozadí a přidal grafické prvky, které zvýrazňují klíčová fakta."
  },
  {
    id: 'video-2',
    type: 'video',
    title: 'Dokument: První světová válka',
    category: 'Střih videa',
    shortDesc: 'Výpravný dvacetiminutový střih s důrazem na gradaci děje a restaurování zvuku.',
    tech: ['DaVinci Resolve'],
    image: '/thumb_2.webp',
    youtubeLink: "https://www.youtube.com/watch?v=q-KYZYWey-o&t",
    videoUrl: "https://www.youtube.com/embed/q-KYZYWey-o",
    fps: '60',
    role: 'Video Editor',
    features: ['Restaurování audia', 'Gradace filmového děje', 'Práce s archivními materiály'],
    resolution: '1920x1080',
    duration: '20 minut',
    challenge: "Zpracovat obrovské množství archivních materiálů do jednoho plynulého a srozumitelného příběhu, který diváka nepustí.",
    solution: "Provedl jsem pečlivou selekci historických záběrů, vyčistil doprovodné audio stopy a pomocí precizního střihu do rytmu hudby vytvořil silný emotivní zážitek."
  },
  {
    id: 'video-3',
    type: 'video',
    title: 'Herní sestřih: Komunitní Highlights',
    category: 'Střih videa',
    shortDesc: 'Zábavný, rychlý a úderný střih plný efektů a memů pro Twitch a YouTube.',
    tech: ['Sony Vegas Pro'],
    image: '/thumb_3.webp',
    youtubeLink: "https://www.youtube.com/watch?v=In89n4n0UrY",
    videoUrl: "https://www.youtube.com/embed/In89n4n0UrY",
    fps: '60',
    role: 'Video Editor',
    features: ['Rychlý dynamický střih', 'Zábavné vizuální efekty', 'Přesný střih na beat hudby'],
    resolution: '1920x1080',
    duration: '15 minut',
    challenge: "Přetvořit hodiny dlouhého záznamu ze streamu do patnáctiminutové jízdy, která bude bavit od první do poslední sekundy.",
    solution: "Vybral jsem ty nejvtipnější a nejakčnější momenty, které jsem podtrhl zoomy, zvukovými efekty a populárními internetovými memy pro maximální pobavení diváků."
  }
];