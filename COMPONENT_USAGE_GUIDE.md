# Component Usage Guide - Pelinks Quotation System

## Overview

This guide explains how to use and customize each component in the quotation system.

---

## 🔐 Authentication Components

### AuthContext.tsx
**Purpose**: Manages authentication state and Supabase integration

**Key Functions**:
```typescript
const { user, loading, login, logout, isAuthenticated, isAdmin } = useAuth();
```

**Available Properties**:
- `user` - Current authenticated user object
- `loading` - Boolean indicating if checking auth
- `isAuthenticated` - Boolean flag
- `isAdmin` - Boolean flag for admin role

**Usage**:
```typescript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, logout, isAdmin } = useAuth();

  return (
    <div>
      <p>Welcome, {user?.first_name}</p>
      <p>Role: {user?.role}</p>
    </div>
  );
}
```

---

### LoginPage.tsx
**Purpose**: Staff login interface

**Features**:
- Email/password input
- Error handling and display
- Loading state
- Redirect on success
- Branded UI matching Pelinks

**Customization**:
```typescript
// Change placeholder text
<input placeholder="custom@email.com" />

// Add remember me
<label>
  <input type="checkbox" /> Remember me
</label>

// Add password reset link
<Link to="/forgot-password">Forgot Password?</Link>
```

---

### ProtectedRoute.tsx
**Purpose**: Wrapper to protect routes requiring authentication

**Props**:
```typescript
<ProtectedRoute requiredRole="admin">
  <AdminOnlyPage />
</ProtectedRoute>
```

**With role checking**:
```typescript
<ProtectedRoute requiredRole="admin">
  <SettingsPage />
</ProtectedRoute>
```

---

### InternalLayout.tsx
**Purpose**: Main layout with sidebar and header

**Key Features**:
- Collapsible sidebar
- Dynamic menu items based on role
- Top navigation bar
- Active route highlighting

**Menu Items Configuration**:
```typescript
const menuItems = [
  { label: 'Dashboard', icon: '📊', path: '/internal/dashboard', role: ['admin', 'staff'] },
  // Add more items here
];
```

**Customize Sidebar Colors**:
```typescript
// Change background color
className="bg-[#003459]"  // Primary blue

// Change active item color
className="bg-[#007EA7] text-[#001829]"  // Cyan on dark
```

---

## 📋 Client Management

### ClientsPage.tsx
**Purpose**: Full CRUD management of clients

**Features**:
- Create new client
- Edit existing client
- Delete client
- Responsive table
- Inline form validation

**Form Fields**:
- Full Name (required)
- Company Name
- Email
- Phone
- Address
- City

**Customization - Add Fields**:
```typescript
// In formData state
const [formData, setFormData] = useState({
  // ... existing fields
  country: '',           // Add new field
  tax_id: '',           // Add new field
});

// In form JSX
<input
  type="text"
  placeholder="Country"
  value={formData.country}
  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
/>
```

**Customize Table Columns**:
```typescript
// In table header
<th>New Column</th>

// In table body
<td>{client.new_field}</td>
```

---

## 📄 Quotation System

### QuotationForm.tsx
**Purpose**: Create and edit quotations

**Key Features**:
- Auto-generate quote numbers
- Client selection dropdown
- Dynamic line items
- Scope of Work toggle
- Real-time calculations
- Multi-currency support
- Payment terms customization

**Line Item Management**:
```typescript
// Add item
addLineItem() // Automatically adds blank row

// Remove item
removeLineItem(index) // Removes by index

// Update item
handleLineItemChange(index, 'quantity', 5)
```

**Toggle Scope of Work**:
```typescript
{formData.include_scope_of_work && (
  <textarea
    value={formData.scope_of_work}
    onChange={(e) => setFormData({
      ...formData,
      scope_of_work: e.target.value
    })}
  />
)}
```

**Add Custom Fields**:
```typescript
// In initial state
formData = {
  // ... existing
  project_name: '',
  client_po_number: '',
}

// In form
<input
  placeholder="Project Name"
  value={formData.project_name}
  onChange={(e) => setFormData({ ...formData, project_name: e.target.value })}
/>
```

**Customize Calculations**:
```typescript
// Change VAT rate (currently 7.5%)
const calculateVAT = () => {
  return calculateSubtotal() * 0.10;  // 10% VAT
};

// Add other fees
const calculateTotal = () => {
  const subtotal = calculateSubtotal();
  const vat = calculateVAT();
  const serviceFee = subtotal * 0.05;  // 5% service fee
  return subtotal + vat + serviceFee;
};
```

