export type Lang = "ar" | "en" | "zh";
export type CategoryId = "inverters" | "panels" | "batteries";

export interface ArticleParagraph {
  type?: "text" | "quote" | "list";
  content: string | string[];
}

export interface Article {
  id: string;
  category: CategoryId;
  hook: string;
  paragraphs: ArticleParagraph[];
}

export const CATEGORY_IDS: (CategoryId | "all")[] = [
  "all",
  "inverters",
  "panels",
  "batteries",
];

export const ARTICLES: Record<Lang, Article[]> = {
  ar: [
    {
      id: "batteries-1",
      category: "batteries",
      hook: "هل تعرف ما الذي تدفعه فعلاً عندما تشتري بطارية؟ الاسم وحده لا يخبرك بالخلايا الداخلية ولا بلوحة الحماية ولا بعمر الدورة. نحن سنخبرك.",
      paragraphs: [
        {
          type: "text",
          content:
            "في عالم البطاريات، الاسم التجاري ليس دليلاً كافياً. فهناك إصدارات كثيرة تصل من الصين والدول المجاورة، تختلف في الخلايا الداخلية، ولوحة الحماية، ودورة الشحن، والتحمل الحراري، وجودة الاختبارات النهائية. مزايا فنية وتقنية كثيرة لا تجدها في الكتالوج، ولا يوضحها كثير من الشركات أو المستوردين.",
        },
        {
          type: "text",
          content:
            "في مجموعة قدور نؤمن أن القرار الصحيح يبدأ من المعلومة الصحيحة. لذلك سنضع على موقعنا الإلكتروني تفاصيل دقيقة تساعد المهندس والتاجر والزبون على قراءة المنتج قبل شرائه: ما الذي يفرق بين بطارية وأخرى؟ وأين تظهر العلامات الحقيقية للجودة؟ وأي الأرقام يجب أن تتوقف عندها؟",
        },
        {
          type: "quote",
          content: "نحن لا نكتفي بالعرض… نحن نكشف ما وراء العرض.",
        },
        {
          type: "text",
          content:
            "تابعوا موقعنا الإلكتروني. التفاصيل الفنية القادمة ستغير طريقة اختياركم.",
        },
      ],
    },
    {
      id: "batteries-2",
      category: "batteries",
      hook: "الخلية التي تشتريها ليست الخلية التي تظنها. والسبب… تركيبة لا يذكرها الكتالوج.",
      paragraphs: [
        {
          type: "text",
          content:
            "الخلية بالنسبة للتركيب الكيميائي الخاص بخلايا فوسفات الحديد (LiFePO4) ليست سواء بين الشركات المصنعة. لكل شركة أسرارها في التركيبة الكيميائية الخاصة بها. لكن هناك شركات معروفة دولياً من ناحية تصنيف براءة الاختراع، وغير معروفة بالقدر نفسه في التصنيع التجاري.",
        },
        {
          type: "text",
          content:
            "تُبقي بعض الشركات الحائزة على براءة الاختراع، على مواقعها، نقاطاً وتركيبات كيميائية منشورة بمعلومات قليلة، وربما نادرة، فيما يخص التفصيل الأولي من ناحية الفاعلية والعمر الافتراضي للخلايا.",
        },
        {
          type: "text",
          content: "يتبع.",
        },
        {
          type: "text",
          content: ": المقاومة الفعلية للخلايا",
        },
        {
          type: "text",
          content:
            "لا تستطيع أي شركة من الشركات الكبرى أن تعطيك بدقة وشرحاً تفصيلياً لمقاومة الخلايا إلا ضمن سعات متقاربة جداً. والمقاومة تلعب دوراً كبيراً أثناء التصنيع والتشغيل والعمر الافتراضي لدورة الخلية. بمعنى أصح: المقاومة غير ثابتة من وقت التصنيع، مروراً بدورات الشحن والتفريغ.",
        },
        {
          type: "text",
          content: "يتبع.",
        },
        {
          type: "text",
          content:
            "المقاومة الأومية أمر حساس وخطير ومفصلي، مرتبط جزئياً بالنهج الكيميائي وسلوك الخلية أثناء عمليات الشحن والتفريغ، ويتعلق بدرجات الحرارة. وهي أيضاً عامل مؤثر في الوضع الكيميائي عند درجات التشغيل المنخفضة والعالية والقصوى.",
        },
        {
          type: "text",
          content:
            "في النتيجة، ظروف التشغيل تجعلنا نهتم بالتركيبة الكيميائية، والمقاومة الأومية، ودرجة الحرارة. فلا بد أن تتوفر في الخلية جميع المعلومات المذكورة سابقاً من أجل التصنيف، وزيادة القدرة، والعمر الافتراضي.",
        },
        {
          type: "text",
          content:
            "الغرض واضح: أن تعرف أن الاسم وحده لا يكفي، وأن الخلية تُقرأ بتركيبها الكيميائي، ومقاومتها الأومية، وسلوكها الحراري، لا بغلافها فقط.",
        },
      ],
    },
    {
      id: "panels-1",
      category: "panels",
      hook: "رقم واحد قد يغير طريقة شرائك للألواح الشمسية: 5–10% فقط.",
      paragraphs: [
        {
          type: "text",
          content:
            "في أسواق الشرق الأوسط، وخصوصاً سوريا ولبنان والعراق، ما يصل من الألواح الشمسية لا يعكس دائماً ما تعلنه الشركات. وبحسب المعطيات التي نعمل عليها، فإن النسبة الأصلية من الألواح الصادرة من الشركات في الصين لا تتجاوز 5 إلى 10%، في حين تدخل النسبة الأكبر ضمن مسارات ومنتجات لا تحمل المواصفات نفسها.",
        },
        {
          type: "text",
          content:
            "لن نستخدم لغة التخويف. سنعطيك المعايير التي تحمي قرارك: كفاءة الخلايا، جودة التغليف، تطابق الأرقام التسلسلية، اختبارات الحرارة والرطوبة، وطريقة قراءة بيانات اللوح. هذه التفاصيل هي الفارق بين لوح يعمل سنوات ولوح يستهلك ميزانيتك مبكراً.",
        },
        {
          type: "text",
          content:
            "في مجموعة قدور سنكشف تباعاً ما لا يُقال بصراحة، ونضع بين يديك معلومات فنية دقيقة تنير الطريق.",
        },
        {
          type: "text",
          content: "ابقَ قريباً من موقعنا. التفاصيل الكاملة قادمة.",
        },
      ],
    },
    {
      id: "inverters-1",
      category: "inverters",
      hook: "هل تعرف ما الذي يخفيه المستورد عن الإنفرتر الذي تدفع ثمنه؟ جودة المكونات، ومعايير الحماية، ونتائج الاختبارات… أسرار لا تجدها في الكتالوج. نحن سنخبرك.",
      paragraphs: [
        {
          type: "text",
          content:
            "في مدينة شنزن وحدها نحو 1500 مصنع صغير ومتوسط وكبير، وكثير من العلامات العالمية لها حضور تصنيعي في الصين. لكن الفارق بين إنفرتر وآخر لا يظهر في الشعار، بل في الكفاءة، وجودة المكونات الداخلية، وأنظمة الحماية، واستقرار التردد، ونتائج الاختبارات. هذه التفاصيل لا يشرحها كثير من الموردين، ولا تجدها في الكتالوج.",
        },
        {
          type: "text",
          content:
            "في مجموعة قدور نختص بالعاكسات ومواصفاتها، وسنضع تباعاً على موقعنا الإلكتروني ما يساعد المهندس والزبون العادي على قراءة المنتج بعين فنية، لا بعين الاسم التجاري فقط: من أين جاءت المكونات؟ وكيف تم اختبار الجهاز؟ وما معايير الحماية الحقيقية؟",
        },
        {
          type: "quote",
          content:
            "المعرفة الفنية ليست رفاهية… إنها خط الدفاع الأول عن قرارك.",
        },
        {
          type: "text",
          content:
            "تابعوا موقعنا الإلكتروني. سلسلة “ما وراء المواصفات” تبدأ قريباً.",
        },
      ],
    },
  ],

  en: [
    {
      id: "batteries-1",
      category: "batteries",
      hook: "Do you know what you are actually paying for when you buy a battery? The name alone tells you nothing about the internal cells, the protection board, or the cycle life. We will tell you.",
      paragraphs: [
        {
          type: "text",
          content:
            "In the world of batteries, a brand name is not sufficient proof. Many versions arrive from China and neighboring countries, differing in internal cells, protection board, charge cycles, thermal tolerance, and the quality of final testing. Many technical and engineering advantages are not found in the catalog, nor explained by many companies or importers.",
        },
        {
          type: "text",
          content:
            "At Qaddour Group, we believe the right decision starts with the right information. That is why we will publish precise details on our website to help engineers, traders, and customers read the product before buying: What distinguishes one battery from another? Where do the real signs of quality appear? And which numbers should you stop at?",
        },
        {
          type: "quote",
          content:
            "We do not stop at the presentation… we reveal what lies behind it.",
        },
        {
          type: "text",
          content:
            "Follow our website. The technical details coming next will change the way you choose.",
        },
      ],
    },
    {
      id: "batteries-2",
      category: "batteries",
      hook: "The cell you are buying is not the cell you think it is. And the reason… a composition the catalog does not mention.",
      paragraphs: [
        {
          type: "text",
          content:
            "For lithium iron phosphate (LiFePO4) cells, the chemical composition is not the same across manufacturers. Every company has its own secrets in its chemical composition. However, some companies are internationally known in terms of patent classification, yet not equally known in commercial manufacturing.",
        },
        {
          type: "text",
          content:
            "Some patent-holding companies keep on their websites published chemical points and compositions with little, and perhaps rare, information regarding the initial breakdown of cell efficiency and lifespan.",
        },
        {
          type: "text",
          content: "Next: the actual resistance of cells.",
        },
        {
          type: "text",
          content:
            "No major company can give you a precise and detailed explanation of cell resistance except within very close capacities. Resistance plays a major role during manufacturing, operation, and the lifespan of the cell cycle. Put more simply: resistance is not constant from the time of manufacturing, through charge and discharge cycles.",
        },
        {
          type: "text",
          content: "To be continued.",
        },
        {
          type: "text",
          content:
            "Ohmic resistance is a sensitive, critical, and pivotal matter, partially linked to the chemical approach and the cell's behavior during charging and discharging, and related to temperature. It is also an influencing factor in the chemical state at low, high, and extreme operating temperatures.",
        },
        {
          type: "text",
          content:
            "As a result, operating conditions make us pay attention to chemical composition, ohmic resistance, and temperature. All the previously mentioned information must be available in the cell for classification, capacity increase, and lifespan.",
        },
        {
          type: "text",
          content:
            "The purpose is clear: to know that the name alone is not enough, and that a cell is read through its chemical composition, ohmic resistance, and thermal behavior—not just its casing.",
        },
      ],
    },
    {
      id: "panels-1",
      category: "panels",
      hook: "One number could change the way you buy solar panels: only 5–10%.",
      paragraphs: [
        {
          type: "text",
          content:
            "In Middle Eastern markets, especially Syria, Lebanon, and Iraq, what arrives in the way of solar panels does not always reflect what companies announce. According to the data we work with, the original share of panels shipped from companies in China does not exceed 5 to 10%, while the larger share enters through channels and products that do not carry the same specifications.",
        },
        {
          type: "text",
          content:
            "We will not use fear tactics. We will give you the criteria that protect your decision: cell efficiency, packaging quality, serial number matching, temperature and humidity tests, and how to read the panel data. These details are the difference between a panel that works for years and one that drains your budget early.",
        },
        {
          type: "text",
          content:
            "At Qaddour Group, we will gradually reveal what is not said openly and place precise technical information in your hands to light the way.",
        },
        {
          type: "text",
          content: "Stay close to our website. Full details are coming.",
        },
      ],
    },
    {
      id: "inverters-1",
      category: "inverters",
      hook: "Do you know what the importer is hiding about the inverter you are paying for? Component quality, protection standards, and test results… secrets you will not find in the catalog. We will tell you.",
      paragraphs: [
        {
          type: "text",
          content:
            "In the city of Shenzhen alone there are about 1,500 small, medium, and large factories, and many global brands have a manufacturing presence in China. But the difference between one inverter and another does not appear in the logo; it appears in efficiency, the quality of internal components, protection systems, frequency stability, and test results. Many suppliers do not explain these details, and you will not find them in the catalog.",
        },
        {
          type: "text",
          content:
            "At Qaddour Group, we specialize in inverters and their specifications, and we will gradually publish on our website what helps engineers and ordinary customers read the product with a technical eye, not only through the brand name: Where did the components come from? How was the device tested? And what are the real protection standards?",
        },
        {
          type: "quote",
          content:
            "Technical knowledge is not a luxury… it is the first line of defense for your decision.",
        },
        {
          type: "text",
          content:
            "Follow our website. The “Behind the Specifications” series starts soon.",
        },
      ],
    },
  ],

  zh: [
    {
      id: "batteries-1",
      category: "batteries",
      hook: "你知道买一块电池时，真正付钱买的是什么吗？仅凭名字，你无法知道内部电芯、保护板，也无法知道循环寿命。我们来告诉你。",
      paragraphs: [
        {
          type: "text",
          content:
            "在电池世界里，品牌名称并不是充分的证明。许多版本从中国及周边国家运来，在内部电芯、保护板、充电循环、耐热性和最终测试质量上各不相同。许多技术和工艺优势在目录中找不到，许多公司或进口商也不会说明。",
        },
        {
          type: "text",
          content:
            "在 Qaddour 集团，我们相信正确的决定始于正确的信息。因此，我们将在网站上发布精确细节，帮助工程师、商人和客户在购买前读懂产品：一块电池与另一块电池的区别在哪里？真正的质量标志出现在哪里？哪些数字是您必须停下来看的？",
        },
        {
          type: "quote",
          content: "我们不止于展示……我们揭示展示背后的东西。",
        },
        {
          type: "text",
          content: "请关注我们的网站。接下来的技术细节将改变您的选择方式。",
        },
      ],
    },
    {
      id: "batteries-2",
      category: "batteries",
      hook: "你买的电芯并不是你以为的那个电芯。原因……是目录中不会提到的化学配方。",
      paragraphs: [
        {
          type: "text",
          content:
            "对于磷酸铁锂（LiFePO4）电芯而言，各制造商的化学组成并不相同。每家公司都有自己化学配方的秘密。然而，有些公司在专利分类方面国际知名，但在商业制造方面却并非同样知名。",
        },
        {
          type: "text",
          content:
            "一些持有专利的公司在其网站上保留着已公布的化学要点和配方，但关于电芯效率和寿命的初步细分信息却很少，甚至可能极为罕见。",
        },
        {
          type: "text",
          content: "接下来：电芯的实际电阻。",
        },
        {
          type: "text",
          content:
            "没有任何一家大公司能够精确而详细地说明电芯电阻，除非是在非常接近的容量范围内。电阻在制造、运行以及电芯循环寿命中起着重要作用。更准确地说：电阻从制造之时起，经过充放电循环，并不是恒定的。",
        },
        {
          type: "text",
          content: "待续。",
        },
        {
          type: "text",
          content:
            "欧姆电阻是一个敏感、关键且具有决定性的问题，部分与化学路线以及电芯在充放电过程中的行为相关，并与温度有关。它也是在低温、高温和极限运行温度下影响化学状态的因素。",
        },
        {
          type: "text",
          content:
            "因此，运行条件使我们关注化学组成、欧姆电阻和温度。为了分级、提升容量和延长寿命，电芯必须具备上述所有信息。",
        },
        {
          type: "text",
          content:
            "目的很明确：要知道仅凭名字是不够的，电芯要通过其化学组成、欧姆电阻和热行为来解读，而不仅仅是外壳。",
        },
      ],
    },
    {
      id: "panels-1",
      category: "panels",
      hook: "一个数字可能改变你购买太阳能板的方式：仅 5–10%。",
      paragraphs: [
        {
          type: "text",
          content:
            "在中东市场，尤其是叙利亚、黎巴嫩和伊拉克，运抵的太阳能板并不总是反映公司所宣称的内容。根据我们掌握的数据，中国公司发出的太阳能板中，原厂比例不超过 5% 至 10%，而更大比例则通过不携带相同规格的渠道和产品进入。",
        },
        {
          type: "text",
          content:
            "我们不会使用恐吓语言。我们会给你保护决策的标准：电池效率、封装质量、序列号匹配、温度和湿度测试，以及如何读取太阳能板数据。这些细节就是一块能用多年的板与一块过早消耗你预算的板之间的差别。",
        },
        {
          type: "text",
          content:
            "在 Qaddour 集团，我们将逐步揭示没有明说的内容，并把精确的技术信息交到你手中，为你照亮道路。",
        },
        {
          type: "text",
          content: "请持续关注我们的网站。完整细节即将到来。",
        },
      ],
    },
    {
      id: "inverters-1",
      category: "inverters",
      hook: "你知道进口商对你付钱购买的逆变器隐瞒了什么吗？元件质量、保护标准和测试结果……这些秘密你在目录里找不到。我们来告诉你。",
      paragraphs: [
        {
          type: "text",
          content:
            "仅深圳一地就有约 1500 家小型、中型和大型工厂，许多全球品牌在中国都有制造存在。但一台逆变器与另一台之间的差别并不体现在标志上，而体现在效率、内部元件质量、保护系统、频率稳定性和测试结果上。许多供应商不解释这些细节，你在目录里也找不到。",
        },
        {
          type: "text",
          content:
            "在 Qaddour 集团，我们专攻逆变器及其规格，并将逐步在网站上发布帮助工程师和普通客户用技术眼光而非仅凭品牌名称读懂产品的内容：元件来自哪里？设备如何测试？真正的保护标准是什么？",
        },
        {
          type: "quote",
          content: "技术知识不是奢侈品……它是你决策的第一道防线。",
        },
        {
          type: "text",
          content: "请关注我们的网站。“规格背后”系列即将开始。",
        },
      ],
    },
  ],
};