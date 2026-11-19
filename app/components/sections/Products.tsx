"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight, Zap } from "lucide-react";

/* ============================================================
   إعدادات اللغة
   ============================================================ */
type Lang = "ar" | "en" | "zh";
const LANGS: Lang[] = ["ar", "en", "zh"];
const STORAGE_KEY = "qaddour-lang";
const LANG_EVENT = "qaddour-lang-change";

/* ============================================================
   أنواع البيانات
   ============================================================ */
type LocalizedString = Record<Lang, string>;

type BatterySpecs = {
  capacity: string;
  voltage: string;
  current: string;
  cycles: string;
  features: LocalizedString[];
};

type PanelSpecs = {
  power: string;
  efficiency: string;
  cellType: string;
  glassType?: string;
  dimensions?: string;
  weight?: string;
  bifacial?: boolean;
  features: LocalizedString[];
};

type InverterSpecs = {
  power: string;
  phase: "single" | "three";
  type: "hybrid" | "off-grid";
  batteryVoltage: string;
  maxPVPower: string;
  mpptTrackers: string;
  maxEfficiency: string;
  features: LocalizedString[];
};

type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  image?: string;
  shortDesc: LocalizedString;
  specs: LocalizedString;
  batterySpecs?: BatterySpecs;
  panelSpecs?: PanelSpecs;
  inverterSpecs?: InverterSpecs;
  badge?: string;
};

type Category = {
  id: string;
  label: LocalizedString;
};

/* ============================================================
   الفئات
   ============================================================ */
const CATEGORIES: Category[] = [
  {
    id: "batteries",
    label: { ar: "بطاريات", en: "Batteries", zh: "电池" },
  },
  {
    id: "panels",
    label: { ar: "ألواح شمسية", en: "Solar Panels", zh: "光伏组件" },
  },
  {
    id: "inverters",
    label: { ar: "إنفرترات", en: "Inverters", zh: "逆变器" },
  },
];

/* ============================================================
   الصور الخلفية
   ============================================================ */
const BG_IMAGES = {
  mobile: "/imgs/bg-products-mobile.webp",
  desktop: "/imgs/bg-products-desktop.webp",
};

/* ============================================================
   قائمة المنتجات
   ============================================================ */
