# 👑 استقرار LEONORBET (لئونوربت) روی Railway

راهنمای گام‌به‌گام آپلود و اجرای پلتفرم روی **Railway**.
همه فایل‌های لازم از قبل در پروژه ساخته شده‌اند: `Dockerfile`، `docker-entrypoint.sh`، `railway.toml`، `.dockerignore` و `.env.railway.example`.

---

## ۰) پیش‌نیازها

| مورد | توضیح |
| --- | --- |
| حساب GitHub | پروژه باید روی یک ریپازیتوری (عمومی یا خصوصی) باشد |
| حساب Railway | در <https://railway.com> ثبت‌نام کنید (ورود با GitHub ساده‌تر است) |
| پلن | پلن رایگان Trial یا Hobby کافی است؛ برای مصرف دائمی پلن Hobby توصیه می‌شود |

> ℹ️ **نکته مهم:** پلتفرم در زمان **build** به دیتابیس نیاز ندارد. `next build` کاملاً بدون `DATABASE_URL` تست شده و موفق است. بنابراین لازم نیست دیتابیس را قبل از بیلد آماده کنید.

---

## ۱) آپلود کد روی GitHub

در پوشه پروژه (همان `/home/user`) اجرا کنید:

```bash
cd /home/user

git init
git add .
git commit -m "LEONORBET platform — Railway deploy ready"

# یک ریپازیتوری خالی در GitHub بسازید، سپس:
git branch -M main
git remote add origin https://github.com/USERNAME/leonorbet-platform.git
git push -u origin main
```

✅ فایل `.env` به‌صورت خودکار نادیده گرفته می‌شود (در `.gitignore` قرار دارد) و **هرگز** آپلود نمی‌شود.
✅ `.next` و `node_modules` هم نادیده گرفته می‌شوند؛ Railway خودش آن‌ها را می‌سازد.

---

## ۲) ساخت پروژه در Railway

1. وارد <https://railway.com/dashboard> شوید → **New Project**
2. گزینه **Deploy from GitHub repo** را بزنید
3. اجازه دسترسی به ریپازیتوری را بدهید و ریپازیتوری `leonorbet-platform` را انتخاب کنید
4. Railway به‌صورت خودکار `Dockerfile` را تشخیص می‌دهد (به‌خاطر وجود `railway.toml` با `builder = "DOCKERFILE"`)

> اگر پرسید «Build Command / Start Command چیست؟» — نیازی به وارد کردن چیزی نیست؛ `railway.toml` همه را تعیین کرده است:
> - **Start Command:** `sh ./docker-entrypoint.sh`
> - **Healthcheck Path:** `/api/health`

---

## ۳) افزودن دیتابیس PostgreSQL

1. در همان پروژه، روی **+ New** کلیک کنید → **Database** → **PostgreSQL**
2. صبر کنید تا سرویس Postgres بالا بیاید
3. به سرویس **اپلیکیشن** برگردید → تب **Variables** → **+ New Variable** → **Add Reference**
4. متغیر `DATABASE_URL` را به `Postgres.DATABASE_URL` وصل کنید

اگر ریپازیتوری با فایل `railway.template.json` دیپلوی شود، این متغیر خودکار اضافه می‌شود.

---

## ۴) تنظیم متغیرهای محیطی

در سرویس اپلیکیشن → تب **Variables** این‌ها را اضافه کنید (فایل نمونه: `.env.railway.example`):

| متغیر | مقدار | الزامی |
| --- | --- | --- |
| `DATABASE_URL` | رفرنس به `Postgres.DATABASE_URL` | ✅ بله |
| `APP_SECRET` | یک رشته هگزا ۹۶ کاراکتری تصادفی | ✅ بله |
| `NODE_ENV` | `production` | ✅ بله |
| `HOSTNAME` | `0.0.0.0` | ✅ بله |
| `NEXT_TELEMETRY_DISABLED` | `1` | توصیه می‌شود |
| `SEED_ON_START` | `true` (داده نمونه) یا `false` | اختیاری |
| `REDIS_URL` | رفرنس به `Redis.REDIS_URL` | اختیاری |
| `PORT` | **دست نزنید!** | — |

