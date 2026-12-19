# 📘 ملف فلسفة التصميم — النسخة 1.1

> **ما تغيّر:** أضفت كل الدروس المستخلصة من قسم المقالات: انضباط الأوزان، لا بطاقات متداخلة، لا Selection Blue خارج الـ Typewriter، لا أرقام/وقت قراءة إلا بوظيفة، نمط الـ Overlay، وقواعد Hydration لتغيير اللغة. كل إضافة/تعديل مُعلَّم بـ **🆕** أو **✏️**.

---

```markdown
# 🎨 فلسفة التصميم — Qaddour Group

> **النسخة 1.1** · مرجع موحد لكل تصميم جديد داخل البراند.
> هذا الملف هو **المصدر الوحيد للحقيقة** (Single Source of Truth) لكل قرار بصري: الألوان، المسافات، الحركة، والتفاعل. أي شاشة جديدة تُقاس عليه.

---

## 1) فلسفتنا في سطر واحد

> **"طاقة نظيفة بثقة مؤسسية."**
> لا نبيع "بطاريات وألواح"، نحن نبيع **يقيناً**. لذلك تصميمنا:
> - **واضح** كالضوء الشمسي (مساحات بيضاء + تباين عالٍ).
> - **حيوي** كالطاقة (برتقالي متوهج بحركة محسوبة).
> - **موثوق** كالمؤسسات (كحلي عميق + شبكة تقنية + تايبوغرافي صارم).
> - **سوري بامتياز** (RTL أصلي، عربية أولاً، ثم EN/ZH كامتداد).

---

## 2) لوحة الألوان (Design Tokens)

### 2.1 الألوان الأساسية

| الاسم | Hex | الاستخدام | ملاحظة |
|---|---|---|---|
| **Text Dark** | `#0F1B2D` | النصوص الأساسية، العناوين، الخلفيات الداكنة | ليس أسود صريحاً — كحلي يوحي بالثقة |
| **Brand Orange** | `#FF6B1A` | CTA، التوهج، التمييز، الأيقونات النشطة | لون البراند الأول |
| **Brand Navy** | `#134696` | اسم البراند (suffix)، الروابط الهادئة | لون مساند |
| **Selection Blue** | `#3566CF` | خلفية الكلمة المحددة داخل الهيرو (typewriter) | **لون "التحديد" الوظيفي فقط** — لا يُستخدم كزر ولا كخلفية لنص مفتاحي في مقال/عنوان |
| **Brand Orange Hover** | `#E5570A` | hover على الأزرار البرتقالية | أغمق بـ ~10% |
| **Brand Orange Deep Text** | `#C2410C` | نص العنصر النشط في القوائم المنسدلة | للتباين مع `#FF6B1A/10` |

### 2.2 تدرجات البراند (Orange Family)

| Token | Hex | الاستخدام |
|---|---|---|
| Orange 100 | `#FFD8B4` | جسيمات الانفجار، حدود ناعمة |
| Orange 300 | `#FFB46E` | نقاط التوهج، الجسيمات المدارية |
| Orange 400 | `#FF9A3C` | حلقة ثانية من الجسيمات |
| Orange 500 | `#FF8C42` | بداية تدرج الأزرار (gradient start) |
| Orange 600 | `#FF6B1A` | **الأساس** |
| Orange 700 | `#E5570A` | hover + gradient end |

### 2.3 الأسطح والخلفيات

| Token | Hex | الاستخدام |
|---|---|---|
| Surface White | `#FAFAF7` | خلفية الصفحة (أوف-وايت دافئ — ليس `#FFF` صريحاً) |
| Surface Warm | `#F2F0EA` | خلفية أقسام شرح (How We Work) |
| Glass Light | `rgba(255,255,255,0.70)` | navbar عند التمرير |
| Glass Softer | `rgba(255,255,255,0.30)` | navbar أعلى الصفحة |
| Glass Border | `rgba(255,255,255,0.40)` | حدود الزجاج |

### 2.4 النصوص الثانوية

| Token | Hex | الاستخدام |
|---|---|---|
| Muted Text | `#5A6473` | الفقرات الوصفية، التسميات الصغيرة |
| Text on Dark | `#FFFFFF` | داخل الأزرار البرتقالية والـ badges الداكنة |

### 2.5 قواعد ألوان صارمة