const PRODUCTS: Product[] = [
  /* ============================================================
     -------- بطاريات --------
     ============================================================ */
  {
    id: "hadi-hl32",
    name: "HADI ENERGY 32.5 kWh",
    brand: "HADI ENERGY",
    category: "batteries",
    image: "/imgs/hadienergy_32.5.webp",
    shortDesc: {
      ar: "بطارية ليثيوم LiFePO4 عالية السعة للمشاريع الكبيرة",
      en: "High-capacity LiFePO4 lithium battery for large projects",
      zh: "适用于大型项目的高容量磷酸铁锂电池",
    },
    specs: {
      ar: "سعة 32.5 kWh، جهد 51.2V، تيار 635A، دورة حياة 8000 تصل إلى 12000 دورة شحن.",
      en: "32.5 kWh capacity, 51.2V voltage, 635A current, 8000 to 12000 charge cycles.",
      zh: "32.5 kWh 容量，51.2V 电压，635A 电流，8000 至 12000 次充电循环。",
    },
    batterySpecs: {
      capacity: "32.5 kWh",
      voltage: "51.2V",
      current: "635A",
      cycles: "8000 - 12000",
      features: [
        {
          ar: "قاطع مزدوج غير مستقطب",
          en: "Dual non-polarized breaker",
          zh: "双极无极性断路器",
        },
        {
          ar: "حساسات أمان فائقة الاستشعار",
          en: "Ultra-sensitive safety sensors",
          zh: "超灵敏安全传感器",
        },
        {
          ar: "لحام مزدوج فائق التوصيل يتحمل تيارات سحب عالية",
          en: "Dual ultra-conductive welding for high currents",
          zh: "双极超导焊接，可承受高电流",
        },
        {
          ar: "دواليب تتحمل ضغطاً عالياً",
          en: "High-pressure resistant wheels",
          zh: "耐高压轮子",
        },
        {
          ar: "عزل داخلي وخارجي لكابلات التوصيل الموجب والسالب",
          en: "Inner & outer insulation for positive/negative cables",
          zh: "正负极线缆内外绝缘",
        },
        {
          ar: "بارات توصيل داخلية نحاسية",
          en: "Internal copper busbars",
          zh: "内部铜排",
        },
        {
          ar: "أكثر من 80 نظام حماية مدمج لضمان سلامة البطارية والمنظومة بكاملها",
          en: "80+ built-in protection systems for full battery and system safety",
          zh: "80+ 内置保护系统，确保电池和整个系统的安全",
        },
        {
          ar: "شاشة تفاعلية متطورة تعمل ببرنامج من شركة PACE، تدعم اللغة العربية بالإضافة إلى لغات متعددة",
          en: "Advanced PACE interactive display supporting Arabic & multiple languages",
          zh: "先进的 PACE 交互式显示屏，支持阿拉伯语及多种语言",
        },
        {
          ar: "تحكم كامل عبر الهاتف بتقنيات واي فاي وبلوتوث من أحدث إصدارات PACE",
          en: "Full mobile control via PACE's latest WiFi & Bluetooth",
          zh: "通过 PACE 最新版本的 WiFi 和蓝牙进行完整手机控制",
        },
      ],
    },
    badge: "featured",
  },
  {
    id: "hadi-hl16",
    name: "HADI ENERGY 16 kWh",
    brand: "HADI ENERGY",
    category: "batteries",
    image: "/imgs/hadienergy_16.webp",
    shortDesc: {
      ar: "بطارية ليثيوم عالية السعة للمشاريع التجارية",
      en: "High-capacity lithium battery for commercial projects",
      zh: "适用于商业项目的高容量锂电池",
    },
    specs: {
      ar: "سعة 16 kWh، جهد 51.2V، تيار 314A، دورة حياة 8000 تصل إلى 12000 دورة شحن.",
      en: "16 kWh capacity, 51.2V voltage, 314A current, 8000 to 12000 charge cycles.",
      zh: "16 kWh 容量，51.2V 电压，314A 电流，8000 至 12000 次充电循环。",
    },
    batterySpecs: {
      capacity: "16 kWh",
      voltage: "51.2V",
      current: "314A",
      cycles: "8000 - 12000",
      features: [
        {
          ar: "قاطع مزدوج غير مستقطب",
          en: "Dual non-polarized breaker",
          zh: "双极无极性断路器",
        },
        {
          ar: "حساسات أمان فائقة الاستشعار",
          en: "Ultra-sensitive safety sensors",
          zh: "超灵敏安全传感器",
        },
        {
          ar: "لحام مزدوج فائق التوصيل يتحمل تيارات سحب عالية",
          en: "Dual ultra-conductive welding for high currents",
          zh: "双极超导焊接，可承受高电流",
        },
        {
          ar: "دواليب تتحمل ضغطاً عالياً",
          en: "High-pressure resistant wheels",
          zh: "耐高压轮子",
        },
        {
          ar: "عزل داخلي وخارجي لكابلات التوصيل الموجب والسالب",
          en: "Inner & outer insulation for positive/negative cables",
          zh: "正负极线缆内外绝缘",
        },
        {
          ar: "بارات توصيل داخلية نحاسية",
          en: "Internal copper busbars",
          zh: "内部铜排",
        },
        {
          ar: "أكثر من 80 نظام حماية مدمج لضمان سلامة البطارية والمنظومة بكاملها",
          en: "80+ built-in protection systems for full battery and system safety",
          zh: "80+ 内置保护系统，确保电池和整个系统的安全",
        },
        {
          ar: "شاشة تفاعلية متطورة تعمل ببرنامج من شركة PACE، تدعم اللغة العربية بالإضافة إلى لغات متعددة",
          en: "Advanced PACE interactive display supporting Arabic & multiple languages",
          zh: "先进的 PACE 交互式显示屏，支持阿拉伯语及多种语言",
        },
        {
          ar: "تحكم كامل عبر الهاتف بتقنيات واي فاي وبلوتوث من أحدث إصدارات PACE",
          en: "Full mobile control via PACE's latest WiFi & Bluetooth",
          zh: "通过 PACE 最新版本的 WiFi 和蓝牙进行完整手机控制",
        },
      ],
    },
  },
  {
    id: "hadi-hl7",
    name: "HADI ENERGY 7.1 kWh",
    brand: "HADI ENERGY",
    category: "batteries",
    image: "/imgs/hadienergy_7.1.webp",
    shortDesc: {
      ar: "بطارية ليثيوم متوسطة السعة للأنظمة السكنية",
      en: "Mid-capacity lithium battery for residential systems",
      zh: "适用于住宅系统的中型锂电池",
    },
    specs: {
      ar: "سعة 7.1 kWh، جهد 25.6V، تيار 280A، دورة حياة 6000 تصل إلى 8000 دورة شحن.",
      en: "7.1 kWh capacity, 25.6V voltage, 280A current, 6000 to 8000 charge cycles.",
      zh: "7.1 kWh 容量，25.6V 电压，280A 电流，6000 至 8000 次充电循环。",
    },
    batterySpecs: {
      capacity: "7.1 kWh",
      voltage: "25.6V",
      current: "280A",
      cycles: "6000 - 8000",
      features: [
        {
          ar: "قاطع مزدوج غير مستقطب",
          en: "Dual non-polarized breaker",
          zh: "双极无极性断路器",
        },
        {
          ar: "حساسات أمان فائقة الاستشعار",
          en: "Ultra-sensitive safety sensors",
          zh: "超灵敏安全传感器",
        },
        {
          ar: "لحام مزدوج فائق التوصيل يتحمل تيارات سحب عالية",
          en: "Dual ultra-conductive welding for high currents",
          zh: "双极超导焊接，可承受高电流",
        },
        {
          ar: "دواليب تتحمل ضغطاً عالياً",
          en: "High-pressure resistant wheels",
          zh: "耐高压轮子",
        },
        {
          ar: "عزل داخلي وخارجي لكابلات التوصيل الموجب والسالب",
          en: "Inner & outer insulation for positive/negative cables",
          zh: "正负极线缆内外绝缘",
        },
        {
          ar: "أكثر من 80 نظام حماية مدمج لضمان سلامة البطارية والمنظومة بكاملها",
          en: "80+ built-in protection systems for full battery and system safety",
          zh: "80+ 内置保护系统，确保电池和整个系统的安全",
        },
        {
          ar: "شاشة تفاعلية متطورة تعمل ببرنامج من شركة PACE، تدعم اللغة العربية بالإضافة إلى لغات متعددة",
          en: "Advanced PACE interactive display supporting Arabic & multiple languages",
          zh: "先进的 PACE 交互式显示屏，支持阿拉伯语及多种语言",
        },
        {
          ar: "تحكم كامل عبر الهاتف بتقنيات واي فاي وبلوتوث من أحدث إصدارات PACE",
          en: "Full mobile control via PACE's latest WiFi & Bluetooth",
          zh: "通过 PACE 最新版本的 WiFi 和蓝牙进行完整手机控制",
        },
      ],
    },
  },
  {
    id: "hadi-hl5",
    name: "HADI ENERGY 5.12 kWh",
    brand: "HADI ENERGY",
    category: "batteries",
    image: "/imgs/hadienergy_5.12.webp",
    shortDesc: {
      ar: "بطارية ليثيوم مدمجة للأنظمة السكنية الصغيرة",
      en: "Compact lithium battery for small residential systems",
      zh: "适用于小型住宅系统的紧凑型锂电池",
    },
    specs: {
      ar: "سعة 5.12 kWh، جهد 25.6V، تيار 200A، دورة حياة 6000 تصل إلى 8000 دورة شحن.",
      en: "5.12 kWh capacity, 25.6V voltage, 200A current, 6000 to 8000 charge cycles.",
      zh: "5.12 kWh 容量，25.6V 电压，200A 电流，6000 至 8000 次充电循环。",
    },
    batterySpecs: {
      capacity: "5.12 kWh",
      voltage: "25.6V",
      current: "200A",
      cycles: "6000 - 8000",
      features: [
        {
          ar: "قاطع مزدوج غير مستقطب",
          en: "Dual non-polarized breaker",
          zh: "双极无极性断路器",
        },
        {
          ar: "حساسات أمان فائقة الاستشعار",
          en: "Ultra-sensitive safety sensors",
          zh: "超灵敏安全传感器",
        },
        {
          ar: "لحام مزدوج فائق التوصيل يتحمل تيارات سحب عالية",
          en: "Dual ultra-conductive welding for high currents",
          zh: "双极超导焊接，可承受高电流",
        },
        {
          ar: "عزل داخلي وخارجي لكابلات التوصيل الموجب والسالب",
          en: "Inner & outer insulation for positive/negative cables",
          zh: "正负极线缆内外绝缘",
        },
        {
          ar: "أكثر من 80 نظام حماية مدمج لضمان سلامة البطارية والمنظومة بكاملها",
          en: "80+ built-in protection systems for full battery and system safety",
          zh: "80+ 内置保护系统，确保电池和整个系统的安全",
        },
        {
          ar: "شاشة تفاعلية متطورة تعمل ببرنامج من شركة PACE، تدعم اللغة العربية بالإضافة إلى لغات متعددة",
          en: "Advanced PACE interactive display supporting Arabic & multiple languages",
          zh: "先进的 PACE 交互式显示屏，支持阿拉伯语及多种语言",
        },
        {
          ar: "تحكم كامل عبر الهاتف بتقنيات واي فاي وبلوتوث من أحدث إصدارات PACE",
          en: "Full mobile control via PACE's latest WiFi & Bluetooth",
          zh: "通过 PACE 最新版本的 WiFi 和蓝牙进行完整手机控制",
        },
      ],
    },
  },

  /* ============================================================
     -------- ألواح شمسية --------
     ============================================================ */
  {
    id: "aiko-neostar-650",
    name: "AIKO Neostar 650W",
    brand: "AIKO",
    category: "panels",
    image: "/imgs/aiko_650.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type ABC بزجاج مزدوج",
      en: "N-Type ABC solar panel with dual glass",
      zh: "双玻 N 型 ABC 光伏组件",
    },
    specs: {
      ar: "قدرة 650W، تقنية ABC كاملة، زجاج مزدوج، شاشة كاملة بلا باسبارات أمامية.",
      en: "650W power, full ABC technology, dual glass, full screen without front busbars.",
      zh: "650W 功率，全 ABC 技术，双玻，全屏无前汇流条。",
    },
    panelSpecs: {
      power: "650W",
      efficiency: "23.2%",
      cellType: "N-Type ABC",
      glassType: "Dual Glass",
      dimensions: "2278×1134×30mm",
      weight: "32.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية ABC — كل الخطوط على الوجه الخلفي",
          en: "ABC technology — all contacts on the back",
          zh: "ABC 技术——所有触点位于背面",
        },
        {
          ar: "زجاج مزدوج مقاوم للصدمات والرطوبة",
          en: "Dual glass resistant to impact & moisture",
          zh: "双玻抗冲击防潮",
        },
        {
          ar: "شاشة كاملة بلا باسبارات أمامية",
          en: "Full screen without front busbars",
          zh: "全屏无前汇流条",
        },
        {
          ar: "معامل حراري ممتاز -0.26%/°C",
          en: "Excellent temperature coefficient -0.26%/°C",
          zh: "优异的温度系数 -0.26%/°C",
        },
        {
          ar: "ضمان 25 سنة منتج + 30 سنة أداء",
          en: "25-year product + 30-year performance warranty",
          zh: "25 年产品质保 + 30 年性能质保",
        },
      ],
    },
    badge: "featured",
  },
  {
    id: "aiko-neostar-685",
    name: "AIKO Neostar 685W",
    brand: "AIKO",
    category: "panels",
    image: "/imgs/aiko_650.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type ABC بقدرة أعلى",
      en: "Higher-power N-Type ABC solar panel",
      zh: "更高功率的 N 型 ABC 光伏组件",
    },
    specs: {
      ar: "قدرة 685W، تقنية ABC، زجاج مزدوج، كفاءة 23.6%.",
      en: "685W power, ABC technology, dual glass, 23.6% efficiency.",
      zh: "685W 功率，ABC 技术，双玻，23.6% 效率。",
    },
    panelSpecs: {
      power: "685W",
      efficiency: "23.6%",
      cellType: "N-Type ABC",
      glassType: "Dual Glass",
      dimensions: "2382×1134×30mm",
      weight: "33.8kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية ABC — كل الخطوط على الوجه الخلفي",
          en: "ABC technology — all contacts on the back",
          zh: "ABC 技术——所有触点位于背面",
        },
        {
          ar: "زجاج مزدوج مقاوم للصدمات والرطوبة",
          en: "Dual glass resistant to impact & moisture",
          zh: "双玻抗冲击防潮",
        },
        {
          ar: "شاشة كاملة بلا باسبارات أمامية",
          en: "Full screen without front busbars",
          zh: "全屏无前汇流条",
        },
        {
          ar: "معامل حراري ممتاز -0.26%/°C",
          en: "Excellent temperature coefficient -0.26%/°C",
          zh: "优异的温度系数 -0.26%/°C",
        },
        {
          ar: "ضمان 25 سنة منتج + 30 سنة أداء",
          en: "25-year product + 30-year performance warranty",
          zh: "25 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "aiko-neostar-770",
    name: "AIKO Neostar 770W",
    brand: "AIKO",
    category: "panels",
    image: "/imgs/aiko_650.webp",
    shortDesc: {
      ar: "لوح شمسي عالي القدرة للمشاريع",
      en: "High-power solar panel for projects",
      zh: "适用于项目的高功率光伏组件",
    },
    specs: {
      ar: "قدرة 770W، تقنية ABC، زجاج مزدوج، كفاءة 23.4%.",
      en: "770W power, ABC technology, dual glass, 23.4% efficiency.",
      zh: "770W 功率，ABC 技术，双玻，23.4% 效率。",
    },
    panelSpecs: {
      power: "770W",
      efficiency: "23.4%",
      cellType: "N-Type ABC",
      glassType: "Dual Glass",
      dimensions: "2384×1303×30mm",
      weight: "37.2kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية ABC — كل الخطوط على الوجه الخلفي",
          en: "ABC technology — all contacts on the back",
          zh: "ABC 技术——所有触点位于背面",
        },
        {
          ar: "زجاج مزدوج مقاوم للصدمات والرطوبة",
          en: "Dual glass resistant to impact & moisture",
          zh: "双玻抗冲击防潮",
        },
        {
          ar: "شاشة كاملة بلا باسبارات أمامية",
          en: "Full screen without front busbars",
          zh: "全屏无前汇流条",
        },
        {
          ar: "معامل حراري ممتاز -0.26%/°C",
          en: "Excellent temperature coefficient -0.26%/°C",
          zh: "优异的温度系数 -0.26%/°C",
        },
        {
          ar: "ضمان 25 سنة منتج + 30 سنة أداء",
          en: "25-year product + 30-year performance warranty",
          zh: "25 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "aiko-neostar-805",
    name: "AIKO Neostar 805W",
    brand: "AIKO",
    category: "panels",
    image: "/imgs/aiko_650.webp",
    shortDesc: {
      ar: "لوح شمسي بأعلى قدرة في السلسلة",
      en: "Highest-power panel in the series",
      zh: "系列中最高功率的光伏组件",
    },
    specs: {
      ar: "قدرة 805W، تقنية ABC، زجاج مزدوج، كفاءة 23.8%.",
      en: "805W power, ABC technology, dual glass, 23.8% efficiency.",
      zh: "805W 功率，ABC 技术，双玻，23.8% 效率。",
    },
    panelSpecs: {
      power: "805W",
      efficiency: "23.8%",
      cellType: "N-Type ABC",
      glassType: "Dual Glass",
      dimensions: "2384×1303×30mm",
      weight: "38.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية ABC — كل الخطوط على الوجه الخلفي",
          en: "ABC technology — all contacts on the back",
          zh: "ABC 技术——所有触点位于背面",
        },
        {
          ar: "زجاج مزدوج مقاوم للصدمات والرطوبة",
          en: "Dual glass resistant to impact & moisture",
          zh: "双玻抗冲击防潮",
        },
        {
          ar: "أعلى كفاءة في السلسلة: 23.8%",
          en: "Highest efficiency in the series: 23.8%",
          zh: "系列中最高效率：23.8%",
        },
        {
          ar: "معامل حراري ممتاز -0.26%/°C",
          en: "Excellent temperature coefficient -0.26%/°C",
          zh: "优异的温度系数 -0.26%/°C",
        },
        {
          ar: "ضمان 25 سنة منتج + 30 سنة أداء",
          en: "25-year product + 30-year performance warranty",
          zh: "25 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "trina-vertex-725",
    name: "Trina Vertex N 725W",
    brand: "Trina",
    category: "panels",
    image: "/imgs/trina_725.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type i-TOPCon من Trina",
      en: "N-Type i-TOPCon solar panel from Trina",
      zh: "来自 Trina 的 N 型 i-TOPCon 光伏组件",
    },
    specs: {
      ar: "قدرة 725W، تقنية i-TOPCon، زجاج مزدوج ثنائي الوجه. من الرائدة عالمياً في المونوكريستالين.",
      en: "725W power, i-TOPCon technology, bifacial dual glass. World leader in monocrystalline.",
      zh: "725W 功率，i-TOPCon 技术，双面双玻。全球单晶领导者。",
    },
    panelSpecs: {
      power: "725W",
      efficiency: "23.3%",
      cellType: "N-Type i-TOPCon",
      glassType: "Bifacial Dual Glass",
      dimensions: "2384×1303×33mm",
      weight: "38.3kg",
      bifacial: true,
      features: [
        {
          ar: "الشركة الرائدة عالمياً في المونوكريستالين",
          en: "World leader in monocrystalline",
          zh: "全球单晶领导者",
        },
        {
          ar: "تقنية N-Type i-TOPCon المتقدمة",
          en: "Advanced N-Type i-TOPCon technology",
          zh: "先进的 N 型 i-TOPCon 技术",
        },
        {
          ar: "زجاج مزدوج ثنائي الوجه",
          en: "Bifacial dual glass",
          zh: "双面双玻",
        },
        {
          ar: "معامل حراري -0.29%/°C",
          en: "Temperature coefficient -0.29%/°C",
          zh: "温度系数 -0.29%/°C",
        },
        {
          ar: "من شركات Tier 1 المعتمدة",
          en: "From certified Tier 1 manufacturer",
          zh: "来自认证 Tier 1 制造商",
        },
        {
          ar: "ضمان 15 سنة منتج + 30 سنة أداء",
          en: "15-year product + 30-year performance warranty",
          zh: "15 年产品质保 + 30 年性能质保",
        },
      ],
    },
    badge: "featured",
  },
  {
    id: "canadian-725",
    name: "Canadian Solar 725W",
    brand: "Canadian Solar",
    category: "panels",
    image: "/imgs/canadian_725.webp",
    shortDesc: {
      ar: "لوح شمسي TOPCon N-Type من Tier 1",
      en: "N-Type TOPCon solar panel from Tier 1",
      zh: "来自 Tier 1 的 N 型 TOPCon 光伏组件",
    },
    specs: {
      ar: "قدرة 725W، تقنية TOPCon، زجاج مزدوج ثنائي الوجه. من شركات Tier 1 الموثوقة.",
      en: "725W power, TOPCon technology, bifacial dual glass. From trusted Tier 1 manufacturers.",
      zh: "725W 功率，TOPCon 技术，双面双玻。来自值得信赖的 Tier 1 制造商。",
    },
    panelSpecs: {
      power: "725W",
      efficiency: "23.3%",
      cellType: "TOPCon N-Type",
      glassType: "Bifacial Dual Glass",
      dimensions: "2384×1303×35mm",
      weight: "37.9kg",
      bifacial: true,
      features: [
        {
          ar: "من شركات Tier 1 العالمية الموثوقة",
          en: "From trusted global Tier 1 manufacturers",
          zh: "来自值得信赖的全球 Tier 1 制造商",
        },
        {
          ar: "تقنية TOPCon N-Type — كفاءة 23.3%",
          en: "N-Type TOPCon technology — 23.3% efficiency",
          zh: "N 型 TOPCon 技术——23.3% 效率",
        },
        {
          ar: "زجاج مزدوج ثنائي الوجه",
          en: "Bifacial dual glass",
          zh: "双面双玻",
        },
        {
          ar: "معامل حراري -0.29%/°C",
          en: "Temperature coefficient -0.29%/°C",
          zh: "温度系数 -0.29%/°C",
        },
        {
          ar: "ضمان 12 سنة منتج + 30 سنة أداء",
          en: "12-year product + 30-year performance warranty",
          zh: "12 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "jinko-tiger-725",
    name: "Jinko Tiger Neo 725W",
    brand: "Jinko",
    category: "panels",
    image: "/imgs/jinko_725.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type TOPCon بزجاج مزدوج",
      en: "N-Type TOPCon solar panel with dual glass",
      zh: "双玻 N 型 TOPCon 光伏组件",
    },
    specs: {
      ar: "قدرة 725W، تقنية N-Type TOPCon، زجاج مزدوج Glass-Glass.",
      en: "725W power, N-Type TOPCon technology, dual glass Glass-Glass.",
      zh: "725W 功率，N 型 TOPCon 技术，双玻 Glass-Glass。",
    },
    panelSpecs: {
      power: "725W",
      efficiency: "23.34%",
      cellType: "N-Type TOPCon",
      glassType: "Dual Glass (Glass-Glass)",
      dimensions: "2384×1303×33mm",
      weight: "37.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية N-Type TOPCon المتقدمة",
          en: "Advanced N-Type TOPCon technology",
          zh: "先进的 N 型 TOPCon 技术",
        },
        {
          ar: "زجاج مزدوج Glass-Glass — متانة استثنائية",
          en: "Dual Glass-Glass — exceptional durability",
          zh: "双玻 Glass-Glass——卓越耐用性",
        },
        {
          ar: "كفاءة عالية 23.34%",
          en: "High efficiency 23.34%",
          zh: "高效率 23.34%",
        },
        {
          ar: "معامل حراري -0.29%/°C",
          en: "Temperature coefficient -0.29%/°C",
          zh: "温度系数 -0.29%/°C",
        },
        {
          ar: "تحمل ميكانيكي: ثلج 5400Pa / رياح 2400Pa",
          en: "Mechanical: snow 5400Pa / wind 2400Pa",
          zh: "机械强度：雪载 5400Pa / 风载 2400Pa",
        },
        {
          ar: "ضمان 12 سنة منتج + 30 سنة أداء",
          en: "12-year product + 30-year performance warranty",
          zh: "12 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "seraphim-585",
    name: "Seraphim Sable 585W",
    brand: "Seraphim",
    category: "panels",
    image: "/imgs/seraphim_585.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type TOPCon متوسط القدرة",
      en: "Mid-power N-Type TOPCon solar panel",
      zh: "中等功率 N 型 TOPCon 光伏组件",
    },
    specs: {
      ar: "قدرة 585W، تقنية N-Type TOPCon. للأنظمة المتوسطة والمنازل الكبيرة.",
      en: "585W power, N-Type TOPCon. For mid-size systems and large homes.",
      zh: "585W 功率，N 型 TOPCon。适合中型系统和大型住宅。",
    },
    panelSpecs: {
      power: "585W",
      efficiency: "22.6%",
      cellType: "N-Type TOPCon",
      glassType: "Dual Glass",
      dimensions: "2278×1134×30mm",
      weight: "32.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية N-Type TOPCon المتقدمة",
          en: "Advanced N-Type TOPCon technology",
          zh: "先进的 N 型 TOPCon 技术",
        },
        {
          ar: "معامل حراري -0.29%/°C",
          en: "Temperature coefficient -0.29%/°C",
          zh: "温度系数 -0.29%/°C",
        },
        {
          ar: "ضمان 15 سنة منتج + 30 سنة أداء",
          en: "15-year product + 30-year performance warranty",
          zh: "15 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "seraphim-620",
    name: "Seraphim Sable 620W",
    brand: "Seraphim",
    category: "panels",
    image: "/imgs/seraphim_585.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type TOPCon عالي الكفاءة",
      en: "High-efficiency N-Type TOPCon solar panel",
      zh: "高效 N 型 TOPCon 光伏组件",
    },
    specs: {
      ar: "قدرة 620W، تقنية N-Type TOPCon. للمشاريع السكنية والتجارية.",
      en: "620W power, N-Type TOPCon. For residential and commercial projects.",
      zh: "620W 功率，N 型 TOPCon。适合住宅和商业项目。",
    },
    panelSpecs: {
      power: "620W",
      efficiency: "22.9%",
      cellType: "N-Type TOPCon",
      glassType: "Dual Glass",
      dimensions: "2382×1134×30mm",
      weight: "33.8kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية N-Type TOPCon المتقدمة",
          en: "Advanced N-Type TOPCon technology",
          zh: "先进的 N 型 TOPCon 技术",
        },
        {
          ar: "معامل حراري -0.29%/°C",
          en: "Temperature coefficient -0.29%/°C",
          zh: "温度系数 -0.29%/°C",
        },
        {
          ar: "ضمان 15 سنة منتج + 30 سنة أداء",
          en: "15-year product + 30-year performance warranty",
          zh: "15 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "seraphim-710",
    name: "Seraphim Sable 710W",
    brand: "Seraphim",
    category: "panels",
    image: "/imgs/seraphim_585.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type TOPCon للمشاريع الكبيرة",
      en: "N-Type TOPCon solar panel for large projects",
      zh: "适用于大型项目的 N 型 TOPCon 光伏组件",
    },
    specs: {
      ar: "قدرة 710W، تقنية N-Type TOPCon. للمشاريع التجارية والصناعية.",
      en: "710W power, N-Type TOPCon. For commercial and industrial projects.",
      zh: "710W 功率，N 型 TOPCon。适合商业和工业项目。",
    },
    panelSpecs: {
      power: "710W",
      efficiency: "23.1%",
      cellType: "N-Type TOPCon",
      glassType: "Dual Glass",
      dimensions: "2384×1303×33mm",
      weight: "38.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية N-Type TOPCon المتقدمة",
          en: "Advanced N-Type TOPCon technology",
          zh: "先进的 N 型 TOPCon 技术",
        },
        {
          ar: "معامل حراري -0.29%/°C",
          en: "Temperature coefficient -0.29%/°C",
          zh: "温度系数 -0.29%/°C",
        },
        {
          ar: "مشاريع مثبتة: 1GW + 500MW + 300MW",
          en: "Proven projects: 1GW + 500MW + 300MW",
          zh: "已验证项目：1GW + 500MW + 300MW",
        },
        {
          ar: "ضمان 15 سنة منتج + 30 سنة أداء",
          en: "15-year product + 30-year performance warranty",
          zh: "15 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "seraphim-720",
    name: "Seraphim Sable 720W",
    brand: "Seraphim",
    category: "panels",
    image: "/imgs/seraphim_585.webp",
    shortDesc: {
      ar: "لوح شمسي N-Type TOPCon بأعلى قدرة",
      en: "Highest-power N-Type TOPCon solar panel",
      zh: "最高功率 N 型 TOPCon 光伏组件",
    },
    specs: {
      ar: "قدرة 720W، تقنية N-Type TOPCon. أعلى قدرة في سلسلة Sable.",
      en: "720W power, N-Type TOPCon. Highest power in the Sable series.",
      zh: "720W 功率，N 型 TOPCon。Sable 系列中最高功率。",
    },
    panelSpecs: {
      power: "720W",
      efficiency: "23.18%",
      cellType: "N-Type TOPCon",
      glassType: "Dual Glass",
      dimensions: "2384×1303×33mm",
      weight: "38.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية N-Type TOPCon المتقدمة",
          en: "Advanced N-Type TOPCon technology",
          zh: "先进的 N 型 TOPCon 技术",
        },
        {
          ar: "أعلى كفاءة في السلسلة: 23.18%",
          en: "Highest efficiency in the series: 23.18%",
          zh: "系列中最高效率：23.18%",
        },
        {
          ar: "معامل حراري -0.29%/°C",
          en: "Temperature coefficient -0.29%/°C",
          zh: "温度系数 -0.29%/°C",
        },
        {
          ar: "ضمان 15 سنة منتج + 30 سنة أداء",
          en: "15-year product + 30-year performance warranty",
          zh: "15 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },
  {
    id: "longi-x10-645",
    name: "LONGi Hi-MO X10 645W",
    brand: "LONGi",
    category: "panels",
    image: "/imgs/longi_645.webp",
    shortDesc: {
      ar: "لوح شمسي HPBC 2.0 بأعلى كفاءة في السوق",
      en: "HPBC 2.0 solar panel with the highest efficiency on the market",
      zh: "市场上效率最高的 HPBC 2.0 光伏组件",
    },
    specs: {
      ar: "قدرة 645W، تقنية HPBC 2.0، كفاءة 24.6%. أعلى كفاءة في السوق.",
      en: "645W power, HPBC 2.0 technology, 24.6% efficiency. Highest on the market.",
      zh: "645W 功率，HPBC 2.0 技术，24.6% 效率。市场上最高。",
    },
    panelSpecs: {
      power: "645W",
      efficiency: "24.6%",
      cellType: "HPBC 2.0",
      glassType: "Dual Glass",
      dimensions: "2382×1134×30mm",
      weight: "33.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية HPBC 2.0 — أعلى كفاءة 24.6%",
          en: "HPBC 2.0 — highest efficiency 24.6%",
          zh: "HPBC 2.0——最高效率 24.6%",
        },
        {
          ar: "معامل حراري ممتاز -0.26%/°C",
          en: "Excellent temperature coefficient -0.26%/°C",
          zh: "优异的温度系数 -0.26%/°C",
        },
        {
          ar: "الأخف في فئته: 33.5kg",
          en: "Lightest in its class: 33.5kg",
          zh: "同级别最轻：33.5kg",
        },
        {
          ar: "تصميم إطار خاص يقلل تراكم الغبار",
          en: "Special frame reduces dust accumulation",
          zh: "特殊框架减少灰尘积聚",
        },
        {
          ar: "ثنائي الوجه Bifaciality 70~95%",
          en: "Bifaciality 70~95%",
          zh: "双面率 70~95%",
        },
        {
          ar: "ضمان 15 سنة منتج + 30 سنة أداء",
          en: "15-year product + 30-year performance warranty",
          zh: "15 年产品质保 + 30 年性能质保",
        },
      ],
    },
    badge: "featured",
  },
  {
    id: "longi-x10-650",
    name: "LONGi Hi-MO X10 650W",
    brand: "LONGi",
    category: "panels",
    image: "/imgs/longi_645.webp",
    shortDesc: {
      ar: "لوح شمسي HPBC 2.0 بأعلى قدرة في السلسلة",
      en: "HPBC 2.0 solar panel with the highest power in the series",
      zh: "系列中最高功率的 HPBC 2.0 光伏组件",
    },
    specs: {
      ar: "قدرة 650W، تقنية HPBC 2.0، كفاءة 24.6%. أعلى قدرة في سلسلة Hi-MO X10.",
      en: "650W power, HPBC 2.0, 24.6% efficiency. Highest power in the Hi-MO X10 series.",
      zh: "650W 功率，HPBC 2.0，24.6% 效率。Hi-MO X10 系列中最高功率。",
    },
    panelSpecs: {
      power: "650W",
      efficiency: "24.6%",
      cellType: "HPBC 2.0",
      glassType: "Dual Glass",
      dimensions: "2382×1134×30mm",
      weight: "33.5kg",
      bifacial: true,
      features: [
        {
          ar: "تقنية HPBC 2.0 — أعلى كفاءة 24.6%",
          en: "HPBC 2.0 — highest efficiency 24.6%",
          zh: "HPBC 2.0——最高效率 24.6%",
        },
        {
          ar: "معامل حراري ممتاز -0.26%/°C",
          en: "Excellent temperature coefficient -0.26%/°C",
          zh: "优异的温度系数 -0.26%/°C",
        },
        {
          ar: "تصميم إطار خاص يقلل تراكم الغبار",
          en: "Special frame reduces dust accumulation",
          zh: "特殊框架减少灰尘积聚",
        },
        {
          ar: "ضمان 15 سنة منتج + 30 سنة أداء",
          en: "15-year product + 30-year performance warranty",
          zh: "15 年产品质保 + 30 年性能质保",
        },
      ],
    },
  },

  /* ============================================================
     -------- إنفرترات --------
     ============================================================ */
  {
    id: "solenux-5k-1p",
    name: "HADI ENERGY LHG5K",
    brand: "Solenux",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_6.webp",
    shortDesc: {
      ar: "إنفرتر هجين أحادي الفاز 5 كيلو واط",
      en: "Single-phase 5kW hybrid inverter",
      zh: "单相 5kW 混合逆变器",
    },
    specs: {
      ar: "قدرة 5kW، أحادي الفاز، هجين. جهد بطارية منخفض 48V مع محول عزل.",
      en: "5kW, single-phase, hybrid. Low-voltage 48V battery with transformer isolation.",
      zh: "5kW，单相，混合型。48V 低压电池，带变压器隔离。",
    },
    inverterSpecs: {
      power: "5 kW",
      phase: "single",
      type: "hybrid",
      batteryVoltage: "40-60V",
      maxPVPower: "10000W",
      mpptTrackers: "2",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "AC Coupling لتحديث الأنظمة الموجودة",
          en: "AC coupling to retrofit existing systems",
          zh: "AC 耦合，可升级现有系统",
        },
        {
          ar: "6 فترات شحن/تفريغ يومياً",
          en: "6 time periods for daily charging/discharging",
          zh: "每天 6 个充放电时段",
        },
        {
          ar: "دعم تخزين الطاقة من المولّد الديزل",
          en: "Support storing energy from diesel generator",
          zh: "支持从柴油发电机存储能量",
        },
        {
          ar: "شاشة LCD ملونة + حماية IP65",
          en: "Colorful LCD + IP65 protection",
          zh: "彩色 LCD + IP65 防护",
        },
        {
          ar: "دعم حتى 16 جهاز بالتوازي",
          en: "Up to 16 units in parallel",
          zh: "最多 16 台并联",
        },
        {
          ar: "ضمان 5 سنوات (10 سنوات اختياري)",
          en: "5-year warranty (10-year optional)",
          zh: "5 年质保（可选 10 年）",
        },
      ],
    },
  },
  {
    id: "solenux-6k-1p",
    name: "HADI ENERGY LHG6K",
    brand: "Solenux",
    category: "inverters",
    image: "/imgs/solenux_6k.webp",
    shortDesc: {
      ar: "إنفرتر هجين أحادي الفاز 6 كيلو واط",
      en: "Single-phase 6kW hybrid inverter",
      zh: "单相 6kW 混合逆变器",
    },
    specs: {
      ar: "قدرة 6kW، أحادي الفاز، هجين. تيار شحن/تفريغ حتى 135A.",
      en: "6kW, single-phase, hybrid. Charging/discharging up to 135A.",
      zh: "6kW，单相，混合型。充放电最高 135A。",
    },
    inverterSpecs: {
      power: "6 kW",
      phase: "single",
      type: "hybrid",
      batteryVoltage: "40-60V",
      maxPVPower: "12000W",
      mpptTrackers: "2",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "AC Coupling لتحديث الأنظمة الموجودة",
          en: "AC coupling to retrofit existing systems",
          zh: "AC 耦合，可升级现有系统",
        },
        {
          ar: "6 فترات شحن/تفريغ يومياً",
          en: "6 time periods for daily charging/discharging",
          zh: "每天 6 个充放电时段",
        },
        {
          ar: "دعم تخزين الطاقة من المولّد الديزل",
          en: "Support storing energy from diesel generator",
          zh: "支持从柴油发电机存储能量",
        },
        {
          ar: "شاشة LCD ملونة + حماية IP65",
          en: "Colorful LCD + IP65 protection",
          zh: "彩色 LCD + IP65 防护",
        },
        {
          ar: "دعم حتى 16 جهاز بالتوازي",
          en: "Up to 16 units in parallel",
          zh: "最多 16 台并联",
        },
        {
          ar: "ضمان 5 سنوات (10 سنوات اختياري)",
          en: "5-year warranty (10-year optional)",
          zh: "5 年质保（可选 10 年）",
        },
      ],
    },
  },
  {
    id: "solenux-8k-1p",
    name: "HADI ENERGY LHG8K",
    brand: "Solenux",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_2.webp",
    shortDesc: {
      ar: "إنفرتر هجين أحادي الفاز 8 كيلو واط",
      en: "Single-phase 8kW hybrid inverter",
      zh: "单相 8kW 混合逆变器",
    },
    specs: {
      ar: "قدرة 8kW، أحادي الفاز، هجين. تيار شحن/تفريغ حتى 190A.",
      en: "8kW, single-phase, hybrid. Charging/discharging up to 190A.",
      zh: "8kW，单相，混合型。充放电最高 190A。",
    },
    inverterSpecs: {
      power: "8 kW",
      phase: "single",
      type: "hybrid",
      batteryVoltage: "40-60V",
      maxPVPower: "16000W",
      mpptTrackers: "2",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "AC Coupling لتحديث الأنظمة الموجودة",
          en: "AC coupling to retrofit existing systems",
          zh: "AC 耦合，可升级现有系统",
        },
        {
          ar: "6 فترات شحن/تفريغ يومياً",
          en: "6 time periods for daily charging/discharging",
          zh: "每天 6 个充放电时段",
        },
        {
          ar: "دعم تخزين الطاقة من المولّد الديزل",
          en: "Support storing energy from diesel generator",
          zh: "支持从柴油发电机存储能量",
        },
        {
          ar: "شاشة LCD ملونة + حماية IP65",
          en: "Colorful LCD + IP65 protection",
          zh: "彩色 LCD + IP65 防护",
        },
        {
          ar: "دعم حتى 16 جهاز بالتوازي",
          en: "Up to 16 units in parallel",
          zh: "最多 16 台并联",
        },
        {
          ar: "ضمان 5 سنوات (10 سنوات اختياري)",
          en: "5-year warranty (10-year optional)",
          zh: "5 年质保（可选 10 年）",
        },
      ],
    },
  },
  {
    id: "solenux-10k-3p",
    name: "HADI ENERGY LHG10K",
    brand: "Solenux",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_3.webp",
    shortDesc: {
      ar: "إنفرتر هجين ثلاثي الفاز 10 كيلو واط",
      en: "Three-phase 10kW hybrid inverter",
      zh: "三相 10kW 混合逆变器",
    },
    specs: {
      ar: "قدرة 10kW، ثلاثي الفاز، هجين. 100% Unbalanced Output.",
      en: "10kW, three-phase, hybrid. 100% unbalanced output.",
      zh: "10kW，三相，混合型。100% 不平衡输出。",
    },
    inverterSpecs: {
      power: "10 kW",
      phase: "three",
      type: "hybrid",
      batteryVoltage: "200-800V",
      maxPVPower: "15000W",
      mpptTrackers: "2",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "جهد بطارية منخفض 48V مع محول عزل",
          en: "48V low-voltage battery with transformer isolation",
          zh: "48V 低压电池，带变压器隔离",
        },
        {
          ar: "100% Three-phase Unbalanced Output",
          en: "100% three-phase unbalanced output",
          zh: "100% 三相不平衡输出",
        },
        {
          ar: "AC Coupling لتحديث الأنظمة",
          en: "AC coupling to retrofit systems",
          zh: "AC 耦合升级系统",
        },
        {
          ar: "6 فترات شحن/تفريغ يومياً",
          en: "6 time periods for daily charging/discharging",
          zh: "每天 6 个充放电时段",
        },
        {
          ar: "دعم تخزين الطاقة من المولّد الديزل",
          en: "Support storing energy from diesel generator",
          zh: "支持从柴油发电机存储能量",
        },
        {
          ar: "دعم حتى 10 أجهزة بالتوازي",
          en: "Up to 10 units in parallel",
          zh: "最多 10 台并联",
        },
        {
          ar: "ضمان 5 سنوات (10 سنوات اختياري)",
          en: "5-year warranty (10-year optional)",
          zh: "5 年质保（可选 10 年）",
        },
      ],
    },
    badge: "featured",
  },
  {
    id: "solenux-12k-3p",
    name: "HADI ENERGY LHG12K",
    brand: "Solenux",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_2.webp",
    shortDesc: {
      ar: "إنفرتر هجين ثلاثي الفاز 12 كيلو واط",
      en: "Three-phase 12kW hybrid inverter",
      zh: "三相 12kW 混合逆变器",
    },
    specs: {
      ar: "قدرة 12kW، ثلاثي الفاز، هجين. تيار شحن/تفريغ 26A.",
      en: "12kW, three-phase, hybrid. Charge/discharge current 26A.",
      zh: "12kW，三相，混合型。充放电电流 26A。",
    },
    inverterSpecs: {
      power: "12 kW",
      phase: "three",
      type: "hybrid",
      batteryVoltage: "200-800V",
      maxPVPower: "18000W",
      mpptTrackers: "2",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "جهد بطارية منخفض 48V مع محول عزل",
          en: "48V low-voltage battery with transformer isolation",
          zh: "48V 低压电池，带变压器隔离",
        },
        {
          ar: "100% Three-phase Unbalanced Output",
          en: "100% three-phase unbalanced output",
          zh: "100% 三相不平衡输出",
        },
        {
          ar: "AC Coupling لتحديث الأنظمة",
          en: "AC coupling to retrofit systems",
          zh: "AC 耦合升级系统",
        },
        {
          ar: "6 فترات شحن/تفريغ يومياً",
          en: "6 time periods for daily charging/discharging",
          zh: "每天 6 个充放电时段",
        },
        {
          ar: "دعم تخزين الطاقة من المولّد الديزل",
          en: "Support storing energy from diesel generator",
          zh: "支持从柴油发电机存储能量",
        },
        {
          ar: "دعم حتى 10 أجهزة بالتوازي",
          en: "Up to 10 units in parallel",
          zh: "最多 10 台并联",
        },
        {
          ar: "ضمان 5 سنوات (10 سنوات اختياري)",
          en: "5-year warranty (10-year optional)",
          zh: "5 年质保（可选 10 年）",
        },
      ],
    },
  },
  {
    id: "solenux-15k-3p",
    name: "HADI ENERGY LHG15K",
    brand: "Solenux",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_5.webp",
    shortDesc: {
      ar: "إنفرتر هجين ثلاثي الفاز 15 كيلو واط",
      en: "Three-phase 15kW hybrid inverter",
      zh: "三相 15kW 混合逆变器",
    },
    specs: {
      ar: "قدرة 15kW، ثلاثي الفاز، هجين. MPPT مزدوج بمدى 200-850V.",
      en: "15kW, three-phase, hybrid. Dual MPPT with 200-850V range.",
      zh: "15kW，三相，混合型。双 MPPT，200-850V 范围。",
    },
    inverterSpecs: {
      power: "15 kW",
      phase: "three",
      type: "hybrid",
      batteryVoltage: "200-800V",
      maxPVPower: "22500W",
      mpptTrackers: "2",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "جهد بطارية منخفض 48V مع محول عزل",
          en: "48V low-voltage battery with transformer isolation",
          zh: "48V 低压电池，带变压器隔离",
        },
        {
          ar: "100% Three-phase Unbalanced Output",
          en: "100% three-phase unbalanced output",
          zh: "100% 三相不平衡输出",
        },
        {
          ar: "تيار شحن/تفريغ 550A",
          en: "Charge/discharge current 550A",
          zh: "充放电电流 550A",
        },
        {
          ar: "دعم تخزين الطاقة من المولّد الديزل",
          en: "Support storing energy from diesel generator",
          zh: "支持从柴油发电机存储能量",
        },
        {
          ar: "دعم حتى 10 أجهزة بالتوازي",
          en: "Up to 10 units in parallel",
          zh: "最多 10 台并联",
        },
        {
          ar: "ضمان 5 سنوات (10 سنوات اختياري)",
          en: "5-year warranty (10-year optional)",
          zh: "5 年质保（可选 10 年）",
        },
      ],
    },
  },
  {
    id: "solenux-20k-3p",
    name: "HADI ENERGY LHG20K",
    brand: "Solenux",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_4.webp",
    shortDesc: {
      ar: "إنفرتر هجين ثلاثي الفاز 20 كيلو واط",
      en: "Three-phase 20kW hybrid inverter",
      zh: "三相 20kW 混合逆变器",
    },
    specs: {
      ar: "قدرة 20kW، ثلاثي الفاز، هجين. الأقوى في السلسلة للمشاريع الكبيرة.",
      en: "20kW, three-phase, hybrid. Most powerful in the series for large projects.",
      zh: "20kW，三相，混合型。系列中最强，适合大型项目。",
    },
    inverterSpecs: {
      power: "20 kW",
      phase: "three",
      type: "hybrid",
      batteryVoltage: "200-800V",
      maxPVPower: "30000W",
      mpptTrackers: "2",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "جهد بطارية منخفض 48V مع محول عزل",
          en: "48V low-voltage battery with transformer isolation",
          zh: "48V 低压电池，带变压器隔离",
        },
        {
          ar: "100% Three-phase Unbalanced Output",
          en: "100% three-phase unbalanced output",
          zh: "100% 三相不平衡输出",
        },
        {
          ar: "تيار شحن/تفريغ 550A",
          en: "Charge/discharge current 550A",
          zh: "充放电电流 550A",
        },
        {
          ar: "دعم تخزين الطاقة من المولّد الديزل",
          en: "Support storing energy from diesel generator",
          zh: "支持从柴油发电机存储能量",
        },
        {
          ar: "دعم حتى 10 أجهزة بالتوازي",
          en: "Up to 10 units in parallel",
          zh: "最多 10 台并联",
        },
        {
          ar: "ضمان 5 سنوات (10 سنوات اختياري)",
          en: "5-year warranty (10-year optional)",
          zh: "5 年质保（可选 10 年）",
        },
      ],
    },
  },
  {
    id: "sinexcel-6k-1p",
    name: "HADI ENERGY  6KW",
    brand: "Sinexcel",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_1.webp",
    shortDesc: {
      ar: "إنفرتر Off-grid أحادي الفاز 6 كيلو واط",
      en: "Single-phase 6kW off-grid inverter",
      zh: "单相 6kW 离网逆变器",
    },
    specs: {
      ar: "قدرة 6kW، أحادي الفاز، Off-grid. كفاءة 97.6% مع 3-4 MPPT.",
      en: "6kW, single-phase, off-grid. 97.6% efficiency with 3-4 MPPTs.",
      zh: "6kW，单相，离网。97.6% 效率，3-4 个 MPPT。",
    },
    inverterSpecs: {
      power: "6 kW",
      phase: "single",
      type: "off-grid",
      batteryVoltage: "48V (42-58V)",
      maxPVPower: "9600W",
      mpptTrackers: "3-4",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "Max Efficiency 97.5% — 3-5% أعلى من المتوسط",
          en: "Max efficiency 97.5% — 3-5% above average",
          zh: "最高效率 97.5%——高于平均水平 3-5%",
        },
        {
          ar: "125-250V PV Input Power",
          en: "125-250V PV input power",
          zh: "125-250V 光伏输入功率",
        },
        {
          ar: "2-4 MPPTs + 18A PV Input Current",
          en: "2-4 MPPTs + 18A PV input current",
          zh: "2-4 个 MPPT + 18A 光伏输入电流",
        },
        {
          ar: "تيار شحن/تفريغ 80A-200A",
          en: "Charging/discharging 80A-200A",
          zh: "充放电 80A-200A",
        },
        {
          ar: "125-150% Overload",
          en: "125-150% overload",
          zh: "125-150% 过载",
        },
        { ar: "ضمان 5 سنوات", en: "5-year warranty", zh: "5 年质保" },
      ],
    },
  },
  {
    id: "sinexcel-12k-1p",
    name: "HADI ENERGY  12KW",
    brand: "Sinexcel",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_2.webp",
    shortDesc: {
      ar: "إنفرتر Off-grid أحادي الفاز 12 كيلو واط",
      en: "Single-phase 12kW off-grid inverter",
      zh: "单相 12kW 离网逆变器",
    },
    specs: {
      ar: "قدرة 12kW، أحادي الفاز، Off-grid. الأقوى في السلسلة أحادية الفاز.",
      en: "12kW, single-phase, off-grid. Most powerful in the single-phase series.",
      zh: "12kW，单相，离网。单相系列中最强。",
    },
    inverterSpecs: {
      power: "12 kW",
      phase: "single",
      type: "off-grid",
      batteryVoltage: "48V (42-58V)",
      maxPVPower: "19200W",
      mpptTrackers: "4",
      maxEfficiency: "97.6%",
      features: [
        {
          ar: "Max Efficiency 97.5% — 3-5% أعلى من المتوسط",
          en: "Max efficiency 97.5% — 3-5% above average",
          zh: "最高效率 97.5%——高于平均水平 3-5%",
        },
        {
          ar: "190-460V Grid Input Power",
          en: "190-460V grid input power",
          zh: "190-460V 电网输入功率",
        },
        {
          ar: "60A-100A Grid Input Current",
          en: "60A-100A grid input current",
          zh: "60A-100A 电网输入电流",
        },
        {
          ar: "دعم حتى 6 أجهزة بالتوازي",
          en: "Up to 6 units in parallel",
          zh: "最多 6 台并联",
        },
        {
          ar: "125-150% Overload",
          en: "125-150% overload",
          zh: "125-150% 过载",
        },
        { ar: "ضمان 5 سنوات", en: "5-year warranty", zh: "5 年质保" },
      ],
    },
  },
  {
    id: "sinexcel-10k-3p",
    name: "HADI ENERGY  10KW",
    brand: "Sinexcel",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_3.webp",
    shortDesc: {
      ar: "إنفرتر Off-grid ثلاثي الفاز 10 كيلو واط",
      en: "Three-phase 10kW off-grid inverter",
      zh: "三相 10kW 离网逆变器",
    },
    specs: {
      ar: "قدرة 10kW، ثلاثي الفاز، Off-grid. تقنية SiC بكفاءة 98.2%.",
      en: "10kW, three-phase, off-grid. SiC technology with 98.2% efficiency.",
      zh: "10kW，三相，离网。SiC 技术，效率 98.2%。",
    },
    inverterSpecs: {
      power: "10 kW",
      phase: "three",
      type: "off-grid",
      batteryVoltage: "200-800V",
      maxPVPower: "20000W",
      mpptTrackers: "2",
      maxEfficiency: "97.5%",
      features: [
        {
          ar: "100% Three Phase Unbalance",
          en: "100% three-phase unbalance",
          zh: "100% 三相不平衡",
        },
        {
          ar: "SiC Technology — كفاءة 98.2%",
          en: "SiC technology — 98.2% efficiency",
          zh: "SiC 技术——98.2% 效率",
        },
        {
          ar: "منفذا بطارية مستقلان (خلط قديم وجديد)",
          en: "2 independent battery ports (mix old & new)",
          zh: "2 个独立电池端口（可混合新旧）",
        },
        {
          ar: "تبديل On/Off-grid في أقل من 10ms",
          en: "<10ms on/off-grid switchover",
          zh: "<10ms 并离网切换",
        },
        {
          ar: "دعم 200% Grid Input Power",
          en: "Support 200% grid input power",
          zh: "支持 200% 电网输入功率",
        },
        {
          ar: "دعم 184-276V Grid Voltage Range",
          en: "Support 184-276V grid voltage range",
          zh: "支持 184-276V 电网电压范围",
        },
        { ar: "ضمان 5 سنوات", en: "5-year warranty", zh: "5 年质保" },
      ],
    },
    badge: "featured",
  },
  {
    id: "sinexcel-20k-3p",
    name: "HADI ENERGY  20KW",
    brand: "Sinexcel",
    category: "inverters",
    image: "/imgs/hadi_energy_inverter_4.webp",
    shortDesc: {
      ar: "إنفرتر Off-grid ثلاثي الفاز 20 كيلو واط",
      en: "Three-phase 20kW off-grid inverter",
      zh: "三相 20kW 离网逆变器",
    },
    specs: {
      ar: "قدرة 20kW، ثلاثي الفاز، Off-grid. الأقوى للمشاريع الصناعية.",
      en: "20kW, three-phase, off-grid. Most powerful for industrial projects.",
      zh: "20kW，三相，离网。工业项目中最强。",
    },
    inverterSpecs: {
      power: "20 kW",
      phase: "three",
      type: "off-grid",
      batteryVoltage: "200-800V",
      maxPVPower: "40000W",
      mpptTrackers: "2",
      maxEfficiency: "97.5%",
      features: [
        {
          ar: "100% Three Phase Unbalance",
          en: "100% three-phase unbalance",
          zh: "100% 三相不平衡",
        },
        {
          ar: "SiC Technology — كفاءة 98.2%",
          en: "SiC technology — 98.2% efficiency",
          zh: "SiC 技术——98.2% 效率",
        },
        {
          ar: "منفذا بطارية مستقلان (خلط قديم وجديد)",
          en: "2 independent battery ports (mix old & new)",
          zh: "2 个独立电池端口（可混合新旧）",
        },
        {
          ar: "تبديل On/Off-grid في أقل من 10ms",
          en: "<10ms on/off-grid switch transition",
          zh: "<10ms 并离网切换",
        },
        {
          ar: "Support 200% Grid Input Power",
          en: "Support 200% grid input power",
          zh: "支持 200% 电网输入功率",
        },
        {
          ar: "دعم حتى 6 أجهزة بالتوازي",
          en: "Up to 6 units in parallel",
          zh: "最多 6 台并联",
        },
        { ar: "ضمان 5 سنوات", en: "5-year warranty", zh: "5 年质保" },
      ],
    },
  },
];

