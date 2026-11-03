# HEX Industrial KSA — Laravel 11 & Filament v3 CMS

> **Enterprise Headless CMS & Mechanical Airflow API Engine for HEX Industrial KSA**  
> *(علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات - أنظمة التهوية الميكانيكية وتدفق المياه وفق كود البناء السعودي SBC 501)*

---

## 🏗️ Architecture Overview

This backend is built on **Laravel 11** and **Filament PHP v3** with native Arabic RTL support, serving as a Headless Content Management System and Sizing Engine for the Next.js frontend.

- **Admin Panel URL**: `http://localhost:8000/admin`
- **Default Super Admin**:
  - **Email**: `admin@gmail.com`
  - **Password**: `12345678`
- **Brand Theme Colors**:
  - Signature HEX Red: `#e51924`
  - Warm Gold Accent: `#ffb955`
  - Dark Mode: Enabled by default

---

## ⚡ Quick Start Options

### Option 1: Docker (Zero Local PHP Dependency)

```bash
cd hex-laravel-cms
docker compose up -d
```
The Docker container will automatically:
1. Install composer dependencies
2. Create SQLite database file
3. Run all migrations with foreign key constraints
4. Run all seeders (Pre-filling all 7 HEX products, 21 page sections, reference clients, and articles)
5. Expose the server on `http://localhost:8000`

### Option 2: Native PHP & Composer

```bash
cd hex-laravel-cms

# 1. Install dependencies
composer install

# 2. Setup environment & application key
cp .env.example .env
php artisan key:generate

# 3. Create database & run migrations + seeders
touch database/database.sqlite
php artisan migrate --seed

# 4. Create storage symlink
php artisan storage:link

# 5. Start development server
php artisan serve
```

---

## 🗄️ Database Schema & Models

| Table | Model | Translatable Fields | Description |
|---|---|---|---|
| `categories` | `Category` | `name` | 4 Product divisions (Water Systems, Internal Ventilation, Kitchen Hoods, Roof Fans) |
| `products` | `Product` | `name`, `intro`, `features` | Technical specs, CAD links, SASO/SBC verification, WebP assets |
| `projects` | `Project` | `title`, `description` | Reference projects categorized into 4 sectors (Residential, Commercial, Industrial, Hospitality) |
| `consultation_quotes` | `ConsultationQuote` | - | Customer leads, BOQ requests, CFM sizing results, and Excel export |
| `articles` | `Article` | `title`, `excerpt`, `content`, `read_time` | Engineering bulletin, CFD studies, SBC 501 whitepapers |
| `page_sections` | `PageSection` | `title`, `subtitle`, `content`, `meta` | 21 headless modular sections powering Next.js pages |
| `settings` | `Setting` | - | Dynamic `global_navbar`, `global_footer`, hotline, and working hours |

---

## 📐 CFM Calculation Engine (`CfmCalculationService`)

Implements the official **Saudi Building Code SBC 501 Mechanical** formula:

$$\text{CFM} = \frac{\text{Volume}_{m^3} \times 35.3147 \times \text{ACH}}{60}$$

### Equipment Recommendation Tiers (CMS Managed):
- **0 – 100 CFM**: `AHS90` (Ultra-quiet inline ceiling fan)
- **101 – 140 CFM**: `AHS120` (Best seller for standard/master bathrooms)
- **141 – 200 CFM**: `AHS160` (High volume for large baths & laundry)
- **201 – 300 CFM**: `AHS242` (Dual speed heavy-duty for kitchens & long ducts)
- **301 – 700 CFM**: `AHS360` (Ultra high-airflow ceiling unit)
- **701 – 1500 CFM**: `HEX TORNADO 1300` (Rooftop heavy-duty exhaust fan)

---

## 🔌 RESTful Headless API Endpoints (Next.js Integration)

All endpoints support `?locale=ar` or `?locale=en` query parameters, or return dual localized keys (`_ar` and `_en`).

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/navigation/header` | Dynamic navbar menu, phone pill, quote CTA, logo assets |
| `GET` | `/api/v1/navigation/footer` | Footer bio, accreditation seals, quick links, contact address |
| `GET` | `/api/v1/page-sections/{page}` | All sections for a given page (`home`, `about`, `projects`, `contact`, `cfm_calculator`, `privacy`) |
| `GET` | `/api/v1/page-sections/key/{key}` | Single section by unique `section_key` |
| `GET` | `/api/v1/categories` | Product categories list with verified product counts |
| `GET` | `/api/v1/categories/{slug}` | Single category with child products |
| `GET` | `/api/v1/products` | Paginated product list with search, category filtering & specs |
| `GET` | `/api/v1/products/{slug}` | Product detail with dynamic related products in same category |
| `GET` | `/api/v1/projects` | Sector-grouped projects (Residential, Commercial, Industrial, Hospitality) |
| `GET` | `/api/v1/projects/{slug}` | Single project detail |
| `GET` | `/api/v1/articles` | Paginated engineering bulletin technical articles |
| `GET` | `/api/v1/articles/{slug}` | Single article detail |
| `POST` | `/api/v1/calculator/cfm` | Live CFM calculation & HEX equipment recommendation |
| `POST` | `/api/v1/quotes` | Saves consultation quote / BOQ lead into CMS |
| `GET` | `/api/v1/settings` | Site-wide parameters, working hours, and hotline |

---

## 📊 Filament v3 Admin CRUD Features

1. **Bilingual Translatable Forms**: Easy switching between Arabic and English with standard RTL / LTR field alignment.
2. **Repeater & Key-Value Editors**: Manage technical specifications, features, HUD metrics, and presets without coding.
3. **Leads Management & Excel Export**: Export all inquiries, BOQ requests, and CFM sizing results directly to `.xlsx` using Maatwebsite Excel.
4. **Status Badges & Quick Filters**: Track leads from `new` $\rightarrow$ `contacted` $\rightarrow$ `boq_sent` $\rightarrow$ `closed`.
"# Hexa-CMS" 