✅ **افعل**
- استخدم `#FF6B1A` فقط لشيء **واحد** في الشاشة يكون هو الهدف (CTA / highlight).
- التدرجات البرتقالية تكون **دافئة → أغمق** (من `#FF8C42` إلى `#E5570A`) — لا تعكس الاتجاه.
- التوهجات (glows) تكون دائماً بشفافية `0.08 – 0.22` مع `blur(60–100px)`.
- النص فوق برتقالي = أبيض. النص فوق أبيض = كحلي `#0F1B2D`.
- 🆕 **البرتقالي كنص داخل عنوان كبير مسموح** — لعبارة مفتاحية واحدة فقط، بشرط `font-bold` + حجم `≥ 14px`. مثال: "**خلف الاسم التجاري**" برتقالي والباقي كحلي. **لا** تجعل العنوان كله برتقالياً.

❌ **لا تفعل**
- لا تستخدم `#FF6B1A` كنص على خلفية بيضاء مباشرة إلا إذا كان `font-bold` وبحجم `≥ 14px`.
- لا تخلط `#134696` (Navy) مع `#3566CF` (Selection) في نفس المكوّن — الأول هوية، الثاني وظيفة.
- لا تستخدم تدرجاً برتقالياً كنص (gradient text) — التدرجات للـ **fills** فقط.
- لا تضف ألواناً جديدة بدون تسجيلها في هذا الجدول أولاً.
- 🆕 **لا تستخدم `Selection Blue` كخلفية لنص مفتاحي** في البطاقات أو العناوين أو المقالات — هو حصراً لـ Typewriter الهيرو (تحديد وظيفي). التمييز في النصوص يكون بالحجم/الوزن/اللون الكحلي، لا بخلفية زرقاء.
- 🆕 **لا تجعل العنوان كله برتقالياً** — البرتقالي للعبارة المفتاحية فقط.

---

## 3) التايبوغرافي

### 3.1 الأحجام الأساسية (Fluid Type)

| العنصر | الحجم | Tailwind | ملاحظة |
|---|---|---|---|
| Hero H1 | `clamp(2rem, 5.4vw, 4.25rem)` | — | `leading-[1.2]` · `font-bold` · `tracking-tight` |
| Section H2 | `clamp(1.75rem, 4.5vw, 3.25rem)` | — | `leading-[1.15]` · `font-bold` |
| Hook (في القائمة) | `clamp(1.25rem, 2.4vw, 1.85rem)` | — | `leading-[1.25]` · `font-semibold` · `tracking-tight` |
| Step Title | `text-base sm:text-lg` | `font-bold` | `leading-snug` · `mb-2` |
| Body | `text-sm sm:text-base` | — | `leading-relaxed` · `text-[#5A6473]` · `font-normal` |
| Eyebrow | `text-[10px] sm:text-xs` | `tracking-[0.24em] uppercase font-bold` | بلون `#FF6B1A` — **اختياري**، لا يُفرض على كل قسم |
| Badge / Chip | `text-[10px] sm:text-[11px]` | `tracking-[0.18em] uppercase font-semibold` | |
| Fine Print | `text-[10px]` | `tracking-[0.22em] uppercase` | |

### 3.2 قواعد التايبوغرافي

✅ **افعل**
- استخدم `clamp()` دائماً للعناوين — لا أحجام ثابتة.
- `tracking-tight` لكل عنوان كبير، و`tracking-[0.18em–0.24em]` لكل eyebrow/badge.
- كل نص وصفي ≥ `line-height: 1.6` للقراءة العربية.
- الأرقام في الأيقونات (01, 02…) استخدم `tabular-nums`.
- 🆕 **انضباط الأوزان — سلّم صارم:**
  - `font-bold` → **فقط** للعناوين الرئيسية (`h1`, `h2`) وعنوان الهوك في العرض الكامل.
  - `font-semibold` → هوك المقال في القائمة، عناوين فرعية ثانوية.
  - `font-medium` → الأزرار، التسميات، الاقتباسات، روابط "اقرأ".
  - `font-normal` → كل نص وصفي.
- 🆕 **وزن ثقيل واحد لكل مستوى** — لا تجعل العنصر الأب والابن كلاهما `font-bold`.
- 🆕 **Eyebrow اختياري** — لا تضفه إن لم يخدم سياقاً وظيفياً. العنوان وحده يكفي في كثير من الأقسام.