/* ============================================================
   نصوص القسم
   ============================================================ */
const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    headingHighlight: string;
    subtext: string;
    ctaProduct: string;
    ctaBrowseAll: string;
    featuredBadge: string;
    prev: string;
    next: string;
    capacityLabel: string;
    voltageLabel: string;
    currentLabel: string;
    cyclesLabel: string;
    powerLabel: string;
    efficiencyLabel: string;
    cellTypeLabel: string;
    phaseLabel: string;
    typeLabel: string;
    mpptLabel: string;
    singlePhase: string;
    threePhase: string;
    hybrid: string;
    offGrid: string;
    featuresCount: string;
  }
> = {
  ar: {
    eyebrow: "منتجاتنا",
    heading: "تقنيات عالمية،",
    headingHighlight: "موثوقة ومتاحة",
    subtext:
      "نوفر لك أفضل المنتجات من أرقى المصانع العالمية، مع ضمان حقيقي ودعم فني مستمر.",
    ctaProduct: "اكتشف المنتج",
    ctaBrowseAll: "استعرض كل المنتجات",
    featuredBadge: "الأكثر طلباً",
    prev: "السابق",
    next: "التالي",
    capacityLabel: "السعة",
    voltageLabel: "الجهد",
    currentLabel: "التيار",
    cyclesLabel: "الدورات",
    powerLabel: "القدرة",
    efficiencyLabel: "الكفاءة",
    cellTypeLabel: "النوع",
    phaseLabel: "الفاز",
    typeLabel: "الطراز",
    mpptLabel: "MPPT",
    singlePhase: "أحادي",
    threePhase: "ثلاثي",
    hybrid: "هجين",
    offGrid: "Off-grid",
    featuresCount: "ميزة",
  },
  en: {
    eyebrow: "Our Products",
    heading: "World-class tech,",
    headingHighlight: "trusted and available",
    subtext:
      "We bring you the best products from the world's top factories, with real warranty and ongoing technical support.",
    ctaProduct: "Discover product",
    ctaBrowseAll: "Browse all products",
    featuredBadge: "Best seller",
    prev: "Previous",
    next: "Next",
    capacityLabel: "Capacity",
    voltageLabel: "Voltage",
    currentLabel: "Current",
    cyclesLabel: "Cycles",
    powerLabel: "Power",
    efficiencyLabel: "Efficiency",
    cellTypeLabel: "Type",
    phaseLabel: "Phase",
    typeLabel: "Type",
    mpptLabel: "MPPT",
    singlePhase: "Single",
    threePhase: "Three",
    hybrid: "Hybrid",
    offGrid: "Off-grid",
    featuresCount: "features",
  },
  zh: {
    eyebrow: "我们的产品",
    heading: "世界级技术，",
    headingHighlight: "值得信赖且现货供应",
    subtext:
      "我们为您带来全球顶级工厂的最优产品，附带真实质保和持续的技术支持。",
    ctaProduct: "了解产品",
    ctaBrowseAll: "浏览所有产品",
    featuredBadge: "最畅销",
    prev: "上一个",
    next: "下一个",
    capacityLabel: "容量",
    voltageLabel: "电压",
    currentLabel: "电流",
    cyclesLabel: "循环",
    powerLabel: "功率",
    efficiencyLabel: "效率",
    cellTypeLabel: "类型",
    phaseLabel: "相数",
    typeLabel: "类型",
    mpptLabel: "MPPT",
    singlePhase: "单相",
    threePhase: "三相",
    hybrid: "混合",
    offGrid: "离网",
    featuresCount: "项功能",
  },
};

