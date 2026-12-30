<div align="center">
  <a href="https://mahdi-portfolio-cyan.vercel.app/" target="_blank" rel="noopener noreferrer">
    <img src="docs/assets/hero-banner.png" alt="Mahdi Mohebi Nia — Principal Software Architect Portfolio" width="100%" />
  </a>
  <br />
  <h2><a href="https://mahdi-portfolio-cyan.vercel.app/" target="_blank" rel="noopener noreferrer">VIEW LIVE ENTERPRISE PORTFOLIO</a></h2>
</div>

<h1 align="center">Mahdi Mohebi Nia | Principal Software Architect Portfolio</h1>

<h3 align="center"><i>Next.js 16.5.3 App Router · React 19 · TypeScript Strict · Tailwind CSS v4 · 5-Locale i18n · Hardened Serwist PWA</i></h3>

<div align="center">
  <a href="https://mahdi-portfolio-cyan.vercel.app/"><img src="https://img.shields.io/badge/Production-Vercel_Live-0f172a?style=for-the-badge&logo=vercel" alt="Vercel Live Deployment" /></a>
  <a href="https://github.com/mahdimohebiiizm-stack/mahdi-portfolio/actions"><img src="https://img.shields.io/badge/CI%2FCD-GitHub_Actions-1d4ed8?style=for-the-badge&logo=github-actions&logoColor=white" alt="GitHub Actions CI" /></a>
  <a href="https://mahdi-portfolio-cyan.vercel.app/en"><img src="https://img.shields.io/badge/i18n-FA%20%C2%B7%20EN%20%C2%B7%20AR%20%C2%B7%20ZH%20%C2%B7%20RU-0f766e?style=for-the-badge" alt="5-Locale i18n" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-b45309?style=for-the-badge" alt="MIT License" /></a>
</div>
<br />

> **Executive Summary:** A production-hardened, server-first engineering portfolio built with **Next.js 16.5.3** (App Router, `proxy.ts`, `cacheComponents`, `globalNotFound`), **React 19.3**, **TypeScript (`strict`)**, **Tailwind CSS v4**, and **Serwist PWA**. It showcases five audited software and hardware-to-cloud architectures across **5 native locales (`fa`, `en`, `ar`, `zh`, `ru`)** with strict HTTP security headers, structured `JSON-LD` (`Person` + `DSEA 2026 ScholarlyArticle`), accessible multi-slide `<dialog>` UI lightboxes, and zero external i18n bloat.

<div align="center">
  <br />
  <a href="#english-version"><strong>English Documentation</strong></a>
  &nbsp; | &nbsp;
  <a href="#persian-version"><strong>مستندات معماری (فارسی)</strong></a>
  <br /><br />
</div>

<a name="english-version"></a>

---

## 1. Showcased Engineering Portfolio (5 Systems)