❌ **لا تفعل**
- لا تستخدم أكثر من **3 أحجام** في نفس القسم.
- لا تكتب فقرة كاملة بـ `font-bold`.
- لا تستخدم خطاً غير الموجود في نظام التصميم (لا fonts عشوائية).
- 🆕 **لا تستخدم `font-bold` في كل مكان** — إذا كان كل شيء عريضاً، لا شيء بارز. الوزن أداة تمييز، لا افتراضي.
- 🆕 **لا تخلط أكثر من وزن ثقيل في نفس السطر** (مثل `font-bold` + `font-semibold` على كلمتين متجاورتين).

---

## 4) الشبكة والمسافات

### 4.1 الحاوية

```
max-w-7xl  ·  px-5 (mobile)  ·  sm:px-8  ·  lg:px-12
```

### 4.2 إيقاع الأقسام

| العنصر | القيمة |
|---|---|
| Padding عمودي للقسم | `py-20 sm:py-28` |
| فجوة بين الرأس والمحتوى | `mb-12 sm:mb-16` |
| فجوة بين البطاقات/الخطوات | `gap-10` (عمودي) · `gap-4` (أفقي) |
| Navbar height | `h-16 sm:h-20` |
| Hero minimum height | `min-h-[100svh]` (وليس `100vh`) |

### 4.3 نصف القطر (Border Radius)

| الحجم | القيمة | الاستخدام |
|---|---|---|
| Pill | `rounded-full` | أزرار، chips، badges |
| Card | `rounded-2xl` | أيقونات، بطاقات، صفوف الهوك |
| Menu | `rounded-2xl` / `rounded-xl` | قوائم منسدلة، خيارات داخلية |
| Small | `rounded-lg` | عناصر صغيرة |

> **قاعدة:** لا `rounded` بدون قيمة صريحة. إمّا `full` أو `2xl` أو `xl` أو `lg`.

### 4.4 🆕 عمق الأسطح — لا بطاقات متداخلة

> **قاعدة صارمة:** سطح واحد لكل مستوى. **لا** بطاقة داخل بطاقة، **لا** بطاقة بحدود وظل ثم داخلها سطح آخر بحدود وظل.

- ✅ **صحيح:** صف هوك = `<button>` بسطح واحد (`rounded-2xl` + `border` + `bg-white/70`). لا عناصر داخلية بسطح خاص بها.
- ❌ **خطأ:** `<article>` بحدود وظل → داخلها `<div>` بحدود وظل → داخلها `<div>` بحدود وظل.
- **الحد الأقصى:** 2 مستويات بصرية (سطح + عنصر داخلي بلا حدود/ظل). الثالث ممنوع.
- **البديل:** إن احتجت فصل عناصر داخلية، استخدم **مسافات** (`gap`, `space-y`) أو **خطاً فاصلاً** (`border-t`)، لا بطاقة جديدة.

---

## 5) لغة الحركة (Motion Language)

### 5.1 المنحنى الرسمي

```ts
const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
```
> كل انتقالات الدخول/الخروج تستخدم هذا المنحنى. هو منحنى "تسارع ثم استقرار" يوحي بالثقة.

### 5.2 مدد الحركة

| النوع | المدة | الاستخدام |
|---|---|---|
| Micro | `0.18–0.2s` | hover، تغيير لون |
| Standard | `0.4–0.6s` | fade-in، slide-in |
| Entrance | `0.7–1.0s` | ظهور الأقسام |
| Ambient | `2.4–60s` | دوران الهالات، النبضات (repeat: Infinity) |

### 5.3 الـ Stagger

```
staggerChildren: 0.08–0.15
delayChildren: 0.12–0.2
```
> أي قائمة عناصر تظهر متتابعة، **لا** تظهر كلها معاً إلا إذا كانت بطاقة واحدة.

### 5.4 أنماط الحركة الرسمية

| النمط | الوصف |
|---|---|
| **Fade-up** | `opacity: 0→1, y: 20→0` — للظهور الأول للأقسام |
| **Lift** | `y: -2/-3` على hover — للأزرار والبطاقات |
| **Press** | `scale: 0.97` على tap — لكل عنصر تفاعلي |
| **Pulse** | `scale: [1,1.5,1], opacity: [0.7,0,0.7]` — للتوهجات والنقاط الحية |
| **Float** | `y: [0,-12,0]` — للروبوت والأيقونات الكبيرة |
| **Orbit** | `rotate: 360` بـ `ease: linear` — للهالات المدارية |