/* ============================================================
   Hook: قراءة اللغة
   ============================================================ */
function useQaddourLang(): Lang {
  const [lang, setLang] = useState<Lang>("ar");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && LANGS.includes(saved)) setLang(saved);
    } catch {}

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ lang: Lang }>).detail;
      if (detail?.lang && LANGS.includes(detail.lang)) setLang(detail.lang);
    };
    window.addEventListener(LANG_EVENT, handler as EventListener);
    return () =>
      window.removeEventListener(LANG_EVENT, handler as EventListener);
  }, []);

  return lang;
}

/* ============================================================
   Hook: كشف حجم الشاشة
   ============================================================ */
function useIsMobile(breakpoint = 768): boolean | null {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

/* ============================================================
   Product Image
   ============================================================ */
function ProductImage({ product }: { product: Product }) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-contain"
        draggable={false}
      />
    );
  }

  const gradients: Record<string, string> = {
    batteries: "linear-gradient(135deg, #FFF2E8 0%, #FFE0CC 100%)",
    panels: "linear-gradient(135deg, #E8F0FF 0%, #CCDCFF 100%)",
    inverters: "linear-gradient(135deg, #F0F8EE 0%, #DAEDD5 100%)",
  };

  const bg = gradients[product.category] || gradients.batteries;

  return (
    <div
      className="w-full h-full relative flex items-center justify-center overflow-hidden rounded-2xl"
      style={{ background: bg }}
    >
      <svg aria-hidden className="absolute inset-0 w-full h-full opacity-40">
        <defs>
          <pattern
            id={`ph-${product.id}`}
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="1" fill="#2563EB" opacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#ph-${product.id})`} />
      </svg>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        <Zap
          className="mb-2"
          style={{ color: "#2563EB", width: 40, height: 40 }}
          strokeWidth={1.5}
        />
        <span
          className="font-bold tracking-tight"
          style={{ color: "#2563EB", fontSize: "0.95rem" }}
        >
          {product.brand}
        </span>
      </div>
    </div>
  );
}