| Project | Classification | Architecture Highlights | Public Link |
| :--- | :--- | :--- | :--- |
| **Meridian (`v4.1.0`)** | Flagship Enterprise · Proprietary Core | Multi-Tenant Booking OS & Governed AI Copilot (`NestJS 11`, `Fastify 5`, `Next.js 15 / React 19`, `PostgreSQL 16`, `PgBouncer`, `Redis 7`); `61` tables (`55` `FORCE RLS` + `6` control-plane), `23` migrations, `10` immutability triggers (`SQLSTATE 55000`), `2` `btree_gist` constraints, OpenAPI `3.3.0` (`145` public / `157` total paths, `173` ops), Enterprise `OIDC SSO` (`7/7` Red-Team closed) + Partner API Keys, trilingual `fa/en/ar` WCAG 2.2 AA, live `k6` (`6.89ms` read p95, `0` leaks, `337×` write p95 speedup), live DR drill (`18/18` MD5 parity), `v4.1.0` Turnkey Launch Kit (`403` infra checks, dual-channel `tmpfs` Alertmanager, `3-2-1-1-0` `AES-256-GCM` dual-S3 backup), `137` test files / `384` tests with green CI & `CodeQL` SAST. | [Architecture Showcase](https://github.com/mahdimohebiiizm-stack/meridian-architecture) |
| **Elevator Ecosystem (`v1.1.0`)** | Production · Proprietary Core | Polyglot ERP, Omnichannel Commerce & Offline-First Field Ops (`FastAPI`, `Next.js 14`, `Flutter`, `PostgreSQL 16`, `Redis 7`); Dual-DB (`elevator_db` & `shopbot_db`, `0` cross-DB SQL, `17` Alembic migrations), Zero-Trust S2S REST Bridge, Redis 7 Redlock, Transactional Outbox (`SKIP LOCKED`), `83+` REST + `2` gRPC RPCs, `40` test files (`146` tests). | [Architecture Showcase](https://github.com/mahdimohebiiizm-stack/elevator-ecosystem) · [Live Portal](https://web-portal-ivory-nine.vercel.app/) |
| **IoT Elevator Telemetry** | DSEA 2026 Research · Proprietary Core | Peer-reviewed DSEA 2026 hardware-to-cloud telemetry (`ISC: 05260-86330`, `DOR: 20.1001.2.0526086330.1405.3.1.17.7`); 8-channel `PC817` galvanic opto-isolation, `< 2 ms` C++/Arduino bit-masking (`0%` error), `15–45 ms` local WebSocket HIL latency, `38` fault codes, `30 s` Watchdog, `.iotbak` Encrypt-then-MAC (`PBKDF2-100k + AES-256-CBC + HMAC-SHA256`), `Flutter 3` Dark NOC client. | [Architecture Showcase](https://github.com/mahdimohebiiizm-stack/elevator-iot-telemetry) |
| **TaskFlow Workspace (`v1.0.0`)** | Open Source · Offline-First | Reactive Flutter & Dart productivity engine with Clean Architecture, BLoC state management, **SQLCipher AES-256** encrypted persistence, Hardware KeyStore/Keychain, `GetIt` DI, **`33` test files / `119` automated Dart tests**, and `60 FPS` local ACID execution. | [Source Code](https://github.com/mahdimohebiiizm-stack/taskflow-app) · [v1.0.0 APK](https://github.com/mahdimohebiiizm-stack/taskflow-app/releases/tag/v1.0.0) |
| **EdgeNet** | Operational · Proprietary Core | Self-contained edge network access-control and multi-WAN management platform built with `Go`, `React / TypeScript`, `SQLite`, `REST & SSE`, `WireGuard`, `RBAC + 2FA`, and an offline-first `RTL/LTR` PWA. | [Request Technical Walkthrough](https://mahdi-portfolio-cyan.vercel.app/en#contact) |

---

## 2. Technology Stack & Verified Architecture

### Core Runtime & UI
| Layer | Technology | Specification / Role |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.5.3` | App Router, `proxy.ts`, `cacheComponents`, `partialPrefetching`, `globalNotFound` |
| **UI Runtime** | React `19.3.0` | Server Components by default, `useActionState`, isolated client leaves |
| **Styling** | Tailwind CSS `v4` | `@theme` design tokens, logical RTL/LTR properties, dark navy & gold glassmorphism |
| **Typography** | `Vazirmatn` | `next/font/google` (`arabic`, `latin`, `display: "swap"`) |
| **Animations** | Framer Motion `14.x` | Hardware-accelerated staggered entrance and scroll-reveal wrappers |
| **Type Safety** | TypeScript `5.x` | `strict: true`, zero `any`, typed 5-locale dictionary contracts |

### Security, Validation, SEO & PWA
| Layer | Implementation | Enforced Guarantees |
| :--- | :--- | :--- |
| **HTTP Security Headers** | `next.config.ts` (`headers()`) | `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security` (`preload`), `Permissions-Policy` |
| **Strict Locale Validation** | `proxy.ts` + `app/[lang]/layout.tsx` & `page.tsx` | Cookie + `Accept-Language` negotiation for `fa/en/ar/zh/ru`; strict `notFound()` guard preventing Soft-404s on invalid single-segment paths |
| **Hardened Contact Action** | `app/actions/contact.ts` + `Zod 4.x` + `Resend` | Dual client/server Zod validation, strict HTML escaping (`escapeHtml`), hidden Honeypot anti-spam trap, rate-limiting, localized error codes |
| **Accessible UI Gallery** | `ProjectGalleryLightbox.tsx` + `ProjectGalleryTrigger.tsx` | Native `<dialog>` (`showModal()`, `closedby="any"` + pointer fallback), RTL-aware arrow keys, conditional image mounting (`0` hidden closed-modal `<img>` nodes), direct slide jump triggers |
| **Structured Data & SEO** | `app/[lang]/layout.tsx` + `app/sitemap.ts` + `app/robots.ts` | Valid `JSON-LD` (`Person` + `DSEA 2026 ScholarlyArticle`), localized OpenGraph/Twitter metadata, `hreflang` alternates in HTML `<head>` and `sitemap.xml` |
| **Offline PWA** | `Serwist 9.5.x` + `manifest.json` | Compiled `/sw.js`, standalone manifest, verified `192×192` and `512×512` metadata-free PNG icons |

---

## 3. Repository Structure

```text
mahdi-portfolio/
├── .github/workflows/ci.yml              # ESLint, tsc --noEmit & Docker build CI pipeline
├── app/
│   ├── [lang]/
│   │   ├── layout.tsx                    # Localized root layout, JSON-LD, SEO & strict locale guard
│   │   └── page.tsx                      # Server-first composition with strict notFound() guard
│   ├── actions/contact.ts                # Hardened Server Action (Zod, escapeHtml, honeypot, Resend)
│   ├── global-not-found.tsx              # Branded 404 page (experimental.globalNotFound)
│   ├── globals.css                       # Tailwind v4 tokens & native modal scroll containment
│   ├── robots.ts                         # Dynamic crawler directives
│   ├── sitemap.ts                        # Multilingual XML sitemap with xhtml:link alternates
│   └── sw.ts                             # Serwist Service Worker source
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                    # High-opacity projects dropdown & 5-locale switcher
│   │   └── Footer.tsx                    # Enterprise CTA & attribution footer
│   ├── sections/
│   │   ├── Hero.tsx                      # Availability badge, terminal profile & verified ATS PDF CTA
│   │   ├── Mindset.tsx                   # 3-pillar engineering philosophy
│   │   ├── Skills.tsx                    # 4-domain skill matrix (Frontend, Mobile, Backend, Hardware/IoT)
│   │   ├── Projects.tsx                  # Full-width Meridian flagship + symmetric 2x2 showcase grid
│   │   └── Contact.tsx                   # Dual-validated contact form (RHF + Zod + Honeypot)
│   └── ui/
│       ├── ProjectGalleryLightbox.tsx    # Native <dialog> multi-slide lightbox (conditional media)
│       ├── ProjectGalleryTrigger.tsx     # Event-driven lightbox & slide-index launcher
│       ├── ProjectArchitectureBlueprint.tsx # Visual blueprint card header for code-first projects
│       ├── HighlightedText.tsx           # RTL/BiDi-safe technical token isolation
│       └── LanguageSwitcher.tsx          # 5-locale cookie-backed switcher
├── dictionaries/                         # 100% key-parity dictionaries (fa, en, ar, zh, ru)
├── lib/
│   ├── dictionary.ts                     # Strict TypeScript dictionary loader & interfaces
│   ├── i18n.ts                           # Supported locales & RTL metadata
│   └── validations/contact.ts            # Shared Zod schema
├── public/
│   ├── images/projects/                  # Metadata-stripped screenshots (meridian, elevator, iot, edgenet)
│   ├── icon-192x192.png                  # Branded PWA icon (192x192, zero metadata chunks)
│   ├── icon-512x512.png                  # Branded PWA icon (512x512, zero metadata chunks)
│   ├── manifest.json                     # Standalone Web App Manifest
│   ├── opengraph-image.png               # Social preview card (1200x630)
│   ├── Mahdi_Mohebi_Nia_Resume_ATS.pdf   # Zero-PII ATS Resume PDF with clickable URI links
│   └── sw.js                             # Compiled production Service Worker
├── Dockerfile                            # 3-stage non-root (UID 1001) standalone container
├── LICENSE                               # MIT License
├── next.config.ts                        # Next.js 16.5.3 config, Serwist & 6 security headers
└── proxy.ts                              # Next.js 16 locale negotiation proxy
```

---

## 4. Local Development & Verification

### Prerequisites
- **Node.js:** `^22.0.0`
- **npm:** `v10+`

```bash
# 1. Clone the repository
git clone https://github.com/mahdimohebiiizm-stack/mahdi-portfolio.git
cd mahdi-portfolio

# 2. Install dependencies deterministically
npm ci

# 3. Configure environment variables (.env.local)
# RESEND_API_KEY=re_...
# CONTACT_EMAIL=your-destination-inbox

# 4. Run development server
npm run dev
```

### Quality Gates

```bash
npm run lint
npx tsc --noEmit
npm run build
```

### Container Build (Non-Root Standalone)

```bash
docker build -t mahdi-portfolio .
docker run -d --name portfolio-app -p 3000:3000 --restart unless-stopped mahdi-portfolio
```

---

## 5. License

Licensed under the [MIT License](./LICENSE). Copyright (c) 2026 **Mahdi Mohebi Nia**.

---

<a name="persian-version"></a>

<div dir="rtl">

## راهنمای فارسی (مستندات معماری پورتفولیو)

پلتفرم شخصی و ویترین مهندسی **مهدی محبی نیا**؛ پیاده‌سازی‌شده با **Next.js 16.5.3** (معماری App Router، `proxy.ts`، `cacheComponents` و `globalNotFound`)، **React 19.3**، **TypeScript سخت‌گیرانه**، **Tailwind CSS v4**، پشتیبانی بومی **۵ زبانه (`fa`, `en`, `ar`, `zh`, `ru`)** و **Serwist PWA**. این مخزن پنج سامانه نرم‌افزاری و سخت‌افزار-به-ابر ممیزی‌شده را با هدرهای امنیتی کامل HTTP، داده‌های ساختاریافته `JSON-LD` و لایت‌باکس بومی `<dialog>` ارائه می‌کند.

---

### ۱. سامانه‌های معرفی‌شده در ویترین (۵ پروژه)

| پروژه | رده‌بندی مالکیت | خلاصه معماری و شاخص‌های تاییدشده | پیوند عمومی |
| :--- | :--- | :--- | :--- |
| **Meridian (`v4.1.0`)** | پرچم‌دار سازمانی · هسته تجاری خصوصی | سیستم‌عامل رزرواسیون چندمستأجری و دستیار هوشمند حاکمیتی (`NestJS 11`، `Fastify 5`، `Next.js 15 / React 19`، `PostgreSQL 16`، `PgBouncer`، `Redis 7`)؛ `61` جدول (`55` `FORCE RLS` + `6` کنترل‌پلین)، `23` مایگریشن، `10` تریگر تغییرناپذیری (`SQLSTATE 55000`)، `2` قید `btree_gist`، OpenAPI `3.3.0` (`145` عمومی / `157` کل، `173` عملیات)، `Enterprise OIDC SSO` (`7/7` Red-Team بسته) + Partner API Keys، رابط سه‌زبانه `fa/en/ar` WCAG 2.2 AA، اثبات زنده `k6` (`6.89ms` خواندن، `0` نشت، بهبود `337×` در `p95` نوشتن)، تمرین زنده DR (`18/18` برابری MD5)، کیت لانچ `v4.1.0` (`403` چک زیرساخت، Alertmanager دوکاناله `tmpfs` و بکاپ `3-2-1-1-0` `AES-256-GCM` دوگانه S3) و `137` فایل / `384` تست با CI و `CodeQL` سبز. | [ویترین معماری](https://github.com/mahdimohebiiizm-stack/meridian-architecture) |
| **Elevator Ecosystem (`v1.1.0`)** | پروداکشن · هسته تجاری خصوصی | مونوریپوی تجاری ERP، فروشگاه چندکاناله و عملیات میدانی Offline-First (`FastAPI`، `Next.js 14`، `Flutter`، `PostgreSQL 16`، `Redis 7`)؛ معماری Dual-DB (`elevator_db` و `shopbot_db`، صفر کوئری بین‌دیتابیسی، `17` مایگریشن Alembic)، پل Zero-Trust S2S REST، قفل Redis 7 Redlock، الگوی Transactional Outbox (`SKIP LOCKED`)، `83+` اندپوینت REST + `2` متد gRPC و `40` فایل تست (`146` کیس). | [ویترین معماری](https://github.com/mahdimohebiiizm-stack/elevator-ecosystem) · [پورتال زنده](https://web-portal-ivory-nine.vercel.app/) |
| **IoT Elevator Telemetry** | پژوهش DSEA 2026 · هسته تجاری خصوصی | معماری پژوهشی منتشرشده در کنفرانس `DSEA 2026` (`ISC: 05260-86330`، `DOR: 20.1001.2.0526086330.1405.3.1.17.7`)؛ ایزولاسیون گالوانیک ۸کاناله `PC817`، رمزگشایی C++/Arduino زیر `2 ms` (خطای `0%`)، تله‌متری WebSocket محلی `15–45 ms` در HIL، فرهنگ `38` کد خطا، Watchdog تولیدی `30 s`، گاوصندوق Encrypt-then-MAC فایل `.iotbak` و کلاینت `Flutter 3` Dark NOC. | [ویترین معماری](https://github.com/mahdimohebiiizm-stack/elevator-iot-telemetry) |
| **TaskFlow Workspace (`v1.0.0`)** | متن‌باز · آفلاین‌فرست | اپلیکیشن مدیریت وظایف با `Flutter` و `Dart` مبتنی بر `Clean Architecture`، `BLoC`، رمزنگاری **SQLCipher AES-256**، ذخیره‌ساز امن سخت‌افزاری (`KeyStore/Keychain`)، تزریق وابستگی `GetIt`، **`33` فایل / `119` تست خودکار Dart** و اجرای محلی `60 FPS`. | [کد منبع](https://github.com/mahdimohebiiizm-stack/taskflow-app) · [نسخه v1.0.0](https://github.com/mahdimohebiiizm-stack/taskflow-app/releases/tag/v1.0.0) |
| **EdgeNet** | عملیاتی · هسته تجاری خصوصی | سامانه یکپارچه کنترل دسترسی و ارکستراسیون چند-WAN برای تجهیزات لبه شبکه با `Go`، `React / TypeScript`، `SQLite`، `REST & SSE`، `WireGuard`، `RBAC + 2FA` و رابط PWA آفلاین `RTL/LTR`. | [درخواست جلسه فنی](https://mahdi-portfolio-cyan.vercel.app/fa#contact) |

---

### ۲. ویژگی‌های کلیدی معماری و امنیت
- **پروکسی زبان و حذف Soft-404:** فایل `proxy.ts` مذاکره خودکار زبان (`NEXT_LOCALE` و `Accept-Language`) را مدیریت کرده و گارد صریح `notFound()` در `app/[lang]/layout.tsx` و `app/[lang]/page.tsx` مانع بازگرداندن کد `200` برای مسیرهای نامعتبر می‌شود.
- **۶ هدر امنیتی پروداکشن:** تنظیم `CSP`، `X-Frame-Options: DENY`، `X-Content-Type-Options: nosniff`، `Referrer-Policy`، `HSTS (preload)` و `Permissions-Policy` در `next.config.ts`.
- **فرم تماس سخت‌سازی‌شده:** اعتبارسنجی دوگانه کلاینت/سرور با `Zod 4`، پاک‌سازی HTML (`escapeHtml`)، فیلد تله ضداسپم (`Honeypot`)، محدودیت نرخ و پیام‌های خطای بومی‌شده ۵‌زبانه.
- **لایت‌باکس بومی `<dialog>` و بهینه‌سازی DOM:** پیاده‌سازی `ProjectGalleryLightbox` بر پایه `showModal()` و `closedby="any"` با رندر شرطی تصاویر داخلی صرفاً هنگام باز بودن دیالوگ (`0` تگ `<img>` مخفی در حالت بسته).
- **سئو چندزبانه و داده‌های ساختاریافته:** بلوک معتبر `JSON-LD` (`Person` + `ScholarlyArticle` مقاله `DSEA 2026`)، تگ‌های `hreflang` در `<head>` و `sitemap.xml`، و آیکون‌های واقعی پاک‌سازی‌شده PWA (`192×192` و `512×512`).

---

### ۳. اجرای محلی و گیت‌های کنترل کیفیت

</div>

```bash
git clone https://github.com/mahdimohebiiizm-stack/mahdi-portfolio.git
cd mahdi-portfolio
npm ci
npm run dev
```

```bash
npm run lint
npx tsc --noEmit
npm run build
```

<div dir="rtl">

---

### ۴. مجوز

این پروژه تحت مجوز **[MIT License](./LICENSE)** منتشر شده است. طراحی و توسعه توسط **مهدی محبی نیا**.

</div>