### 5.5 قواعد الحركة

✅ **افعل**
- كل `whileInView` معه `viewport={{ once: true }}` — لا تُعِد الحركة كل تمرير.
- استخدم `whileHover` و`whileTap` معاً على كل زر.
- `transition={{ duration: 0.2, ease: "easeOut" }}` للـ hover السريع.
- الـ haptic (`navigator.vibrate`) للتفاعلات على الجوال فقط.
- 🆕 **عند فتح Overlay/Modal:** `pushState` + قفل تمرير الخلفية (`overflow: hidden`) + إغلاق بـ `Escape` + إعادة التركيز للعنصر الذي فتحه.
- 🆕 **الخروج بأنيميشن معاكس:** `exit={{ opacity: 0, y: 24 }}` — لا اختفاء مفاجئ.
- 🆕 **الـ `AnimatePresence`** يغلّف أي عنصر يظهر/يختار بحركة.

❌ **لا تفعل**
- لا تُحرّك أكثر من خاصية واحدة "ثقيلة" (مثل `filter` + `layout`) في نفس الوقت.
- لا تستخدم `duration > 1s` لحركة ينتظرها المستخدم (زر، قائمة).
- لا `bounce` أو `spring` مفرط — البراند جادّ.
- لا تُحرّك النص نفسه (text-shake, text-rotate) — حرّك الحاوية.
- 🆕 **لا تفتح Overlay بدون مسار رجوع** — زر رجوع المتصفح يجب أن يغلقه.

---

## 6) الأسطح والتأثيرات (Surfaces & Effects)

### 6.1 الزجاجية (Glassmorphism)

```
bg-white/70  ·  backdrop-blur(28px) saturate(1.5)
border-b border-white/40
shadow-[0_8px_32px_-12px_rgba(15,27,45,0.12)]
```

**متى تستخدم:** Navbar، القوائم المنسدلة، الأزرار الثانوية، الشرائح (chips)، صفوف الهوك.
**متى لا:** البطاقات المحتوى الثقيل — استخدم سطحاً صلباً.

### 6.2 التوهجات (Glows)

- **Radial glow** للخلفية: `radial-gradient(ellipse at center, rgba(255,107,26,0.10) 0%, transparent 70%)` + `filter: blur(80px)`.
- **Spotlight** يتبع المؤشر: دائرة 220px + هالة 480px، `mix-blend-mode: screen`.
- **Particle glow**: `radial-gradient(circle, #FF6B1A 0%, rgba(255,107,26,0.4) 70%, transparent 100%)` + `box-shadow: 0 0 10px #FF6B1A`.

### 6.3 الشبكة التقنية (Energy Grid)

تظهر كخلفية في الأقسام "المؤسسية". تُنفّذ بـ SVG `<pattern>` بخطوط `rgba(15,27,45,0.05)`، مع `mask` radial يذوّب الحواف.

### 6.4 الظلال (Shadows)

| النوع | القيمة |
|---|---|
| Button Primary | `0_10px_25px_-5px_rgba(255,107,26,0.35)` |
| Button Hover | `0_18px_34px_-6px_rgba(255,107,26,0.50)` |
| Navbar | `0_8px_32px_-12px_rgba(15,27,45,0.12)` |
| Icon Badge | `0_4px_12px_rgba(15,27,45,0.35)` |
| Card (hover) | `0_15px_40px_-10px_rgba(255,107,26,0.45)` |
| Card (idle) | `0_2px_12px_-4px_rgba(15,27,45,0.06)` — خفيف جداً |

> **قاعدة:** الظل البرتقالي = تفاعل (hover). الظل الكحلي = هيكل (idle). لا تخلط.

### 6.5 🆕 عمق الأسطح

> **راجع §4.4** — لا بطاقات متداخلة. سطح واحد لكل مستوى.

---

## 7) المكوّنات (Component Rules)

### 7.1 الأزرار

| النوع | الخلفية | النص | الحد | الاستخدام |
|---|---|---|---|---|
| **Primary** | `#FF6B1A` | أبيض | — | الإجراء الرئيسي الوحيد في الشاشة |
| **Secondary** | `rgba(255,255,255,0.6)` + blur | `#0F1B2D` | `#0F1B2D/20` | إجراء بديل |
| **Ghost** | شفاف | `#0F1B2D/75` | — | روابط navbar |

