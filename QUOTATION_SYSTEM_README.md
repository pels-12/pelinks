# Pelinks Quotation & Invoice System - Setup Guide

## 🎯 Overview
Internal quotation and invoice generation system for Pelinks Synergy Ltd. with staff authentication, auto-incrementing numbers, multi-currency support, and PDF generation.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│   React Frontend (Internal Dashboard)   │
│   - Login/Auth                          │
│   - Quote Forms                         │
│   - Invoice Forms                       │
│   - Client Management                   │
│   - PDF Export                          │
└────────────┬────────────────────────────┘
             │ HTTP/REST
┌────────────▼────────────────────────────┐
│      Supabase / PostgreSQL Backend      │
│   - Auth Management                     │
│   - Database (Users, Clients, Quotes)   │
│   - PDF Generation Service              │
└─────────────────────────────────────────┘
```

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  role VARCHAR(50) DEFAULT 'staff', -- admin, staff
  company_id UUID,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Clients Table
```sql
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100),
  company_id UUID,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Quotes Table
```sql
CREATE TABLE quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_number VARCHAR(50) UNIQUE NOT NULL, -- PSL/QUO/YYYY/XXX
  client_id UUID REFERENCES clients(id),
  date DATE NOT NULL,
  job_order_number VARCHAR(100),
  scope_of_work TEXT, -- nullable
  subtotal DECIMAL(12, 2) DEFAULT 0,
  vat_amount DECIMAL(12, 2) DEFAULT 0,
  total DECIMAL(12, 2) DEFAULT 0,
  currency VARCHAR(3) DEFAULT 'NGN',
  payment_terms TEXT DEFAULT '70% upfront, 30% on completion',
  notes TEXT,
  valid_until DATE,
  status VARCHAR(50) DEFAULT 'draft', -- draft, sent, accepted, invoiced
  created_by UUID REFERENCES users(id),
  company_id UUID,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Line Items Table
```sql
CREATE TABLE quote_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id UUID REFERENCES quotes(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity DECIMAL(10, 2) NOT NULL,
  unit_price DECIMAL(12, 2) NOT NULL,
  total DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  order_index INT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Invoices Table
```sql
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number VARCHAR(50) UNIQUE NOT NULL, -- PSL/INV/YYYY/XXX
  quote_id UUID REFERENCES quotes(id),
  client_id UUID REFERENCES clients(id),
  date DATE NOT NULL,
  due_date DATE,
  subtotal DECIMAL(12, 2) DEFAULT 0,
  vat_amount DECIMAL(12, 2) DEFAULT 0,
  total DECIMAL(12, 2) DEFAULT 0,
  paid_amount DECIMAL(12, 2) DEFAULT 0,
  balance DECIMAL(12, 2) GENERATED ALWAYS AS (total - paid_amount) STORED,
  currency VARCHAR(3) DEFAULT 'NGN',
  status VARCHAR(50) DEFAULT 'pending', -- pending, partially_paid, paid
  payment_terms TEXT,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  company_id UUID,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Invoice Line Items Table
```sql
CREATE TABLE invoice_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity DECIMAL(10, 2) NOT NULL,
  unit_price DECIMAL(12, 2) NOT NULL,
  total DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  order_index INT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Invoice Payments Table (payment history & reconciliation)
```sql
CREATE TABLE invoice_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
  amount DECIMAL(12, 2) NOT NULL,
  method VARCHAR(50), -- bank_transfer, cash, card, cheque, other
  reference VARCHAR(255),
  note TEXT,
  paid_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Quote/Invoice Counter Table (for auto-increment)
```sql
CREATE TABLE document_counters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  year INT NOT NULL,
  quote_counter INT DEFAULT 0,
  invoice_counter INT DEFAULT 0,
  company_id UUID,
  UNIQUE(year, company_id)
);
```

---

## 🔐 Authentication Flow

1. **Staff Login** → Email + Password
2. **Supabase Auth** → JWT Token
3. **Protected Routes** → Verify token in middleware
4. **Role-Based Access** → Admin / Staff permissions

---

## 📋 API Endpoints

### Auth
- `POST /api/auth/login` - Staff login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/register` - Admin create staff (admin only)
- `GET /api/auth/me` - Get current user

### Clients
- `GET /api/clients` - List all clients
- `POST /api/clients` - Create client
- `GET /api/clients/:id` - Get client details
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client

### Quotes
- `GET /api/quotes` - List all quotes
- `POST /api/quotes` - Create quote
- `GET /api/quotes/:id` - Get quote details
- `PUT /api/quotes/:id` - Update quote
- `DELETE /api/quotes/:id` - Delete quote
- `POST /api/quotes/:id/pdf` - Generate PDF
- `POST /api/quotes/:id/convert-to-invoice` - Convert quote to invoice

### Invoices
- `GET /api/invoices` - List all invoices
- `POST /api/invoices` - Create invoice
- `GET /api/invoices/:id` - Get invoice details
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice
- `POST /api/invoices/:id/pdf` - Generate PDF
- `POST /api/invoices/:id/payment` - Record payment

---

## 🎨 Branding Colors
- Primary: `#003459`
- Secondary: `#007EA7`
- Light Text: `#F5F5F5`
- Dark Background: `#001829`
- Accent: `#007EA7`

---

## 📦 Required Packages

```bash
# Install dependencies
npm install @supabase/supabase-js jspdf html2canvas axios date-fns react-hook-form zod
```

---

## ⚙️ Environment Variables

Create `.env.local` in `pelinksweb/`:

```env
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_COMPANY_ID=your_company_id
```

---

## 🚀 Implementation Steps

1. **Set up Supabase** - Create database and tables
2. **Create Auth Context** - Login/logout logic
3. **Build API Routes** - CRUD endpoints
4. **Create Components** - Forms, tables, PDFs
5. **Test & Deploy** - Verify all features work

---

## 📱 Features

✅ Staff login/authentication
✅ Client management
✅ Quotation creation with auto-incrementing numbers
✅ Invoice creation with optional linked quotes
✅ Optional Scope of Work section
✅ Multi-currency support (NGN, USD)
✅ PDF generation & download
✅ Payment tracking
✅ Responsive design
✅ Professional Pelinks branding
✅ Email integration (optional)

---

## 📞 Support
For questions or issues, contact: hello@pelinks.com.ng
