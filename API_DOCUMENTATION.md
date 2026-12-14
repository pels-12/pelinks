# Pelinks Quotation & Invoice System - API Documentation

## 🔑 Authentication

All API requests use **Supabase Auth JWT tokens** obtained after login.

The `AuthContext` automatically handles:
- User login/logout
- Token management
- Session persistence
- User role checking

---

## 📊 Database Schema Overview

### Users
```sql
{
  id: UUID,
  email: string,
  first_name: string,
  last_name: string,
  role: 'admin' | 'staff',
  is_active: boolean,
  created_at: timestamp,
  updated_at: timestamp
}
```

### Clients
```sql
{
  id: UUID,
  name: string,
  company?: string,
  email?: string,
  phone?: string,
  address?: string,
  city?: string,
  state?: string,
  country?: string,
  created_at: timestamp,
  updated_at: timestamp
}
```

### Quotes
```sql
{
  id: UUID,
  quote_number: string (PSL/QUO/YYYY/XXX),
  client_id: UUID,
  date: date,
  job_order_number?: string,
  scope_of_work?: text,
  subtotal: decimal,
  vat_amount: decimal,
  total: decimal,
  currency: 'NGN' | 'USD',
  payment_terms: string,
  notes: text,
  valid_until: date,
  status: 'draft' | 'sent' | 'accepted' | 'invoiced',
  created_by: UUID,
  created_at: timestamp,
  updated_at: timestamp
}
```

### Quote Line Items
```sql
{
  id: UUID,
  quote_id: UUID,
  description: string,
  quantity: decimal,
  unit_price: decimal,
  order_index: int,
  created_at: timestamp
}
```

### Invoices
```sql
{
  id: UUID,
  invoice_number: string (PSL/INV/YYYY/XXX),
  quote_id?: UUID,
  client_id: UUID,
  date: date,
  due_date: date,
  subtotal: decimal,
  vat_amount: decimal,
  total: decimal,
  paid_amount: decimal,
  balance: decimal (calculated),
  currency: 'NGN' | 'USD',
  status: 'pending' | 'partially_paid' | 'paid',
  payment_terms: string,
  notes: text,
  created_by: UUID,
  created_at: timestamp,
  updated_at: timestamp
}
```

### Invoice Line Items
```sql
{
  id: UUID,
  invoice_id: UUID,
  description: string,
  quantity: decimal,
  unit_price: decimal,
  order_index: int,
  created_at: timestamp
}
```

### Document Counters
```sql
{
  id: UUID,
  year: int,
  quote_counter: int,
  invoice_counter: int
}
```

---

## 🔄 Supabase CRUD Operations

### Clients

**Get all clients**
```javascript
const { data, error } = await supabase
  .from('clients')
  .select('*')
  .order('name');
```

**Create client**
```javascript
const { data, error } = await supabase
  .from('clients')
  .insert([{
    name: 'Client Name',
    company: 'Company Ltd',
    email: 'client@example.com',
    phone: '+234 XXX XXX XXXX',
    address: '123 Street',
    city: 'Lagos'
  }])
  .select()
  .single();
```

**Update client**
```javascript
const { data, error } = await supabase
  .from('clients')
  .update({ name: 'Updated Name' })
  .eq('id', clientId);
```

**Delete client**
```javascript
const { error } = await supabase
  .from('clients')
  .delete()
  .eq('id', clientId);
```

---

### Quotes

**Create quotation**
```javascript
const { data: quote, error } = await supabase
  .from('quotes')
  .insert([{
    quote_number: 'PSL/QUO/2024/001',
    client_id: clientId,
    date: '2024-01-15',
    job_order_number: 'JO/2024/001',
    scope_of_work: 'Project description...',
    subtotal: 100000,
    vat_amount: 7500,
    total: 107500,
    currency: 'NGN',
    payment_terms: '70% upfront, 30% on completion',
    notes: 'Valid for 14 days',
    valid_until: '2024-01-29',
    status: 'draft',
    created_by: userId
  }])
  .select()
  .single();
```