**الشكل:** `rounded-full` دائماً · `px-6 sm:px-7 py-3.5 sm:py-4` · `font-semibold`.

### 7.2 الأيقونات

- الحاوية: `rounded-2xl` · `w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20`.
- الخلفية: `linear-gradient(135deg, #FF6B1A 0%, #E5570A 100%)`.
- الأيقونة: `text-white` · `strokeWidth={1.9}` · تدور `rotate-6` على hover.
- **رقم الزاوية**: دائرة كحلية `#0F1B2D` بحجم `w-7 h-7`، نص أبيض `tabular-nums`.

### 7.3 الـ Chips / Badges

- الحية (live): نقطة برتقالية + `animate-ping`.
- الثابتة: `bg-white/80 backdrop-blur` + حد `#0F1B2D/10`.
- النص: `uppercase tracking-[0.18em]`.

### 7.4 الـ Typewriter (العنوان الديناميكي)

- **أول كلمتين** دائماً بخلفية `#3566CF` ونص أبيض — كأنها "محددة".
- الباقي بلون `#0F1B2D`.
- المؤشر: `tw-cursor` عمودي وامض.
- السرعة: `70ms` للكتابة · `30ms` للحذف · `1800ms` للوقفة.

### 7.5 قائمة اللغة

- زر دائري/زجاجي مع أيقونة `Globe`.
- القائمة المنسدلة: `rounded-2xl` · `bg-white/95 backdrop-blur-xl` · `min-w-[170px]`.
- العنصر النشط: `bg-[#FF6B1A]/10 text-[#C2410C]` + `Check` برتقالي.
- إغلاق بـ `Escape` + النقر خارجاً.

### 7.6 🆕 نمط الـ Overlay (فتح مقال/تفاصيل كاملة)

**الفكرة:** الضغط على عنصر يفتح تجربة كاملة تملأ الشاشة، بدون تغيير الرابط.

**البنية الإلزامية:**

```
<motion.div
  className="fixed inset-0 z-50 bg-[#FAFAF7] overflow-y-auto overscroll-contain"
  initial={{ opacity: 0, y: 24 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: 24 }}
  transition={{ duration: 0.5, ease: EASE_EXPO }}
  role="dialog"
  aria-modal="true"
  aria-labelledby="overlay-title-id"
  dir={lang === "ar" ? "rtl" : "ltr"}
>
```

**السلوك الإلزامي:**

| الحالة | الآلية |
|---|---|
| الفتح | `setOpenId(id)` + `history.pushState({ open: id }, "")` |
| زر رجوع المتصفح | `popstate` → `setOpenId(null)` |
| زر "رجوع" الداخلي | `history.back()` → `popstate` → إغلاق |
| زر `X` | `onClose()` → `history.back()` |
| `Escape` | `window.addEventListener("keydown")` → `onClose()` |
| قفل التمرير | `useEffect` → `document.body.style.overflow = "hidden"` |
| إعادة التركيز | بعد الإغلاق: `requestAnimationFrame(() => trigger?.focus())` |
| التركيز الأولي | `closeRef.current?.focus()` عند الفتح |

**قواعد صارمة:**
- ❌ لا `#hash` links (`href="#article-id"`) — استخدم state + `pushState`.
- ❌ لا رابط خارجي لصفحة أخرى — الـ Overlay يكفي.
- ✅ `AnimatePresence` يغلّف الـ Overlay.
- ✅ `key={overlay.id}` لإعادة التركيب عند تغيير المحتوى.

**المحتوى (نمط مقترح):**
- شريط علوي: زر "رجوع" (start) + زر `X` (end).
- عنوان كبير `h1` بـ `clamp(1.75rem, 4.5vw, 3.25rem)` + `font-bold`.
- فاصل برتقالي رقيق `w-16 h-[2px]` + `origin-start`.
- جسم `max-w-3xl mx-auto` + `staggerChildren: 0.08`.

---

## 8) ✅ افعل / ❌ لا تفعل — قائمة سريعة

