export type Language = "ar" | "en" | "fr";

export type TranslationContent = {
  common: {
    languageName: string;
  };
  navigation: {
    home: string;
    solutions: string;
    industries: string;
    success: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { label: string; value: string }[];
  };
  highlights: {
    title: string;
    cards: { title: string; description: string }[];
  };
  solutions: {
    title: string;
    subtitle: string;
    categories: {
      name: string;
      description: string;
      features: string[];
    }[];
  };
  industries: {
    title: string;
    subtitle: string;
    sectors: { name: string; description: string }[];
  };
  showcase: {
    title: string;
    subtitle: string;
    projects: {
      title: string;
      result: string;
      impact: string;
      metrics: string;
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      phone: string;
      company: string;
      message: string;
      submit: string;
      success: string;
      error: string;
      fieldError: string;
    };
    officesTitle: string;
    offices: { city: string; address: string; phone: string }[];
  };
  footer: {
    rights: string;
    links: { label: string; href: string }[];
  };
};

export const defaultLanguage: Language = "ar";

export const directions: Record<Language, "ltr" | "rtl"> = {
  ar: "rtl",
  en: "ltr",
  fr: "ltr",
};

export const languages: { code: Language; label: string }[] = [
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
];

export const translations: Record<Language, TranslationContent> = {
  ar: {
    common: {
      languageName: "العربية",
    },
    navigation: {
      home: "الرئيسية",
      solutions: "الحلول",
      industries: "القطاعات",
      success: "قصص النجاح",
      contact: "تواصل معنا",
    },
    hero: {
      badge: "شريكك للتحول التجاري والصناعي",
      title: "نقود التحول الصناعي والتجاري بذكاء رقمي وخبرة تنفيذية عميقة",
      subtitle:
        "نصمم حلولاً متكاملة للتصنيع، وإدارة سلسلة الإمداد، والتجارة الذكية، مع دعم متعدد اللغات وفريق متخصص يعمل معك من التخطيط حتى التشغيل الكامل.",
      primaryCta: "ابدأ مشروعك الآن",
      secondaryCta: "استكشف حلولنا",
      stats: [
        { label: "سنوات الخبرة", value: "15+" },
        { label: "العمليات الرقمية", value: "120+" },
        { label: "نسبة رضا العملاء", value: "97%" },
      ],
    },
    highlights: {
      title: "حلول متكاملة للنمو والتوسع",
      cards: [
        {
          title: "منصة تحكم موحدة",
          description:
            "متابعة أداء العمليات الصناعية وسلسلة التوريد والمبيعات في لوحة بيانات واحدة مدعومة بالذكاء الاصطناعي.",
        },
        {
          title: "أتمتة ذكية",
          description:
            "نقاط تكامل جاهزة مع أنظمة ERP وMES وCRM لتسريع الإنتاج وتقليل الأخطاء التشغيلية.",
        },
        {
          title: "تحليلات تنبؤية",
          description:
            "نماذج تحليل متقدمة للتنبؤ بالطلب وإدارة المخزون وتحديد فرص التوسع التجاري.",
        },
      ],
    },
    solutions: {
      title: "حلول تجارية وصناعية متخصصة",
      subtitle:
        "نغطي دورة العمل الكاملة من إدارة المواد الخام وحتى البيع متعدد القنوات بدعم مستمر بعد الإطلاق.",
      categories: [
        {
          name: "التحول الصناعي",
          description:
            "من التحليل الهندسي إلى تنفيذ أنظمة الإنتاج الذكية، مع مراقبة الجودة في الوقت الحقيقي.",
          features: [
            "تركيب MES متكامل مع إنترنت الأشياء",
            "نمذجة خطوط الإنتاج ثلاثية الأبعاد",
            "نظام صيانة تنبؤية للمعدات",
          ],
        },
        {
          name: "التجارة الرقمية",
          description:
            "منصات تجارة إلكترونية B2B وB2C متعددة اللغات مع إدارة أسعار وعقود مرنة.",
          features: [
            "بوابات دفع وتحصيل متعددة العملات",
            "متاجر رقمية للعلامات الصناعية",
            "إدارة عروض ترويجية للموزعين",
          ],
        },
        {
          name: "سلسلة الإمداد الذكية",
          description:
            "رؤية شاملة للمخزون، والنقل، والموردين، مدعومة بتحليلات تنبؤية.",
          features: [
            "لوحات مراقبة في الوقت الحقيقي",
            "خوارزميات تحسين المخزون",
            "تكامل مباشر مع المستودعات الذكية",
          ],
        },
      ],
    },
    industries: {
      title: "نخدم قطاعات حيوية",
      subtitle:
        "نطور حلولنا لتتناسب مع متطلبات القطاعات المختلفة، مع فهم عميق للتحديات التنظيمية والتشغيلية.",
      sectors: [
        { name: "الصناعات التحويلية", description: "إدارة الإنتاج، تتبع الجودة، أتمتة خطوط التجميع." },
        { name: "الطاقة والبتروكيماويات", description: "لوحات مراقبة السلامة، إدارة الصيانة، تحسين الإنتاج." },
        { name: "اللوجستيات وسلاسل الإمداد", description: "تخطيط الشبكات، تتبع النقل، إدارة المستودعات." },
        { name: "التجزئة والتوزيع", description: "قنوات بيع موحدة، إدارة عروض، برامج ولاء للموزعين." },
      ],
    },
    showcase: {
      title: "نتائج مثبتة على أرض الواقع",
      subtitle:
        "نعمل بشراكات طويلة مع عملائنا ونقيس الأداء بمؤشرات واضحة قبل وبعد التنفيذ.",
      projects: [
        {
          title: "رقمنة مصنع قطع غيار سيارات",
          result: "زيادة إنتاجية الخطوط بنسبة 32% خلال 6 أشهر",
          impact: "تكامل كامل بين MES ونظام المستودعات وأجهزة إنترنت الأشياء.",
          metrics: "تراجع الهدر التشغيلي بنسبة 18% وإغلاق تقارير الجودة في 6 دقائق.",
        },
        {
          title: "منصة تجارة B2B متعددة اللغات",
          result: "إطلاق متاجر إلكترونية في 3 دول خلال 4 أشهر",
          impact: "دعم تلقائي للأسعار المتغيرة حسب العقود والمناطق.",
          metrics: "ارتفاع معدل الطلبات الشهرية بنسبة 41% خلال الربع الأول.",
        },
        {
          title: "نظام تخطيط سلسلة الإمداد",
          result: "تقليص التكاليف اللوجستية بنسبة 22%",
          impact: "تحسين عمليات الشراء والتوزيع عبر لوحة قيادة شاملة.",
          metrics: "قدرة تنبؤ بالطلب بدقة 92% باستخدام التحليلات.",
        },
      ],
    },
    contact: {
      title: "فلنخطط للخطوة التالية",
      subtitle:
        "شاركنا أهدافك التجارية أو الصناعية، وسيقوم فريقنا المتخصص بتحليل الوضع وتقديم خارطة طريق خلال 5 أيام عمل.",
      form: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        company: "الشركة",
        message: "كيف يمكننا مساعدتك؟",
        submit: "إرسال الطلب",
        success: "تم استلام طلبك بنجاح، سنعاود الاتصال بك خلال وقت قصير.",
        error: "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى لاحقًا.",
        fieldError: "يرجى تعبئة الحقول الإلزامية.",
      },
      officesTitle: "مكاتبنا الإقليمية",
      offices: [
        { city: "دبي، الإمارات", address: "مدينة دبي الصناعية، مبنى الابتكار 3", phone: "+971 4 555 0198" },
        { city: "الرياض، السعودية", address: "المنطقة الصناعية الثانية، برج الأعمال", phone: "+966 11 340 2280" },
        { city: "الدار البيضاء، المغرب", address: "الحي الصناعي بنسليمان، مجمع 12", phone: "+212 5 22 110 765" },
      ],
    },
    footer: {
      rights: "© 2025 شركة المحيط الصناعي. جميع الحقوق محفوظة.",
      links: [
        { label: "سياسة الخصوصية", href: "#privacy" },
        { label: "شروط الخدمة", href: "#terms" },
        { label: "خريطة الموقع", href: "#sitemap" },
      ],
    },
  },
  en: {
    common: {
      languageName: "English",
    },
    navigation: {
      home: "Home",
      solutions: "Solutions",
      industries: "Industries",
      success: "Success Stories",
      contact: "Contact",
    },
    hero: {
      badge: "Your commercial and industrial evolution partner",
      title: "We accelerate industrial and commercial transformation with intelligent digital execution",
      subtitle:
        "From smart manufacturing to unified commerce, we deliver multilingual, end-to-end programs that connect strategy, technology, and operations.",
      primaryCta: "Launch your project",
      secondaryCta: "Discover our solutions",
      stats: [
        { label: "Years of experience", value: "15+" },
        { label: "Digital operations delivered", value: "120+" },
        { label: "Client satisfaction", value: "97%" },
      ],
    },
    highlights: {
      title: "Integrated growth and expansion stack",
      cards: [
        {
          title: "Unified control center",
          description:
            "Monitor production, supply chain, and omnichannel commerce performance through AI-assisted dashboards.",
        },
        {
          title: "Smart automation",
          description:
            "Prebuilt connectors for ERP, MES, and CRM systems to reduce operational friction and accelerate delivery.",
        },
        {
          title: "Predictive intelligence",
          description:
            "Advanced analytics to forecast demand, optimize inventory, and identify new commercial opportunities.",
        },
      ],
    },
    solutions: {
      title: "Purpose-built business and industrial solutions",
      subtitle:
        "We design every engagement to cover the full lifecycle—from raw material planning to multichannel sales execution.",
      categories: [
        {
          name: "Industrial transformation",
          description:
            "Engineering assessments, connected factory deployments, and continuous production insight.",
          features: [
            "IoT-enabled MES rollouts",
            "Digital twins for production lines",
            "Predictive maintenance orchestration",
          ],
        },
        {
          name: "Digital commerce",
          description:
            "Multilingual B2B and B2C platforms with flexible pricing structures tailored to distributors and partners.",
          features: [
            "Multi-currency payments and collections",
            "Branded industrial storefronts",
            "Distributor promotion management",
          ],
        },
        {
          name: "Smart supply chain",
          description:
            "Connected planning across suppliers, logistics, and warehouse operations with predictive analytics.",
          features: [
            "Real-time control tower dashboards",
            "Inventory optimization models",
            "Direct integration with automated warehouses",
          ],
        },
      ],
    },
    industries: {
      title: "Serving mission-critical sectors",
      subtitle:
        "Our teams operate inside heavily regulated environments with a deep understanding of compliance and operations.",
      sectors: [
        { name: "Discrete manufacturing", description: "Production management, quality traceability, assembly automation." },
        { name: "Energy & petrochemicals", description: "Safety dashboards, maintenance planning, production optimization." },
        { name: "Logistics & supply chain", description: "Network design, transport tracking, warehouse visibility." },
        { name: "Retail & distribution", description: "Unified selling, promotion control, distributor loyalty programs." },
      ],
    },
    showcase: {
      title: "Proven field results",
      subtitle:
        "We measure progress with clear KPIs, benchmarking every initiative before and after deployment.",
      projects: [
        {
          title: "Automotive spare parts digitization",
          result: "32% productivity uplift within six months",
          impact: "End-to-end integration between MES, WMS, and IoT devices.",
          metrics: "18% operational waste reduction and six-minute quality reporting cycle.",
        },
        {
          title: "Multilingual B2B commerce launch",
          result: "Opened digital channels across three countries in four months",
          impact: "Dynamic pricing by contract, region, and partner segments.",
          metrics: "41% growth in monthly orders within the first quarter.",
        },
        {
          title: "Supply chain planning overhaul",
          result: "Reduced logistics cost base by 22%",
          impact: "Holistic procurement and distribution control tower analytics.",
          metrics: "92% forecast accuracy using predictive demand models.",
        },
      ],
    },
    contact: {
      title: "Let’s plan the next step",
      subtitle:
        "Share your commercial or industrial goals and our specialists will deliver an actionable roadmap within five business days.",
      form: {
        name: "Full name",
        email: "Email",
        phone: "Phone number",
        company: "Company",
        message: "How can we help?",
        submit: "Submit request",
        success: "We’ve received your inquiry and will respond shortly.",
        error: "Something went wrong. Please try again later.",
        fieldError: "Please fill in the required fields.",
      },
      officesTitle: "Regional offices",
      offices: [
        { city: "Dubai, UAE", address: "Dubai Industrial City, Innovation Building 3", phone: "+971 4 555 0198" },
        { city: "Riyadh, KSA", address: "Second Industrial Zone, Business Tower", phone: "+966 11 340 2280" },
        { city: "Casablanca, Morocco", address: "Benslimane Industrial Park, Complex 12", phone: "+212 5 22 110 765" },
      ],
    },
    footer: {
      rights: "© 2025 Oceanic Industries. All rights reserved.",
      links: [
        { label: "Privacy policy", href: "#privacy" },
        { label: "Terms of service", href: "#terms" },
        { label: "Sitemap", href: "#sitemap" },
      ],
    },
  },
  fr: {
    common: {
      languageName: "Français",
    },
    navigation: {
      home: "Accueil",
      solutions: "Solutions",
      industries: "Secteurs",
      success: "Études de cas",
      contact: "Contact",
    },
    hero: {
      badge: "Votre partenaire pour la transformation commerciale et industrielle",
      title: "Nous accélérons la transformation industrielle grâce à une exécution numérique intelligente",
      subtitle:
        "Nous concevons des programmes multilingues de bout en bout qui connectent stratégie, technologie et performance opérationnelle.",
      primaryCta: "Lancer votre projet",
      secondaryCta: "Voir nos solutions",
      stats: [
        { label: "Années d'expérience", value: "15+" },
        { label: "Opérations numérisées", value: "120+" },
        { label: "Satisfaction clients", value: "97%" },
      ],
    },
    highlights: {
      title: "Une plateforme intégrée pour la croissance",
      cards: [
        {
          title: "Centre de contrôle unifié",
          description:
            "Surveillez la production, la chaîne d'approvisionnement et la vente omnicanale avec des tableaux de bord assistés par IA.",
        },
        {
          title: "Automatisation intelligente",
          description:
            "Connecteurs prêts à l'emploi pour ERP, MES et CRM afin de réduire les frictions et gagner en rapidité.",
        },
        {
          title: "Intelligence prédictive",
          description:
            "Analyses avancées pour prévoir la demande, optimiser les stocks et saisir de nouvelles opportunités commerciales.",
        },
      ],
    },
    solutions: {
      title: "Solutions industrielles et commerciales sur mesure",
      subtitle:
        "Nous couvrons tout le cycle de vie, de la planification des matières premières à la vente multicanale.",
      categories: [
        {
          name: "Transformation industrielle",
          description:
            "Diagnostics techniques, usines connectées et visibilité continue sur la production.",
          features: [
            "Déploiement MES activé IoT",
            "Jumeaux numériques des lignes de production",
            "Maintenance prédictive orchestrée",
          ],
        },
        {
          name: "Commerce numérique",
          description:
            "Plateformes B2B et B2C multilingues avec tarification flexible pour les distributeurs.",
          features: [
            "Paiements multi-devises",
            "Boutiques industrielles personnalisées",
            "Gestion des promotions distributeurs",
          ],
        },
        {
          name: "Chaîne d'approvisionnement intelligente",
          description:
            "Planification connectée entre fournisseurs, logistique et entrepôts avec analyses prédictives.",
          features: [
            "Tours de contrôle en temps réel",
            "Modèles d'optimisation des stocks",
            "Intégration aux entrepôts automatisés",
          ],
        },
      ],
    },
    industries: {
      title: "Des secteurs critiques accompagnés",
      subtitle:
        "Nous opérons dans des environnements réglementés avec une compréhension approfondie des contraintes.",
      sectors: [
        { name: "Industrie manufacturière", description: "Gestion de production, traçabilité qualité, automatisation d'assemblage." },
        { name: "Énergie & pétrochimie", description: "Tableaux de bord sécurité, planification maintenance, optimisation production." },
        { name: "Logistique & supply chain", description: "Conception réseau, suivi transport, visibilité entrepôt." },
        { name: "Distribution & retail", description: "Vente unifiée, pilotage promotions, programmes de fidélité distributeurs." },
      ],
    },
    showcase: {
      title: "Des résultats mesurables",
      subtitle:
        "Chaque initiative est évaluée par des indicateurs précis avant et après la mise en œuvre.",
      projects: [
        {
          title: "Digitalisation d'une usine automobile",
          result: "32 % d'augmentation de productivité en six mois",
          impact: "Intégration complète entre MES, WMS et capteurs IoT.",
          metrics: "18 % de réduction des déchets opérationnels et reporting qualité en six minutes.",
        },
        {
          title: "Lancement d'un commerce B2B multilingue",
          result: "Déploiement dans trois pays en quatre mois",
          impact: "Tarification dynamique selon contrats, régions et segments.",
          metrics: "41 % de croissance des commandes mensuelles au premier trimestre.",
        },
        {
          title: "Refonte de la planification supply chain",
          result: "Réduction des coûts logistiques de 22 %",
          impact: "Tour de contrôle achats-distribution avec analyses avancées.",
          metrics: "92 % de précision de prévision grâce aux modèles prédictifs.",
        },
      ],
    },
    contact: {
      title: "Planifions votre prochaine étape",
      subtitle:
        "Partagez vos objectifs commerciaux ou industriels et recevez un plan d'action en cinq jours ouvrables.",
      form: {
        name: "Nom complet",
        email: "Email",
        phone: "Téléphone",
        company: "Entreprise",
        message: "Comment pouvons-nous aider ?",
        submit: "Envoyer",
        success: "Votre demande a été reçue, nous vous contacterons rapidement.",
        error: "Une erreur est survenue. Veuillez réessayer plus tard.",
        fieldError: "Veuillez remplir les champs requis.",
      },
      officesTitle: "Bureaux régionaux",
      offices: [
        { city: "Dubaï, EAU", address: "Dubai Industrial City, Innovation Building 3", phone: "+971 4 555 0198" },
        { city: "Riyad, Arabie Saoudite", address: "Zone industrielle 2, Tour des affaires", phone: "+966 11 340 2280" },
        { city: "Casablanca, Maroc", address: "Parc industriel Benslimane, Complexe 12", phone: "+212 5 22 110 765" },
      ],
    },
    footer: {
      rights: "© 2025 Oceanic Industries. Tous droits réservés.",
      links: [
        { label: "Politique de confidentialité", href: "#privacy" },
        { label: "Conditions d'utilisation", href: "#terms" },
        { label: "Plan du site", href: "#sitemap" },
      ],
    },
  },
};

export const isLanguage = (value: string): value is Language =>
  value === "ar" || value === "en" || value === "fr";

export const getTranslation = (lang: Language) => translations[lang];