---

### QuotationsPage.tsx
**Purpose**: View all quotations with filtering

**Features**:
- Status filtering
- Quick actions (Edit, PDF, Convert to Invoice, Delete)
- Quote card layout
- Click to view details

**Add New Status**:
```typescript
// In filter buttons
{['all', 'draft', 'sent', 'accepted', 'invoiced', 'custom'].map(status => ...)}

// In getStatusColor function
case 'custom':
  return 'bg-purple-600 text-[#F5F5F5]';
```

**Customize Actions**:
```typescript
// Add Email button
<motion.button
  onClick={(e) => {
    e.stopPropagation();
    handleEmail(quote.id);
  }}
  className="text-blue-400 hover:text-blue-300 text-sm"
>
  📧 Email
</motion.button>
```

---

### QuotationPDFView.tsx
**Purpose**: Generate and view quote PDF

**Features**:
- Professional PDF layout
- Download as PDF
- Print functionality
- Pelinks branding
- Optional Scope of Work section

**Customize PDF Content**:
```typescript
// Change company details
<p className="text-[#BFC7CE]">New Office Address</p>

// Add logo
<img src="/pelinks-logo.png" alt="Logo" className="w-32" />

// Change footer text
<p className="text-xs text-[#BFC7CE]">Custom footer text</p>
```

**Customize PDF Styling**:
```typescript
// Change border colors
className="border-[#007EA7] border-opacity-30"

// Change section spacing
className="mb-12 pb-12"  // Larger spacing

// Change text colors
className="text-[#007EA7]"  // Use accent color
```

---

## 💰 Invoice System

### InvoiceForm.tsx
**Purpose**: Create and edit invoices

**Key Features**:
- Quote linking (auto-fill from quote)
- Client selection
- Line items management
- Payment status tracking
- Due date management
- Real-time balance calculation

**Link to Quote**:
```typescript
// Automatically loads quote data when quoteId in URL
const quoteId = searchParams.get('quoteId');

if (quoteId) {
  const { data: quoteData } = await supabase
    .from('quotes')
    .select('*, quote_line_items(*)')
    .eq('id', quoteId)
    .single();

  // Pre-fill form from quote
  setFormData(prev => ({
    ...prev,
    line_items: quoteData.quote_line_items,
    currency: quoteData.currency
  }));
}
```

**Payment Status Logic**:
```typescript
// Auto-calculate status
const newPaidAmount = invoice.paid_amount + paymentAmount;
let status = 'pending';
if (newPaidAmount >= invoice.total) {
  status = 'paid';
} else if (newPaidAmount > 0) {
  status = 'partially_paid';
}
```

**Add Payment Recording**:
```typescript
// Add payment field
<div>
  <label>Record Payment</label>
  <input
    type="number"
    value={paymentAmount}
    onChange={(e) => setPaymentAmount(e.target.value)}
    placeholder="Enter payment amount"
  />
  <button onClick={recordPayment}>Record Payment</button>
</div>
```

---

### InvoicesPage.tsx
**Purpose**: View all invoices with payment tracking

**Features**:
- Status filtering
- Summary cards (Total, Paid, Balance)
- Payment status indicators
- Quick actions
- Outstanding amount calculation

**Customize Summary**:
```typescript
// Add more summary cards
<motion.div>
  <p className="text-[#BFC7CE] text-sm">Overdue Invoices</p>
  <p className="text-2xl font-bold text-red-400">
    ₦{overdueAmount.toLocaleString()}
  </p>
</motion.div>
```

**Payment Status Colors**:
```typescript
const getStatusColor = (status: string) => {
  switch (status) {
    case 'paid':
      return 'bg-green-600 text-[#F5F5F5]';
    // Add more custom colors
  }
};
```

---

### InvoicePDFView.tsx
**Purpose**: Generate and view invoice PDF

**Features**:
- Professional invoice layout
- Payment summary
- Outstanding balance display
- Download and print
- Full branding

**Customize Payment Summary**:
```typescript
// Show payment breakdown
<div className="flex justify-between py-2">
  <span>Paid on 2024-01-15:</span>
  <span>₦75,000</span>
</div>
```

---

## 📊 Dashboard & Settings

### Dashboard.tsx
**Purpose**: Overview and quick access

**Customization - Add Widgets**:
```typescript
// Add new stat card
<StatCard
  title="Total Revenue"
  value={`₦${totalRevenue.toLocaleString()}`}
  icon="💵"
  onClick={() => navigate('/internal/invoices?status=paid')}
/>

// Add chart or graph
import { LineChart } from 'recharts';
<LineChart data={monthlyData} />
```