| ✅ افعل | ❌ لا تفعل |
|---|---|
| CTA برتقالي **واحد** لكل شاشة | أكثر من زر برتقالي في نفس العرض |
| `rounded-full` للأزرار | أزرار بزوايا حادة |
| `EASE_EXPO` لكل دخول | `ease-in-out` عشوائي |
| `once: true` على `whileInView` | إعادة الحركة كل تمرير |
| `min-h-[100svh]` للهيرو | `100vh` (مشكلة الجوال) |
| RTL أصلي (`dir="rtl"` + `start/end`) | `left/right` ثابتة |
| أيقونة + رقم + لون واحد | أيقونات متعددة الألوان |
| مساحة بيضاء واسعة (`py-20+`) | ضغط الأقسام |
| `tabular-nums` للأرقام | أرقام عشوائية العرض |
| ظل برتقالي للتفاعل، كحلي للهيكل | ظل رمادي عام |
| 3 لغات في `COPY` واحد | نصوص مبعثرة في المكوّن |
| `localStorage` + event bus للغة | state محلي معزول |
| اختبار على `pointer: coarse` | افتراض الماوس فقط |
| `prefers-reduced-motion` | تجاهل إعدادات النظام |
| 🆕 سطح واحد لكل مستوى | بطاقات داخل بطاقات |
| 🆕 `font-bold` للعناوين فقط | `font-bold` في كل مكان |
| 🆕 `font-semibold` للهوك في القائمة | هوك القائمة `font-bold` (ينافس العنوان) |
| 🆕 `font-medium` للأزرار والاقتباسات | أزرار `font-bold` |
| 🆕 البرتقالي للعبارة المفتاحية في العنوان | العنوان كله برتقالي |
| 🆕 `Selection Blue` في Typewriter فقط | `Selection Blue` كخلفية لنص مفتاحي في بطاقة/مقال |
| 🆕 `pushState` للـ Overlay | `#hash` links |
| 🆕 تركيز يعود للمصدر بعد الإغلاق | نسيان `focus()` |
| 🆕 `Escape` يغلق الـ Overlay | لا مخرج بالكيبورد |
| 🆕 لا أرقام على المقالات إلا بوظيفة | `01, 02` على بطاقات لا تمثل تسلسلاً |
| 🆕 لا وقت قراءة/meta إلا بوظيفة | "3 دقائق قراءة" على كل بطاقة |
| 🆕 `useState(DEFAULT_LANG)` في `useLang` | `useState(() => localStorage...)` |
| 🆕 `useEffect` لقراءة `localStorage` | قراءة `localStorage` أثناء render |
| 🆕 حدث بصيغة موحّدة (`detail: string`) | صيغ مختلطة (`string` و`{ lang }`) |
| 🆕 Hook مشترك واحد للغة | Hooks محلية متعددة |

---

## 9) إطار الابتكار — كيف نستلهم ونصمم جديداً

### 9.1 القاعدة الذهبية: "الابتكار داخل القيود"

> **80% من التصميم ثابت (Tokens + Layout + Motion)، و20% فقط مساحة إبداع.**

أي شاشة جديدة = **نفس** الألوان، **نفس** المنحنى، **نفس** الـ radius، **نفس** الظلال.
الاختلاف يكون في:
1. **تركيب العناصر** (Layout composition).
2. **تسلسل الحركة** (Choreography).
3. **فكرة تفاعلية واحدة** (One interaction idea).

### 9.2 مصفوفة الاستلهام (Inspiration Matrix)

| المصدر | ما نأخذه | ما لا نأخذه |
|---|---|---|
| **الطاقة الشمسية** | التوهج، الدفء، التدرج من الفاتح للغامق | الأصفر الصريح، الأخضر الزائد |
| **المؤسسات المالية** | الكحلي، الصرامة، الشبكة | الجمود، غياب الحركة |
| **واجهات SaaS الحديثة** | الزجاجية، الـ chips، الـ micro-interactions | كثرة الـ toggles، الـ dark mode |
| **العلامات السورية** | RTL أصلي، كرم المساحات، العربية أولاً | الزخرفة الزائدة، الخطوط الكلاسيكية الثقيلة |
| **الأجهزة التقنية** | الأيقونات الهندسية، الأرقام الدقيقة | الـ neon الكامل، الـ cyberpunk |

### 9.3 بروتوكول تصميم شاشة جديدة (5 خطوات)