/* ============================================================
   Component: CategoryTabs
   ============================================================ */
function CategoryTabs({
  categories,
  activeId,
  onSelect,
  lang,
}: {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
  lang: Lang;
}) {
  return (
    <div className="flex justify-center mb-8 sm:mb-12">
      <div className="relative inline-flex items-center gap-1 p-1.5 rounded-full bg-white/70 backdrop-blur-xl border border-[#0F1B2D]/10 shadow-[0_8px_30px_-12px_rgba(15,27,45,0.1)]">
        {categories.map((cat) => {
          const active = cat.id === activeId;
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`relative px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-tight transition-colors duration-300 ${
                active ? "text-white" : "text-[#0F1B2D]/70 hover:text-[#0F1B2D]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="tab-active-bg"
                  className="absolute inset-0 rounded-full bg-[#2563EB] shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)]"
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <span className="relative z-10">{cat.label[lang]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   Component: ProductShowcase
   ============================================================ */
function ProductShowcase({
  products,
  lang,
  t,
}: {
  products: Product[];
  lang: Lang;
  t: (typeof COPY)[Lang];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const count = products.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [products]);

  const navigate = (dir: "next" | "prev") => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) =>
      dir === "next" ? (prev + 1) % count : (prev + count - 1) % count,
    );
    setTimeout(() => setIsAnimating(false), 650);
  };

  const activeProduct = products[activeIndex];
  const isFeatured = activeProduct.badge === "featured";

  const getRole = (
    i: number,
  ):
    | "center"
    | "sideLeft"
    | "sideRight"
    | "farLeft"
    | "farRight"
    | "hidden" => {
    const diff = (i - activeIndex + count) % count;
    if (diff === 0) return "center";
    if (diff === 1) return "sideRight";
    if (diff === count - 1) return "sideLeft";
    if (diff === 2) return "farRight";
    if (diff === count - 2) return "farLeft";
    return "hidden";
  };

  const roleStyles: Record<
    string,
    { x: string; scale: number; blur: number; opacity: number; zIndex: number }
  > = {
    center: { x: "0%", scale: 1, blur: 0, opacity: 1, zIndex: 30 },
    sideLeft: { x: "-105%", scale: 0.62, blur: 3, opacity: 0.5, zIndex: 20 },
    sideRight: { x: "105%", scale: 0.62, blur: 3, opacity: 0.5, zIndex: 20 },
    farLeft: { x: "-165%", scale: 0.42, blur: 6, opacity: 0.25, zIndex: 10 },
    farRight: { x: "165%", scale: 0.42, blur: 6, opacity: 0.25, zIndex: 10 },
    hidden: { x: "0%", scale: 0.3, blur: 10, opacity: 0, zIndex: 0 },
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } },
  ) => {
    const threshold = 50;
    const velocityThreshold = 400;
    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      navigate("next");
    } else if (
      info.offset.x > threshold ||
      info.velocity.x > velocityThreshold
    ) {
      navigate("prev");
    }
  };

  return (
    <div className="relative w-full">
      {/* النقاط */}
      <div className="flex items-center justify-center gap-1.5 mb-6 sm:mb-8">
        {products.map((_, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={i}
              onClick={() => !isAnimating && setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="group p-1"
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  isActive
                    ? "w-5 h-1 bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.6)]"
                    : "w-1 h-1 bg-[#0F1B2D]/25 group-hover:bg-[#0F1B2D]/50"
                }`}
                style={{
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
            </button>
          );
        })}
      </div>

      <div className="relative">
        {/* زر السابق */}
        <motion.button
          onClick={() => navigate("prev")}
          disabled={isAnimating}
          className="absolute top-1/2 -translate-y-1/2 start-0 sm:start-4 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/85 backdrop-blur-md border border-[#0F1B2D]/12 flex items-center justify-center text-[#0F1B2D] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-all duration-300 shadow-[0_8px_24px_-8px_rgba(15,27,45,0.2)] disabled:opacity-50"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={t.prev}
        >
          <ArrowLeft
            className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180"
            strokeWidth={2.2}
          />
        </motion.button>

        {/* زر التالي */}
        <motion.button
          onClick={() => navigate("next")}
          disabled={isAnimating}
          className="absolute top-1/2 -translate-y-1/2 end-0 sm:end-4 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/85 backdrop-blur-md border border-[#0F1B2D]/12 flex items-center justify-center text-[#0F1B2D] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-all duration-300 shadow-[0_8px_24px_-8px_rgba(15,27,45,0.2)] disabled:opacity-50"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={t.next}
        >
          <ArrowRight
            className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180"
            strokeWidth={2.2}
          />
        </motion.button>

        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          className="relative w-full h-[420px] sm:h-[480px] flex items-center justify-center select-none"
          style={{
            perspective: "1400px",
            cursor: isAnimating ? "default" : "grab",
            touchAction: "pan-y",
          }}
        >
          {/* توهج خلف البطاقة المركزية */}
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none z-[5]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(37,99,235,0.20) 0%, rgba(37,99,235,0.05) 45%, transparent 70%)",
              filter: "blur(70px)",
            }}
          />

          {/* البطاقات الجانبية */}
          {products.map((product, i) => {
            const role = getRole(i);
            const style = roleStyles[role];
            if (role === "center") return null;

            return (
              <motion.div
                key={`side-${product.id}`}
                className="absolute top-1/2 left-1/2 w-[200px] sm:w-[240px] -translate-y-1/2"
                style={{
                  zIndex: style.zIndex,
                  transformStyle: "preserve-3d",
                }}
                animate={{
                  x: style.x,
                  scale: style.scale,
                  opacity: style.opacity,
                  filter: `blur(${style.blur}px)`,
                  translateX: "-50%",
                }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  if (isAnimating) return;
                  if (role === "sideLeft" || role === "farLeft")
                    navigate("prev");
                  else if (role === "sideRight" || role === "farRight")
                    navigate("next");
                }}
              >
                <div className="rounded-3xl bg-white/60 backdrop-blur-xl border border-[#0F1B2D]/10 p-4 aspect-[4/5] cursor-grab">
                  <div className="w-full h-[70%] mb-3">
                    <ProductImage product={product} />
                  </div>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-[#5A6473] font-semibold mb-1">
                    {product.brand}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0F1B2D] leading-snug line-clamp-2">
                    {product.name}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* البطاقة المركزية */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-[35] w-[280px] sm:w-[340px] lg:w-[380px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="absolute inset-0 rounded-3xl bg-white/75 backdrop-blur-2xl border border-[#0F1B2D]/12"
                style={{
                  boxShadow:
                    "0 30px 60px -20px rgba(15,27,45,0.25), inset 0 1px 0 rgba(255,255,255,0.7)",
                }}
              />

              <div className="relative p-4 sm:p-5">
                {/* Badge */}
                {isFeatured && (
                  <div className="inline-flex items-center gap-1.5 mb-3">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inline-flex w-full h-full rounded-full bg-[#2563EB] opacity-70 animate-ping" />
                      <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                    </span>
                    <span className="text-[9px] tracking-[0.16em] uppercase font-bold text-[#2563EB]">
                      {t.featuredBadge}
                    </span>
                  </div>
                )}

                {/* الصورة */}
                <div className="w-full aspect-[5/4] mb-4">
                  <ProductImage product={activeProduct} />
                </div>

                {/* المعلومات */}
                <div className="text-start">
                  <div className="text-[10px] tracking-[0.22em] uppercase text-[#5A6473] font-semibold mb-1">
                    {activeProduct.brand}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F1B2D] tracking-tight leading-snug mb-2">
                    {activeProduct.name}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-[#5A6473] leading-relaxed mb-3 line-clamp-2">
                    {activeProduct.shortDesc[lang]}
                  </p>

                  {/* ============================================
                      بطارية: شبكة 2×2
                      ============================================ */}
                  {activeProduct.batterySpecs ? (
                    <div className="mb-3 pt-2.5 border-t border-[#0F1B2D]/8">
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.capacityLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.batterySpecs.capacity}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.voltageLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.batterySpecs.voltage}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.currentLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.batterySpecs.current}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.cyclesLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.batterySpecs.cycles}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#5A6473]/80">
                        <span className="w-1 h-1 rounded-full bg-[#2563EB]" />
                        <span>
                          {activeProduct.batterySpecs.features.length}{" "}
                          {t.featuresCount}
                        </span>
                      </div>
                    </div>
                  ) : activeProduct.panelSpecs ? (
                    /* ============================================
                       لوح شمسي: شبكة 2×2
                       ============================================ */
                    <div className="mb-3 pt-2.5 border-t border-[#0F1B2D]/8">
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.powerLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.panelSpecs.power}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.efficiencyLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.panelSpecs.efficiency}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5 col-span-2">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.cellTypeLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D]">
                            {activeProduct.panelSpecs.cellType}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#5A6473]/80">
                        <span className="w-1 h-1 rounded-full bg-[#2563EB]" />
                        <span>
                          {activeProduct.panelSpecs.features.length}{" "}
                          {t.featuresCount}
                        </span>
                      </div>
                    </div>
                  ) : activeProduct.inverterSpecs ? (
                    /* ============================================
                       إنفرتر: شبكة 2×2
                       ============================================ */
                    <div className="mb-3 pt-2.5 border-t border-[#0F1B2D]/8">
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.powerLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.inverterSpecs.power}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.efficiencyLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D] tabular-nums">
                            {activeProduct.inverterSpecs.maxEfficiency}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.phaseLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D]">
                            {activeProduct.inverterSpecs.phase === "single"
                              ? t.singlePhase
                              : t.threePhase}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#5A6473]/70 font-semibold">
                            {t.typeLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#0F1B2D]">
                            {activeProduct.inverterSpecs.type === "hybrid"
                              ? t.hybrid
                              : t.offGrid}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#5A6473]/80">
                        <span className="w-1 h-1 rounded-full bg-[#2563EB]" />
                        <span>
                          {activeProduct.inverterSpecs.features.length}{" "}
                          {t.featuresCount}
                        </span>
                      </div>
                    </div>
                  ) : null}

                  <a
                    href={`/products/${activeProduct.id}`}
                    className="group flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#2563EB] text-white text-xs sm:text-sm font-semibold shadow-[0_10px_25px_-5px_rgba(37,99,235,0.35)] hover:bg-[#1D4ED8] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-5px_rgba(37,99,235,0.5)] transition-all duration-300"
                  >
                    {t.ctaProduct}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
   Component: SectionBackgroundImage
   ============================================================ */