ساخت مقدار تصادفی برای `APP_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

> ⚠️ **هرگز `PORT` را دستی تنظیم نکنید.** Railway خودش `PORT` را تزریق می‌کند و سرور آن را می‌خواند.

### درباره Redis (اختیاری)
اگر پلاگین Redis را اضافه نکنید، هیچ خطایی رخ نمی‌دهد — کد به‌صورت خودکار به حافظه داخلی (memory store) سوییچ می‌کند. فقط برای مقیاس‌پذیری چند-اینستنسی Redis توصیه می‌شود.

---

## ۵) تنظیم دامنه عمومی

1. سرویس اپلیکیشن → **Settings** → **Networking**
2. روی **Generate Domain** بزنید
3. اگر پورت پرسید، همان مقداری را بدهید که در `PORT` تنظیم شده (پیش‌فرض Railway معمولاً `8080` یا `3000` است؛ چون سرور به `process.env.PORT` گوش می‌دهد، هر مقداری که Railway بدهد کار می‌کند)
4. آدرس نهایی چیزی شبیه این می‌شود:
   `https://leonorbet-platform-production.up.railway.app`

---

## ۶) چه اتفاقی در زمان اجرا می‌افتد؟

فایل `docker-entrypoint.sh` این مراحل را انجام می‌دهد:

```
1. intente اتصال به PostgreSQL → prisma db push  (حداکثر ۱۲ بار، هر ۵ ثانیه)
2. seed داده نمونه (idempotent — اجرای مکرر داده تکراری نمی‌سازد)
3. اجرای سرور Next.js + WebSocket روی $PORT
```

خروجی موفق در تب **Deploy Logs**:

```
👑 LEONORBET (لئونوربت) container boot starting...
✅ Prisma schema is in sync.
🌱 Seeding demo data (idempotent)...
✅ Seeded 109 sports/esports, 32 countries, 28 competitions, 66 teams, 34 events!
🚀 Starting LEONORBET on 0.0.0.0:PORT
👑 LEONORBET (لئونوربت) ready on http://0.0.0.0:PORT [prod] + WS /api/ws
```

---

## ۷) بررسی سلامت پس از استقرار

```bash
# وضعیت کلی سیستم
curl https://YOUR-DOMAIN.up.railway.app/api/health

# باید چیزی شبیه این برگرداند:
# {"status":"ok","database":{"connected":true},"redis":{"connected":true|false},"websocket":{...}}
```

سپس در مرورگر:

| صفحه | آدرس |
| --- | --- |
| خانه | `/` |
| ورود بازیکن | `/login` → `player@leonorbet.com` / `RoyalPlayer!2026` |
| ورود مدیر | `/login` → `admin@leonorbet.com` / `RoyalAdmin!2026` |
| پنل مدیریت | `/admin` |
| بازی‌های مجازی | `/virtual-gaming` |
| فید زنده | `/live` (نشانگر WebSocket در هدر باید سبز باشد) |

---

## ۸) عیب‌یابی خطاهای رایج

| خطا | علت | راه‌حل |
| --- | --- | --- |
| `P1001: Can't reach database server` | `DATABASE_URL` وصل نشده یا Postgres بالا نیامده | در Variables رفرنس `Postgres.DATABASE_URL` را اضافه کنید |
| `❌ Could not reach PostgreSQL ... after 12 attempts` | همان بالا + شبکه خصوصی | مطمئن شوید اپ و دیتابیس در **یک پروژه** Railway هستند |
| `502 / Application failed to respond` | سرور روی `PORT` اشتباه گوش می‌دهد | متغیر `PORT` را که دستی ساخته‌اید حذف کنید |
| بیلد با `JavaScript heap out of memory` قطع می‌شود | RAM بیلد کم است | در `Dockerfile` مقدار `--max-old-space-size=1400` را به `1024` کاهش دهید |
| healthcheck رد می‌شود | هنوز در حال seed کردن است | `healthcheckTimeout` در `railway.toml` روی `300` ثانیه است؛ کافی است. صبر کنید |
| WebSocket وصل نمی‌شود | پروکسی | Railway از WebSocket روی همان دامنه پشتیبانی می‌کند؛ مطمئن شوید `wss://` استفاده می‌شود (کد خودکار انتخاب می‌کند) |
| ورود انجام می‌شود ولی سشن نمی‌ماند | کوکی `Secure` | کد به‌صورت خودکار از `X-Forwarded-Proto` استفاده می‌کند؛ فقط مطمئن شوید دامنه HTTPS است |