1. **حدّد الهدف الوحيد** للشاشة. اكتبه في سطر. (مثال: "إقناع الزائر بطلب عرض سعر").
2. **اختر نمطاً واحداً من أنماط الحركة الرسمية** (Fade-up / Lift / Pulse / Float / Orbit) — لا تخلط أكثر من اثنين.
3. **ابنِ بـ Tokens فقط** — لا `#hex` يدوي، لا `px` يدوي، لا `duration` يدوي.
4. **اختبر RTL + EN + ZH** — قبل أن ترى الشاشة "جميلة".
5. **اختبر على `pointer: coarse`** — وإلا فأنت لم تصمّم للجوال.

### 9.4 كيف نولّد فكرة تفاعلية جديدة؟

استخدم **معادلة البراند**:

```
تفاعل جديد = (لون برتقالي) + (حركة من 5 أنماطنا) + (سبب وظيفي)
```

**أمثلة مطبّقة:**
- **Spotlight يتبع المؤشر** → برتقالي + Orbit/Dot + "إظهار الطاقة تحت المؤشر".
- **Burst على اللمس** → برتقالي + Fade-out + "مكافأة لمسية".
- **Typewriter بخلفية زرقاء** → Selection Blue + Fade-up + "إبراز الكلمة المفتاحية".
- **هالات مدارية حول الروبوت** → برتقالي + Orbit + "الطاقة تدور حول المنتج".
- **نبضة الأيقونة** → برتقالي + Pulse + "النظام يعمل الآن".
- **هوك يفتح مقالاً كاملاً** → Fade-up + Overlay + "قراءة معمّقة بلا مغادرة الصفحة".

> إذا لم يكن للتفاعل **سبب وظيفي**، فهو زخرفة — احذفه.

### 9.5 قائمة مراجعة قبل الدمج (Definition of Done)

- [ ] الألوان كلها من جدول الـ Tokens (لا hex حر).
- [ ] الحركة بمنحنى `EASE_EXPO` ومدد من الجدول.
- [ ] `whileInView` معه `once: true`.
- [ ] كل زر فيه `whileHover` + `whileTap` + `haptic`.
- [ ] النصوص في `COPY[lang]` وليست مضمّنة.
- [ ] `dir` و`lang` يتحدثان مع تغيير اللغة.
- [ ] لا يوجد أكثر من CTA برتقالي واحد.
- [ ] `100svh` بدل `100vh`.
- [ ] لا `left/right` ثابتة — استخدم `start/end`.
- [ ] `prefers-reduced-motion` محترم.
- [ ] الاختبار على شاشة 360px + 1440px + RTL.
- [ ] 🆕 لا بطاقات متداخلة (سطح واحد لكل مستوى).
- [ ] 🆕 الأوزان: `bold` للعناوين فقط، `semibold` للهوك، `medium` للأزرار، `normal` للنص.
- [ ] 🆕 لا `Selection Blue` خارج الـ Typewriter.
- [ ] 🆕 لا أرقام/وقت قراءة/meta إلا بوظيفة.
- [ ] 🆕 الـ Overlay: `pushState` + `Escape` + قفل تمرير + إعادة تركيز.
- [ ] 🆕 `useLang` مشترك — لا hook محلي.
- [ ] 🆕 `useState(DEFAULT_LANG)` في `useLang` — لا `localStorage` في التهيئة.
- [ ] 🆕 حدث اللغة بصيغة موحّدة (`string`).
- [ ] 🆕 لا Hydration warnings في الـ Console.

---

## 10) التوطين (Localization Rules)

- **العربية أولاً** — كل نص جديد يُكتب بالعربية أولاً ثم يُترجم.
- **`dir` ديناميكي** — `html.dir = lang === "ar" ? "rtl" : "ltr"` (في `useEffect` واحد).
- **`start/end` بدل `left/right`** — في كل Tailwind classes.
- **الأرقام:** غربية في EN/ZH، وغربية مقبولة في AR (لا تحوّلها لأرقام هندية إلا بقرار واعٍ).
- **التخزين:** `localStorage["qaddour-lang"]` + حدث `qaddour-lang-change` — كل المكوّنات تشترك في نفس المصدر.
- **اللغة الافتراضية** `ar` — لا تعتمد على `navigator.language` إلا كتحسين ثانوي.

### 10.1 🆕 Hydration-Safe Language (إلزامي)

**المشكلة:** `localStorage` غير متاح على الخادم. أي قراءة له أثناء `useState` التهيئة تسبب Hydration mismatch.

**الحل الإلزامي — 5 قواعد:**