function SectionBackgroundImage({
  isRTL,
  isMobile,
}: {
  isRTL: boolean;
  isMobile: boolean | null;
}) {
  if (isMobile === null) {
    return (
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 1, background: "#F2F0EA" }}
      />
    );
  }

  const imageSrc = isMobile ? BG_IMAGES.mobile : BG_IMAGES.desktop;

  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isRTL
            ? "radial-gradient(ellipse 70% 60% at 25% 50%, rgba(37,99,235,0.14) 0%, rgba(37,99,235,0.04) 45%, transparent 75%)"
            : "radial-gradient(ellipse 70% 60% at 75% 50%, rgba(37,99,235,0.14) 0%, rgba(37,99,235,0.04) 45%, transparent 75%)",
          filter: "blur(90px)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          maskImage: isRTL
            ? "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 18%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.9) 70%, #000 88%, #000 100%)"
            : "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.15) 18%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.9) 70%, #000 88%, #000 100%)",
          WebkitMaskImage: isRTL
            ? "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 18%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.9) 70%, #000 88%, #000 100%)"
            : "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.15) 18%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.9) 70%, #000 88%, #000 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 12%, #000 28%, #000 72%, rgba(0,0,0,0.5) 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 12%, #000 28%, #000 72%, rgba(0,0,0,0.5) 88%, transparent 100%)",
          }}
        >
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={BG_IMAGES.mobile}
              type="image/webp"
            />
            <source
              media="(min-width: 768px)"
              srcSet={BG_IMAGES.desktop}
              type="image/webp"
            />
            <img
              src={imageSrc}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                filter: "grayscale(1) contrast(1.12) brightness(1)",
                opacity: isMobile ? 0.28 : 0.24,
              }}
              loading="lazy"
            />
          </picture>

          <div
            className="absolute inset-0"
            style={{
              background: isRTL
                ? "linear-gradient(135deg, transparent 0%, rgba(37,99,235,0.05) 40%, rgba(37,99,235,0.20) 75%, rgba(96,165,250,0.28) 100%)"
                : "linear-gradient(225deg, transparent 0%, rgba(37,99,235,0.05) 40%, rgba(37,99,235,0.20) 75%, rgba(96,165,250,0.28) 100%)",
              mixBlendMode: "multiply",
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background: isRTL
                ? "radial-gradient(ellipse at 30% 50%, rgba(37,99,235,0.15) 0%, transparent 60%)"
                : "radial-gradient(ellipse at 70% 50%, rgba(37,99,235,0.15) 0%, transparent 60%)",
              mixBlendMode: "overlay",
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Component: Products
   ============================================================ */
export default function Products() {
  const lang = useQaddourLang();
  const t = COPY[lang];
  const isRTL = lang === "ar";
  const isMobile = useIsMobile(768);
  const [activeCategory, setActiveCategory] = useState<string>(
    CATEGORIES[0].id,
  );

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory],
  );

  return (
    <section
      id="products"
      className="relative w-full py-20 sm:py-28 overflow-hidden"
      style={{ background: "#F2F0EA" }}
    >
      <SectionBackgroundImage isRTL={isRTL} isMobile={isMobile} />

      {/* شبكة تقنية */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.4, zIndex: 2 }}
      >
        <defs>
          <pattern
            id="products-grid"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="rgba(15,27,45,0.06)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="products-fade" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="products-mask">
            <rect width="100%" height="100%" fill="url(#products-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#products-grid)"
          mask="url(#products-mask)"
        />
      </svg>

      {/* توهج علوي */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/3 w-[900px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(37,99,235,0.10) 0%, transparent 65%)",
          filter: "blur(90px)",
          zIndex: 2,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* العنوان */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="block w-6 h-px bg-[#2563EB]" />
            <span className="text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#2563EB] font-bold">
              {t.eyebrow}
            </span>
            <span className="block w-6 h-px bg-[#2563EB]" />
          </div>

          <h2
            className="font-bold tracking-tight leading-[1.15] text-[#0F1B2D]"
            style={{ fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)" }}
          >
            {t.heading}{" "}
            <span className="text-[#2563EB]">{t.headingHighlight}</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#5A6473] leading-relaxed max-w-2xl mx-auto">
            {t.subtext}
          </p>
        </motion.div>

        {/* Tabs */}
        <CategoryTabs
          categories={CATEGORIES}
          activeId={activeCategory}
          onSelect={setActiveCategory}
          lang={lang}
        />

        {/* الكاروسيل */}
        <ProductShowcase products={categoryProducts} lang={lang} t={t} />

        {/* زر استعرض الكل */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <a
            href="/products"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/70 backdrop-blur-md border border-[#0F1B2D]/15 text-[#0F1B2D] text-sm sm:text-base font-semibold hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-all duration-300"
          >
            {t.ctaBrowseAll}
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