---

## ۹) به‌روزرسانی نسخه

```bash
git add .
git commit -m "update"
git push
```

Railway به‌صورت خودکار بیلد و ری‌دیپلوی می‌کند. چون seed **idempotent** است، داده‌های موجود پاک نمی‌شوند.

---

## ۱۰) روش جایگزین: Railway CLI

اگر ترمینال را ترجیح می‌دهید:

```bash
npm i -g @railway/cli

railway login
railway init                       # ساخت پروژه جدید
railway add --database postgres    # افزودن دیتابیس
railway variables --set "APP_SECRET=$(node -e "console.log(require('crypto').randomBytes(48).toString('hex'))")"
railway variables --set "NODE_ENV=production"
railway variables --set "HOSTNAME=0.0.0.0"
railway up                         # آپلود و بیلد از همین پوشه
railway domain                     # ساخت دامنه عمومی
```

---

## ۱۱) نکات امنیتی برای محیط عملیاتی

1. **رمز پیش‌فرض مدیر را عوض کنید.** بعد از اولین دیپلوی، از `/admin` یا API اقدام کنید.
2. بعد از اولین استقرار موفق، `SEED_ON_START` را روی `false` بگذارید تا داده نمونه دوباره ساخته نشود.
3. `APP_SECRET` باید یکتا و محرمانه بماند (امضای کوکی‌ها و توکن‌ها به آن وابسته است).
4. این پلتفرم صرفاً **شبیه‌سازی با اعتبار مجازی (VRC)** است؛ هیچ پول واقعی جابه‌جا نمی‌شود.

---

## ۱۲) خلاصه فایل‌های استقرار

| فایل | کار |
| --- | --- |
| `Dockerfile` | بیلد چندمرحله‌ای؛ بدون نیاز به دیتابیس در زمان بیلد |
| `docker-entrypoint.sh` | انتظار برای DB → `prisma db push` → seed → اجرای سرور |
| `railway.toml` | تنظیمات بیلد/دیپلوی Railway (healthcheck، restart policy) |
| `.dockerignore` | حذف فایل‌های اضافی از ایمیج |
| `.env.railway.example` | نمونه کامل متغیرهای محیطی |
| `package.json` | اسکریپت `postinstall: prisma generate` برای Railway |

**همین حالا آماده آپلود است. فقط سه کار: `git push` → ساخت پروژه در Railway → افزودن PostgreSQL.**

---

# English Quick Reference

**Railway deployment is fully configured.** Three steps:

1. **Push to GitHub** — `git init && git add . && git commit -m "deploy" && git push`
2. **New Project → Deploy from GitHub repo** — Railway auto-detects the `Dockerfile` via `railway.toml`
3. **Add PostgreSQL** (`+ New → Database → PostgreSQL`) then in the app service link `DATABASE_URL = ${{Postgres.DATABASE_URL}}`

**Required variables:** `DATABASE_URL`, `APP_SECRET`, `NODE_ENV=production`, `HOSTNAME=0.0.0.0`.
**Never set `PORT`** — Railway injects it and the server reads `process.env.PORT`.

**Build-time database is NOT required** — `next build` was verified to succeed with an unreachable `DATABASE_URL`.

**Startup sequence:** wait for DB → `prisma db push` (12 retries) → idempotent seed → Next.js + WebSocket server.

**Health check:** `GET /api/health` → `{"status":"ok","database":{"connected":true}}`

**Redis is optional** — the app falls back to an in-process memory store automatically.

**Demo accounts:** `admin@leonorbet.com / RoyalAdmin!2026` and `player@leonorbet.com / RoyalPlayer!2026`. Change the admin password after first deploy and set `SEED_ON_START=false` once seeded.
