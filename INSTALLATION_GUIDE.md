# Pelinks Quotation & Invoice System - Installation & Setup

## 📦 Installation Steps

### 1. Install Required Dependencies

```bash
cd pelinksweb

npm install @supabase/supabase-js jspdf html2canvas axios date-fns react-hook-form zod
npm install --save-dev @types/jspdf
```

### 2. Set Up Supabase Project

1. **Create Supabase Account**: Go to [https://supabase.com](https://supabase.com) and sign up
2. **Create New Project**: Set up a PostgreSQL database
3. **Get Credentials**: Copy your Project URL and Anon Key from Settings → API

### 3. Create Database Tables

Run the following SQL in Supabase SQL Editor (Query → New Query):

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  role VARCHAR(50) DEFAULT 'staff',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Clients Table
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
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Quotes Table
CREATE TABLE quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_number VARCHAR(50) UNIQUE NOT NULL,
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  date DATE NOT NULL,
  job_order_number VARCHAR(100),
  scope_of_work TEXT,
  subtotal DECIMAL(12, 2) DEFAULT 0,
  vat_amount DECIMAL(12, 2) DEFAULT 0,
  total DECIMAL(12, 2) DEFAULT 0,
  currency VARCHAR(3) DEFAULT 'NGN',
  payment_terms TEXT DEFAULT '70% upfront, 30% on completion',
  notes TEXT,
  valid_until DATE,
  status VARCHAR(50) DEFAULT 'draft',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Quote Line Items Table
CREATE TABLE quote_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id UUID REFERENCES quotes(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity DECIMAL(10, 2) NOT NULL,
  unit_price DECIMAL(12, 2) NOT NULL,
  order_index INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Invoices Table
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number VARCHAR(50) UNIQUE NOT NULL,
  quote_id UUID REFERENCES quotes(id) ON DELETE SET NULL,
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  date DATE NOT NULL,
  due_date DATE,
  subtotal DECIMAL(12, 2) DEFAULT 0,
  vat_amount DECIMAL(12, 2) DEFAULT 0,
  total DECIMAL(12, 2) DEFAULT 0,
  paid_amount DECIMAL(12, 2) DEFAULT 0,
  currency VARCHAR(3) DEFAULT 'NGN',
  status VARCHAR(50) DEFAULT 'pending',
  payment_terms TEXT,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Invoice Line Items Table
CREATE TABLE invoice_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity DECIMAL(10, 2) NOT NULL,
  unit_price DECIMAL(12, 2) NOT NULL,
  order_index INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Document Counters Table
CREATE TABLE document_counters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  year INT NOT NULL,
  quote_counter INT DEFAULT 0,
  invoice_counter INT DEFAULT 0,
  UNIQUE(year)
);

-- Create Indexes
CREATE INDEX idx_quotes_client ON quotes(client_id);
CREATE INDEX idx_quotes_status ON quotes(status);
CREATE INDEX idx_invoices_client ON invoices(client_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_quote_items_quote ON quote_line_items(quote_id);
CREATE INDEX idx_invoice_items_invoice ON invoice_line_items(invoice_id);
```

### 4. Enable Supabase Authentication

1. Go to **Authentication → Providers**
2. Enable **Email** provider
3. Go to **Authentication → URL Configuration**
4. Add your app URL (e.g., `http://localhost:3000` for development)

### 5. Create Environment File

Create `.env.local` in the `pelinksweb` directory:

```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_anon_key_here
REACT_APP_API_URL=http://localhost:3000/api
```

### 6. Create First Staff Account

In Supabase:

1. Go to **Authentication → Users**
2. Click **Add User**
3. Enter email and password
4. In the `users` table, manually insert a record:
   - Copy the `id` from the auth user
   - Set `first_name` and `last_name`
   - Set `role` to `admin` for first user
   - Set `is_active` to `true`

```sql
INSERT INTO users (id, email, first_name, last_name, role, is_active)
VALUES (
  'USER_ID_FROM_AUTH',
  'staff@pelinks.com.ng',
  'Staff',
  'Name',
  'admin',
  true
);
```

### 7. Update App.js - Add Routes

Update `src/App.js` to include the internal dashboard routes:

```javascript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/internal/ProtectedRoute';
import InternalLayout from './components/internal/InternalLayout';
import LoginPage from './components/internal/LoginPage';
import Dashboard from './components/internal/Dashboard';
import ClientsPage from './components/internal/ClientsPage';
import QuotationsPage from './components/internal/QuotationsPage';
import QuotationForm from './components/internal/QuotationForm';
import QuotationPDFView from './components/internal/QuotationPDFView';
import InvoicesPage from './components/internal/InvoicesPage';
import InvoiceForm from './components/internal/InvoiceForm';
import InvoicePDFView from './components/internal/InvoicePDFView';
import SettingsPage from './components/internal/SettingsPage';

// ... existing routes ...

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Internal Dashboard Routes */}
          <Route path="/internal/login" element={<LoginPage />} />
          
          <Route
            path="/internal/*"
            element={
              <ProtectedRoute>
                <InternalLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="clients" element={<ClientsPage />} />
            <Route path="quotes" element={<QuotationsPage />} />
            <Route path="quotes/new" element={<QuotationForm />} />
            <Route path="quotes/:id/pdf" element={<QuotationPDFView />} />
            <Route path="invoices" element={<InvoicesPage />} />
            <Route path="invoices/new" element={<InvoiceForm />} />
            <Route path="invoices/:id/pdf" element={<InvoicePDFView />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Existing public routes */}
          {/* ... */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
```

### 8. Run Development Server

```bash
npm start
```

Visit `http://localhost:3000/internal/login` to access the internal dashboard.

---

## 🔐 Security Considerations

1. **Never share Supabase keys publicly** - Keep them in `.env.local`
2. **Enable Row Level Security (RLS)** in Supabase for production
3. **Use HTTPS** in production
4. **Implement email verification** for staff accounts
5. **Add rate limiting** to API endpoints
6. **Regular backups** of Supabase database

---

## 🚀 Deployment (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel Settings
4. Deploy

---

## 📱 Usage

### Creating a Quotation

1. Login to internal dashboard
2. Go to **Quotations → New Quote**
3. Select client and fill in details
4. Add line items
5. Toggle "Scope of Work" if needed
6. Download PDF or save as draft

### Creating an Invoice

1. Go to **Invoices → New Invoice**
2. Either create from scratch or convert from quote
3. Fill in payment information
4. Track payment status and balance
5. Download/print invoice

### Managing Clients

1. Go to **Clients**
2. Add, edit, or delete client information
3. Clients are available for selection in quote/invoice forms

---

## 🆘 Troubleshooting

**"Cannot find module" errors**
- Run `npm install` again
- Clear node_modules and reinstall

**Supabase connection issues**
- Verify API keys in `.env.local`
- Check Supabase project is active
- Test connection in browser console

**PDF generation not working**
- Check html2canvas and jspdf are installed
- Verify element IDs match in PDF components

---

## 📞 Support

For issues or questions:
- Email: hello@pelinks.com.ng
- Check Supabase documentation: https://supabase.com/docs
- React Router docs: https://reactrouter.com

---

## ✅ Checklist

- [ ] Supabase project created
- [ ] Database tables created
- [ ] Environment variables set
- [ ] First admin user created
- [ ] Dependencies installed
- [ ] Routes added to App.js
- [ ] Development server running
- [ ] Login working
- [ ] Can create clients
- [ ] Can create quotations
- [ ] Can create invoices
- [ ] PDFs generating correctly