---

### SettingsPage.tsx
**Purpose**: Admin settings and configuration

**Customize Settings Tabs**:
```typescript
// Add new tab
{['general', 'company', 'staff', 'templates', 'billing'].map(tab => ...)}

// Add billing settings section
{activeTab === 'billing' && (
  <div>
    {/* Billing config */}
  </div>
)}
```

---

## 🛠️ Utility Functions

### pdfGenerator.ts
**Purpose**: PDF generation utilities

**Generate Custom PDFs**:
```typescript
import { generateQuotationPDF } from '../utils/pdfGenerator';

// Usage
const element = document.getElementById('my-element');
await generateQuotationPDF(element, 'PSL/QUO/2024/001');
```

**Advanced PDF Customization**:
```typescript
export const generateCustomPDF = async (element, fileName) => {
  const canvas = await html2canvas(element, {
    backgroundColor: '#001829',
    scale: 3,  // Higher quality
    logging: false,
  });

  const pdf = new jsPDF({
    orientation: 'landscape',  // Change orientation
    format: 'a4'
  });

  // ... add custom content
  pdf.save(fileName);
};
```

---

## 🎯 Common Customizations

### Change Brand Colors
```typescript
// Before
className="bg-[#003459]"
className="text-[#007EA7]"

// After
className="bg-[#1a1a1a]"  // New primary
className="text-[#ff6b35]"  // New accent
```

### Add Form Validation
```typescript
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email()
});

const { register, handleSubmit, errors } = useForm({
  resolver: zodResolver(schema)
});
```

### Add Notifications/Toasts
```typescript
import { toast } from 'react-toastify';

try {
  // Save operation
  toast.success('Quotation saved successfully!');
} catch (error) {
  toast.error('Failed to save quotation');
}
```

### Add Loading Skeleton
```typescript
function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-4 bg-gray-300 rounded"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
    </div>
  );
}
```

---

## 🔗 Integration Examples

### Integration with External API
```typescript
import axios from 'axios';

const sendInvoiceEmail = async (invoiceId, clientEmail) => {
  try {
    const response = await axios.post('/api/email/send-invoice', {
      invoice_id: invoiceId,
      recipient_email: clientEmail
    });
    return response.data;
  } catch (error) {
    console.error('Failed to send email:', error);
  }
};
```

### Integration with Payment Gateway
```typescript
const processPayment = async (invoiceId, amount) => {
  // Initialize payment gateway
  const payment = await paymentGateway.charge({
    amount: amount * 100,  // In cents
    currency: 'NGN',
    description: `Invoice ${invoiceId}`
  });

  if (payment.success) {
    // Record payment
    await recordPayment(invoiceId, amount);
  }
};
```

---

## 📱 Responsive Design Tips

### Mobile-First Queries
```typescript
// Mobile first
className="w-full md:w-1/2 lg:w-1/3"

// Stack on mobile
className="flex-col md:flex-row"

// Hide on mobile
className="hidden lg:block"
```

### Responsive Forms
```typescript
// Single column on mobile, multi on desktop
className="grid grid-cols-1 md:grid-cols-2 gap-4"
```

---

## 🧪 Testing Components

### Test Authentication
```typescript
// Mock useAuth in tests
jest.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    user: { id: '1', email: 'test@test.com', role: 'admin' },
    isAuthenticated: true,
    isAdmin: true
  })
}));
```

### Test Forms
```typescript
it('should create quotation', async () => {
  render(<QuotationForm />);

  const clientSelect = screen.getByDisplayValue('-- Select a client --');
  fireEvent.change(clientSelect, { target: { value: 'client-1' } });

  // Add assertions
});
```

---

## 📚 Additional Resources

- React Documentation: https://react.dev
- Supabase Documentation: https://supabase.com/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
- React Router: https://reactrouter.com/

---

## 🎓 Best Practices

1. **Always use TypeScript** for type safety
2. **Keep components small and reusable**
3. **Use custom hooks** for shared logic
4. **Handle errors gracefully** with user feedback
5. **Optimize database queries** with proper indexes
6. **Test critical paths** thoroughly
7. **Document complex logic** with comments
8. **Use environment variables** for configuration
9. **Validate all inputs** on client and server
10. **Implement proper error boundaries**

---

This guide covers the main components. For specific use cases, refer to the component files directly or the API_DOCUMENTATION.md file.