1. **`useState(DEFAULT_LANG)`** — القيمة الأولية ثابتة = `"ar"` دائماً. لا `localStorage` في الـ initializer.
2. **`useEffect` لقراءة `localStorage`** — بعد التركيب فقط. إن اختلفت عن `"ar"`، حدّث الحالة.
3. **`setLang()` موحّد** — يحدّث `localStorage` + `document.documentElement.dir/lang` + يُطلق الحدث.
4. **صيغة الحدث موحّدة** — `detail` دائماً `string` (`"en"`)، وليس كائناً (`{ lang: "en" }`).
5. **`useLang` متسامح** — يقبل `detail` كنص أو كائن. كل المكوّنات تستخدمه من `@/hooks/useLang` — لا hooks محلية.

**الهيكل المرجعي:**

```ts
// src/hooks/useLang.ts
const DEFAULT_LANG: Lang = "ar";

export function useLang(): Lang {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG); // ⚠️ لا localStorage هنا

  useEffect(() => {
    const stored = readStoredLang(); // localStorage بعد التركيب
    if (stored && stored !== lang) setLangState(stored);
    applyLangToHtml(stored ?? lang);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const next = extractLangFromDetail((e as CustomEvent).detail); // string أو {lang}
      if (next) { setLangState(next); applyLangToHtml(next); }
    };
    window.addEventListener(LANG_EVENT, handler);
    return () => window.removeEventListener(LANG_EVENT, handler);
  }, []);

  return lang;
}

export function setLang(next: Lang) {
  localStorage.setItem(STORAGE_KEY, next);
  applyLangToHtml(next);
  window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: next })); // string
}
```

**قواعد صارمة:**
- ❌ لا `localStorage.getItem` في `useState(() => ...)`.
- ❌ لا `document.documentElement.dir = ...` في مسار الـ render.
- ❌ لا `dispatchEvent` بصيغة كائن (`{ detail: { lang } }`).
- ❌ لا hook محلي (`useQaddourLang`, `useSiteLang`…) — hook واحد مشترك.
- ✅ `try/catch` حول `localStorage` (وضع خاص، حصة ممتلئة).
- ✅ التحقق من القيمة (`isLang`) قبل استخدامها.

---

## 11) إمكانية الوصول (Accessibility)

- تباين النص الأساسي على الأبيض: `#0F1B2D` → **AAA**.
- تباين النص الأبيض على البرتقالي: `#FF6B1A` → **AA** (بحجم ≥ 14px bold فقط).
- كل أيقونة زخرفية: `aria-hidden`.
- كل زر أيقونة: `aria-label` بلغة المستخدم.
- القوائم المنسدلة: `aria-expanded` + إغلاق بـ `Escape`.
- `prefers-reduced-motion` → أوقف `repeat: Infinity` وقلّل المدد.
- `pointer: coarse` → استبدل spotlight بـ tap burst.
- 🆕 **الـ Overlay:** `role="dialog"` + `aria-modal="true"` + `aria-labelledby` + تركيز أولي + إعادة تركيز بعد الإغلاق.
- 🆕 **`focus-visible:ring-2 focus-visible:ring-[#FF6B1A]/50`** على كل عنصر تفاعلي.

---

## 12) الأصول والملفات

| المسار | المحتوى |
|---|---|
| `/imgs/robot.png` | الروبوت (PNG شفاف، بلا خلفية) |
| `/imgs/bg-products-{mobile,desktop}.webp` | خلفيات قسم المنتجات |
| `/imgs/hadienergy_*.webp` | صور البطاريات |
| `/imgs/{aiko,trina,canadian,jinko,seraphim,longi}_*.webp` | صور الألواح |
| `/imgs/solenux_*.webp` · `/imgs/hadi_energy_inverter_*.webp` | صور الإنفرترات |

> **قاعدة التسمية:** `{brand}_{model}.webp` بحروف صغيرة، شرطة سفلية للفصل. لا مسافات، لا أحرف عربية في أسماء الملفات.

---

## 13) الخلاصة — ثلاث جمل تحمل البراند

1. **اللون:** برتقالي واحد يتوهج، وكحلي يحمل الوزن، وأبيض دافئ يتنفس.
2. **الحركة:** منحنى واحد (`EASE_EXPO`)، 5 أنماط فقط، وكل حركة لها سبب.
3. **الابتكار:** 80% Tokens ثابتة + 20% تركيب وتفاعل — والنتيجة براند موحّد لا يشبه أحداً غيره.