**Add line items to quote**
```javascript
const { error } = await supabase
  .from('quote_line_items')
  .insert([
    {
      quote_id: quoteId,
      description: 'Web Design Services',
      quantity: 1,
      unit_price: 50000,
      order_index: 0
    },
    {
      quote_id: quoteId,
      description: 'Development',
      quantity: 80,
      unit_price: 500,
      order_index: 1
    }
  ]);
```

**Get quotation with line items**
```javascript
const { data: quote } = await supabase
  .from('quotes')
  .select('*, quote_line_items(*), clients(name)')
  .eq('id', quoteId)
  .single();
```

**Update quote status**
```javascript
const { error } = await supabase
  .from('quotes')
  .update({ status: 'sent' })
  .eq('id', quoteId);
```

**Convert quote to invoice**
```javascript
// 1. Create invoice from quote data
const { data: invoice } = await supabase
  .from('invoices')
  .insert([{
    invoice_number: 'PSL/INV/2024/001',
    quote_id: quoteId,
    client_id: clientId,
    date: new Date().toISOString().split('T')[0],
    due_date: dueDate,
    subtotal: quote.subtotal,
    vat_amount: quote.vat_amount,
    total: quote.total,
    currency: quote.currency,
    status: 'pending',
    created_by: userId
  }])
  .select()
  .single();

// 2. Copy line items
const lineItems = quote.quote_line_items.map((item, idx) => ({
  invoice_id: invoice.id,
  description: item.description,
  quantity: item.quantity,
  unit_price: item.unit_price,
  order_index: idx
}));

await supabase
  .from('invoice_line_items')
  .insert(lineItems);

// 3. Update quote status
await supabase
  .from('quotes')
  .update({ status: 'invoiced' })
  .eq('id', quoteId);
```

---

### Invoices

**Create invoice**
```javascript
const { data: invoice, error } = await supabase
  .from('invoices')
  .insert([{
    invoice_number: 'PSL/INV/2024/001',
    client_id: clientId,
    date: '2024-01-15',
    due_date: '2024-02-15',
    subtotal: 100000,
    vat_amount: 7500,
    total: 107500,
    paid_amount: 0,
    currency: 'NGN',
    status: 'pending',
    payment_terms: '70% upfront, 30% on completion',
    created_by: userId
  }])
  .select()
  .single();
```

**Record payment**
```javascript
// Get current invoice
const { data: invoice } = await supabase
  .from('invoices')
  .select('paid_amount, total')
  .eq('id', invoiceId)
  .single();

const newPaidAmount = invoice.paid_amount + paymentAmount;
const newBalance = invoice.total - newPaidAmount;

// Determine status
let status = 'pending';
if (newPaidAmount >= invoice.total) {
  status = 'paid';
} else if (newPaidAmount > 0) {
  status = 'partially_paid';
}

// Update invoice
await supabase
  .from('invoices')
  .update({
    paid_amount: newPaidAmount,
    status: status
  })
  .eq('id', invoiceId);
```

**Get all invoices with summary**
```javascript
const { data: invoices } = await supabase
  .from('invoices')
  .select('*, clients(name)')
  .order('created_at', { ascending: false });

// Calculate totals
const totalAmount = invoices.reduce((sum, inv) => sum + inv.total, 0);
const totalPaid = invoices.reduce((sum, inv) => sum + inv.paid_amount, 0);
const totalBalance = invoices.reduce((sum, inv) => sum + inv.balance, 0);
```

---

## 🧮 Calculations

### Quotation Totals
```javascript
const subtotal = lineItems.reduce(
  (sum, item) => sum + (item.quantity * item.unit_price),
  0
);

const vatRate = 0.075; // 7.5%
const vat = subtotal * vatRate;

const grandTotal = subtotal + vat;
```

