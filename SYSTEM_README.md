# 🎯 Pelinks Quotation & Invoice Generation System

> **Internal-only staff portal** for creating, managing, and tracking quotations and invoices with professional PDF generation.

---

## ✨ Features

### 🔐 Authentication & Access Control
- ✅ Staff-only login with role-based access (Admin/Staff)
- ✅ JWT token management via Supabase Auth
- ✅ Protected routes and permission-based UI
- ✅ Persistent sessions

### 📋 Client Management
- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Store client contact information
- ✅ Sortable client list
- ✅ Quick client selection in forms

### 📄 Quotation System
- ✅ Auto-incrementing quote numbers (`PSL/QUO/YYYY/XXX`)
- ✅ Dynamic line items (add/remove)
- ✅ **Optional Scope of Work** section (toggle on/off)
- ✅ Multi-currency support (₦ NGN, $ USD)
- ✅ Automatic VAT calculation (7.5%)
- ✅ Customizable payment terms
- ✅ Quote status tracking (Draft → Sent → Accepted → Invoiced)
- ✅ 14-day validity period
- ✅ Professional PDF generation

### 💰 Invoice System
- ✅ Auto-incrementing invoice numbers (`PSL/INV/YYYY/XXX`)
- ✅ Link invoices to existing quotes
- ✅ Payment tracking (Pending → Partially Paid → Paid)
- ✅ Outstanding balance calculation
- ✅ Multi-currency support
- ✅ Due date management
- ✅ Professional PDF generation

### 📊 Dashboard
- ✅ Real-time statistics (clients, quotes, invoices, pending amount)
- ✅ Quick action buttons
- ✅ Dashboard cards with click-through
- ✅ Professional layout matching brand

### 🖨️ PDF Export
- ✅ Download as PDF
- ✅ Print-ready format
- ✅ Pelinks branding and colors
- ✅ Professional layout
- ✅ All sections properly formatted

