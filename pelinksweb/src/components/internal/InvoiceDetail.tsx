import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../../contexts/AuthContext';
import InvoicePaymentsModal from './InvoicePaymentsModal';

export default function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState<any>(null);
  const [lineItems, setLineItems] = useState<any[]>([]);
  const [client, setClient] = useState<any>(null);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPayments, setShowPayments] = useState(false);

  const loadInvoice = async () => {
    setLoading(true);
    try {
      const { data: invoiceData, error } = await supabase
        .from('invoices')
        .select('*, clients(*)')
        .eq('id', id)
        .single();

      if (error) throw error;
      setInvoice(invoiceData);
      setClient(invoiceData?.clients);

      const { data: itemsData } = await supabase
        .from('invoice_line_items')
        .select('*')
        .eq('invoice_id', id)
        .order('order_index');

      setLineItems(itemsData || []);

      const { data: paymentsData } = await supabase
        .from('invoice_payments')
        .select('*')
        .eq('invoice_id', id)
        .order('paid_at', { ascending: true });

      setPayments(paymentsData || []);
    } catch (err) {
      console.error('Error loading invoice:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvoice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const subtotal = useMemo(
    () => lineItems.reduce((sum, item) => sum + item.quantity * item.unit_price, 0),
    [lineItems]
  );
  const vat = useMemo(() => subtotal * 0.075, [subtotal]);
  const total = useMemo(() => subtotal + vat, [subtotal, vat]);
  const paymentsTotal = useMemo(
    () => payments.reduce((sum, p) => sum + (p.amount || 0), 0),
    [payments]
  );
  const balance = useMemo(() => Math.max(total - paymentsTotal, 0), [total, paymentsTotal]);

  const currencySymbol = invoice?.currency === 'NGN' ? '₦' : '$';

  if (loading) {
    return <div className="text-center text-[#BFC7CE]">Loading invoice...</div>;
  }

  if (!invoice) {
    return <div className="text-center text-[#BFC7CE]">Invoice not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-[#F5F5F5]">Invoice</h1>
          <p className="text-[#BFC7CE]">{invoice.invoice_number}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate(`/internal/invoices/${invoice.id}/pdf`)}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded"
          >
            📄 PDF
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowPayments(true)}
            className="bg-[#007EA7] hover:bg-[#0096D6] text-[#001829] font-semibold px-4 py-2 rounded"
          >
            💳 Record Payment
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate('/internal/invoices')}
            className="bg-gray-600 hover:bg-gray-700 text-[#F5F5F5] font-semibold px-4 py-2 rounded"
          >
            ← Back
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4 space-y-2">
          <h3 className="text-[#F5F5F5] font-semibold">Client</h3>
          <p className="text-[#BFC7CE] text-sm">{client?.name || 'Unknown'}</p>
          {client?.company && <p className="text-[#BFC7CE] text-sm">{client.company}</p>}
          {client?.email && <p className="text-[#BFC7CE] text-sm">{client.email}</p>}
          {client?.phone && <p className="text-[#BFC7CE] text-sm">{client.phone}</p>}
        </div>

        <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4 space-y-2">
          <h3 className="text-[#F5F5F5] font-semibold">Details</h3>
          <p className="text-[#BFC7CE] text-sm">Date: {new Date(invoice.date).toLocaleDateString()}</p>
          <p className="text-[#BFC7CE] text-sm">Due: {invoice.due_date ? new Date(invoice.due_date).toLocaleDateString() : 'N/A'}</p>
          <p className="text-[#BFC7CE] text-sm capitalize">Status: {invoice.status === 'partially_paid' ? 'Partially Paid' : invoice.status}</p>
          <p className="text-[#BFC7CE] text-sm">Currency: {invoice.currency === 'NGN' ? '₦ NGN' : '$ USD'}</p>
          {invoice.quote_id && (
            <p className="text-[#BFC7CE] text-sm">From Quote: {invoice.quote_id}</p>
          )}
        </div>
      </div>

      <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
        <h3 className="text-[#F5F5F5] font-semibold mb-3">Line Items</h3>
        <div className="divide-y divide-[#007EA7] divide-opacity-20">
          {lineItems.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between">
              <div>
                <p className="text-[#F5F5F5] text-sm font-semibold">{item.description}</p>
                <p className="text-[#BFC7CE] text-xs">Qty {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="text-[#BFC7CE] text-sm">{currencySymbol}{item.unit_price.toLocaleString()}</p>
                <p className="text-[#007EA7] font-bold text-sm">{currencySymbol}{(item.quantity * item.unit_price).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4 flex flex-col items-end gap-2">
        <div className="flex justify-between w-full md:w-1/2 text-[#BFC7CE]">
          <span>Subtotal</span>
          <span className="font-semibold">{currencySymbol}{subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between w-full md:w-1/2 text-[#BFC7CE]">
          <span>VAT (7.5%)</span>
          <span className="font-semibold">{currencySymbol}{vat.toLocaleString()}</span>
        </div>
        <div className="flex justify-between w-full md:w-1/2 text-[#F5F5F5] text-lg font-bold border-t border-[#007EA7] border-opacity-30 pt-2">
          <span>Total</span>
          <span className="text-[#007EA7]">{currencySymbol}{total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between w-full md:w-1/2 text-[#BFC7CE] mt-2">
          <span>Paid</span>
          <span className="font-semibold text-green-400">{currencySymbol}{paymentsTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between w-full md:w-1/2 text-[#BFC7CE]">
          <span>Balance</span>
          <span className="font-semibold text-orange-400">{currencySymbol}{balance.toLocaleString()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
          <h3 className="text-[#F5F5F5] font-semibold mb-2">Payment Terms</h3>
          <p className="text-[#BFC7CE] text-sm">{invoice.payment_terms}</p>
        </div>
        <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
          <h3 className="text-[#F5F5F5] font-semibold mb-2">Notes</h3>
          <p className="text-[#BFC7CE] text-sm whitespace-pre-wrap">{invoice.notes}</p>
        </div>
      </div>

      <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[#F5F5F5] font-semibold">Payment History</h3>
          <p className="text-sm text-[#BFC7CE]">{payments.length} entr{payments.length === 1 ? 'y' : 'ies'}</p>
        </div>
        {payments.length === 0 ? (
          <p className="text-[#BFC7CE] text-sm">No payments recorded yet.</p>
        ) : (
          <div className="space-y-2">
            {payments.map((p) => (
              <div key={p.id} className="flex items-center justify-between bg-[#002D4A] border border-[#007EA7] border-opacity-20 rounded px-4 py-3">
                <div>
                  <p className="text-[#F5F5F5] font-semibold text-sm">
                    {currencySymbol}{p.amount?.toLocaleString()} · {p.method?.replace('_', ' ')}
                  </p>
                  <p className="text-[#BFC7CE] text-xs">
                    {new Date(p.paid_at).toLocaleDateString()} {p.reference ? `· ${p.reference}` : ''}
                  </p>
                  {p.note && <p className="text-[#BFC7CE] text-xs mt-1">{p.note}</p>}
                </div>
                <span className="text-[#BFC7CE] text-xs">
                  {p.created_at ? new Date(p.created_at).toLocaleString() : ''}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {showPayments && (
        <InvoicePaymentsModal
          invoice={{
            id: invoice.id,
            invoice_number: invoice.invoice_number,
            total: invoice.total,
            currency: invoice.currency,
          }}
          onClose={() => setShowPayments(false)}
          onSaved={async () => {
            await loadInvoice();
            setShowPayments(false);
          }}
        />
      )}
    </div>
  );
}