### Invoice Status Logic
```javascript
const getInvoiceStatus = (total, paidAmount) => {
  if (paidAmount >= total) return 'paid';
  if (paidAmount > 0) return 'partially_paid';
  return 'pending';
};

const balance = total - paidAmount;
```

---

## 📄 Document Numbering

### Auto-increment Logic
```javascript
// Get or create counter for current year
const year = new Date().getFullYear();
const { data: counter } = await supabase
  .from('document_counters')
  .select('quote_counter')
  .eq('year', year)
  .single();

const nextNumber = (counter?.quote_counter || 0) + 1;
const quoteNumber = `PSL/QUO/${year}/${String(nextNumber).padStart(3, '0')}`;

// Update counter
await supabase
  .from('document_counters')
  .upsert({
    year,
    quote_counter: nextNumber
  }, {
    onConflict: 'year'
  });
```

---

## 🖨️ PDF Generation

### Using html2canvas + jsPDF

```javascript
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePDF = async (element, fileName) => {
  // Capture HTML as canvas
  const canvas = await html2canvas(element, {
    backgroundColor: '#001829',
    scale: 2
  });

  // Create PDF
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const imgData = canvas.toDataURL('image/png');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth - 20;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 10;

  pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  // Add additional pages if needed
  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(`${fileName}.pdf`);
};
```

---

## 🔒 Row Level Security (RLS) - Production Setup

Enable RLS on all tables and add policies:

```sql
-- Enable RLS
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- Staff can only see their own company's data
CREATE POLICY "Users can view own company data"
ON clients FOR SELECT
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage own company data"
ON clients FOR ALL
USING (auth.uid() IS NOT NULL);

-- Similar policies for quotes and invoices
```

---

## 📊 Example Workflow

### 1. Create Client
```javascript
const client = await createClient({
  name: 'ABC Corporation',
  email: 'contact@abc.com'
});
```

### 2. Create Quotation
```javascript
const quote = await createQuotation({
  client_id: client.id,
  line_items: [
    { description: 'Service 1', quantity: 1, unit_price: 50000 }
  ]
});
```

### 3. Convert to Invoice
```javascript
const invoice = await convertQuoteToInvoice(quote.id);
```

### 4. Record Payment
```javascript
await recordPayment(invoice.id, 75000); // 70% of 107,500
```

### 5. Generate PDF
```javascript
const element = document.getElementById('quotation-pdf');
await generateQuotationPDF(element, quote.quote_number);
```

---

## ✅ Validation Rules

- **Quote number**: Must be unique, format `PSL/QUO/YYYY/XXX`
- **Invoice number**: Must be unique, format `PSL/INV/YYYY/XXX`
- **Email**: Valid email format
- **Phone**: Can contain numbers, spaces, hyphens, +
- **Amounts**: Positive decimals (2 decimal places)
- **Dates**: Valid ISO 8601 format (YYYY-MM-DD)
- **Currency**: Only 'NGN' or 'USD'
- **Status**: Predefined enum values
- **Scope of Work**: Optional, any length text
- **Line Items**: At least 1 required, quantity > 0

---

## 🚨 Error Handling

```javascript
try {
  const { data, error } = await supabase
    .from('quotes')
    .insert([quoteData]);

  if (error) {
    console.error('Supabase error:', error);
    throw new Error(error.message);
  }

  return data;
} catch (err) {
  console.error('Operation failed:', err);
  // Show user-friendly error message
}
```

---

## 📞 Common Issues

| Issue | Solution |
|-------|----------|
| 401 Unauthorized | Check JWT token validity, ensure user is logged in |
| 403 Forbidden | Check RLS policies and user permissions |
| 404 Not Found | Verify resource ID exists in database |
| Duplicate key error | Quote/Invoice number already exists |
| Foreign key violation | Referenced client/quote doesn't exist |

---

## 🔗 Related Documentation

- Supabase: https://supabase.com/docs
- jsPDF: https://parallax.github.io/jsPDF/
- html2canvas: https://html2canvas.hertzen.com/
- React Router: https://reactrouter.com/