### 🎨 Branding & Design
- ✅ Consistent Pelinks color scheme (#001829, #003459, #007EA7, #F5F5F5)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Framer Motion animations
- ✅ Professional UI/UX

---

## 📦 Project Structure

```
pelinksweb/
├── src/
│   ├── components/
│   │   └── internal/
│   │       ├── LoginPage.tsx          # Staff login
│   │       ├── ProtectedRoute.tsx     # Route protection
│   │       ├── InternalLayout.tsx     # Main layout with sidebar
│   │       ├── Dashboard.tsx          # Dashboard home
│   │       ├── ClientsPage.tsx        # Client management
│   │       ├── QuotationsPage.tsx     # Quotes list
│   │       ├── QuotationForm.tsx      # Create/edit quote
│   │       ├── QuotationPDFView.tsx   # Quote PDF
│   │       ├── InvoicesPage.tsx       # Invoices list
│   │       ├── InvoiceForm.tsx        # Create/edit invoice
│   │       ├── InvoicePDFView.tsx     # Invoice PDF
│   │       └── SettingsPage.tsx       # Admin settings
│   ├── contexts/
│   │   └── AuthContext.tsx            # Authentication context
│   └── utils/
│       └── pdfGenerator.ts            # PDF generation utilities
├── QUOTATION_SYSTEM_README.md         # System overview
├── INSTALLATION_GUIDE.md              # Setup instructions
└── API_DOCUMENTATION.md               # API reference
```

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd pelinksweb
npm install @supabase/supabase-js jspdf html2canvas
```

### 2. Set Up Supabase
- Create account at [supabase.com](https://supabase.com)
- Create new project
- Run SQL tables (see INSTALLATION_GUIDE.md)
- Get API credentials

### 3. Configure Environment
Create `.env.local`:
```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_key_here
```

### 4. Start Development Server
```bash
npm start
```

### 5. Login
Navigate to `http://localhost:3000/internal/login`

---

## 🔑 Key Components

### AuthContext
Manages authentication state and provides:
- `useAuth()` hook for components
- User session management
- Login/logout functions
- Role checking (`isAdmin`, `isAuthenticated`)

```typescript
const { user, login, logout, isAuthenticated, isAdmin } = useAuth();
```

### ProtectedRoute
Wraps routes requiring authentication:
```typescript
<ProtectedRoute requiredRole="admin">
  <AdminPage />
</ProtectedRoute>
```

### Quotation Workflow
1. Select client from dropdown
2. Add line items (description, qty, price)
3. Toggle "Scope of Work" if needed
4. Set payment terms
5. Save as draft
6. Convert to invoice when accepted

### Invoice Workflow
1. Create new or convert from quote
2. Select client
3. Set due date
4. Track payments
5. Update status automatically
6. Download PDF

---

## 📊 Database Tables

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `users` | Staff accounts | email, role, first_name, last_name |
| `clients` | Client info | name, company, email, phone, address |
| `quotes` | Quotations | quote_number, client_id, total, status |
| `quote_line_items` | Quote items | quote_id, description, quantity, unit_price |
| `invoices` | Invoices | invoice_number, client_id, total, status |
| `invoice_line_items` | Invoice items | invoice_id, description, quantity, unit_price |
| `document_counters` | Auto-increment | year, quote_counter, invoice_counter |

---

## 🎨 Branding Colors

```
Primary Dark: #001829
Primary Blue: #003459
Accent Cyan: #007EA7
Light Text: #F5F5F5
Secondary Text: #BFC7CE
```

---

## 🔒 Security Features

- ✅ Supabase authentication (JWT tokens)
- ✅ Role-based access control (Admin/Staff)
- ✅ Protected routes (ProtectedRoute component)
- ✅ Environment variables for sensitive data
- ✅ Row-level security ready (RLS policies)

---

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Tailwind CSS grid layouts
- ✅ Responsive tables
- ✅ Touch-friendly buttons
- ✅ Adaptive forms

---

## 🎬 Animations

- ✅ Framer Motion entrance animations
- ✅ Smooth transitions
- ✅ Loading spinners
- ✅ Button hover effects
- ✅ List item stagger animation

---

## 💻 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, Tailwind CSS |
| **Backend** | Supabase (PostgreSQL + API) |
| **Auth** | Supabase Auth (JWT) |
| **PDF** | jsPDF + html2canvas |
| **Routing** | React Router v7 |
| **Animations** | Framer Motion |
| **Hosting** | Vercel |

---

## 📄 Document Numbering

Auto-incrementing with format:
- **Quote**: `PSL/QUO/2024/001`
- **Invoice**: `PSL/INV/2024/002`

Resets counter per year.

---

## 🧮 Calculations

All calculations are real-time:

```
Subtotal = SUM(quantity × unit_price)
VAT (7.5%) = Subtotal × 0.075
Grand Total = Subtotal + VAT

Invoice Balance = Total - Paid Amount
```

---

## 📧 Optional Features (For Future)

- Email quotations/invoices to clients
- Recurring invoices
- Payment reminders
- Client portal (view quotes/invoices)
- Advanced reporting
- Bulk operations
- Custom templates
- Integration with payment gateways

---

## 🐛 Common Issues

| Problem | Solution |
|---------|----------|
| Login fails | Verify credentials, check Supabase auth enabled |
| PDFs blank | Check element IDs, verify html2canvas installed |
| Numbers format | Use `.toLocaleString()` for display |
| Responsive issues | Check Tailwind breakpoints, test on mobile |

---

## 📚 Documentation

- **QUOTATION_SYSTEM_README.md** - System overview and architecture
- **INSTALLATION_GUIDE.md** - Step-by-step setup instructions
- **API_DOCUMENTATION.md** - Database schema and code examples
- **This file** - Feature overview and quick start

---

## 🔄 Workflow Examples

### Complete Quote → Invoice Workflow
1. **Create Client** → Clients page
2. **Create Quote** → Select client, add items, save
3. **Review & Export** → Download PDF, print
4. **Client Accepts** → Update quote status
5. **Convert to Invoice** → Click "Invoice" button
6. **Track Payment** → Update paid amount
7. **Mark Paid** → Status changes to "Paid"

### Payment Tracking
- Create invoice with total ₦107,500
- Record 70% payment: ₦75,250 → Status: "Partially Paid"
- Record remaining 30%: ₦32,250 → Status: "Paid"

---

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repo to Vercel
3. Add env variables
4. Deploy

### Environment Variables
```
REACT_APP_SUPABASE_URL
REACT_APP_SUPABASE_ANON_KEY
REACT_APP_API_URL (production)
```

---

## 📞 Support & Contact

- **Email**: hello@pelinks.com.ng
- **Phone**: +234 814 361 7840
- **Documentation**: See included MD files
- **Issues**: Check API_DOCUMENTATION.md troubleshooting

---

## ✅ Pre-Launch Checklist

- [ ] Supabase project created and configured
- [ ] Database tables created and indexed
- [ ] Environment variables set
- [ ] First admin user created
- [ ] Dependencies installed
- [ ] App routes updated
- [ ] Login tested
- [ ] Client creation works
- [ ] Quote creation works
- [ ] Invoice creation works
- [ ] PDF generation works
- [ ] Quote → Invoice conversion works
- [ ] Payment tracking works
- [ ] Mobile responsiveness tested
- [ ] All animations working
- [ ] Error handling tested
- [ ] Production environment configured

---

## 📈 Performance Optimization

- ✅ Lazy loading routes
- ✅ Code splitting
- ✅ Optimized re-renders
- ✅ Efficient database queries
- ✅ Image optimization (via CDN)

---

## 🔄 Version History

**v1.0.0** - Initial Release
- Complete quotation system
- Invoice management
- PDF generation
- Client management
- Dashboard
- Authentication

---

## 📜 License

Internal use only. Proprietary software of Pelinks Synergy Ltd.

---

**Built with ❤️ for Pelinks Synergy Ltd.**
*Professional quotation and invoice management system*
