import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../contexts/AuthContext';

interface InvoiceSummary {
  id: string;
  invoice_number: string;
  total: number;
  currency: string;
}

interface InvoicePayment {
  id: string;
  invoice_id: string;
  amount: number;
  method: string | null;
  reference: string | null;
  note: string | null;
  paid_at: string;
  created_at?: string;
}

interface PaymentFormState {
  amount: string;
  method: string;
  reference: string;
  note: string;
  paid_at: string;
}

interface Props {
  invoice: InvoiceSummary;
  onClose: () => void;
  onSaved?: () => Promise<void> | void;
}

const currencySymbol = (currency: string) => (currency === 'NGN' ? '₦' : '$');

export default function InvoicePaymentsModal({ invoice, onClose, onSaved }: Props) {
  const [payments, setPayments] = useState<InvoicePayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<PaymentFormState>(() => ({
    amount: '',
    method: 'bank_transfer',
    reference: '',
    note: '',
    paid_at: new Date().toISOString().split('T')[0],
  }));

  const loadPayments = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: fetchError } = await supabase
        .from('invoice_payments')
        .select('*')
        .eq('invoice_id', invoice.id)
        .order('paid_at', { ascending: false });

      if (fetchError) throw fetchError;
      setPayments(data || []);
    } catch (err: any) {
      console.error('Error loading payments:', err);
      setError(err.message || 'Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoice.id]);

  const totalPaid = useMemo(
    () => payments.reduce((sum, p) => sum + (p.amount || 0), 0),
    [payments]
  );
  const balance = useMemo(
    () => Math.max(invoice.total - totalPaid, 0),
    [invoice.total, totalPaid]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const amountValue = parseFloat(form.amount);
    if (!amountValue || amountValue <= 0) {
      setError('Enter a payment amount greater than 0');
      return;
    }
    if (amountValue > balance + 0.01) {
      setError('Payment exceeds remaining balance');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const payload = {
        invoice_id: invoice.id,
        amount: amountValue,
        method: form.method || null,
        reference: form.reference || null,
        note: form.note || null,
        paid_at: form.paid_at,
      };

      const { error: insertError } = await supabase
        .from('invoice_payments')
        .insert([payload]);

      if (insertError) throw insertError;

      const newPaid = totalPaid + amountValue;
      const newBalance = Math.max(invoice.total - newPaid, 0);
      const newStatus = newPaid >= invoice.total ? 'paid' : newPaid > 0 ? 'partially_paid' : 'pending';

      const { error: updateError } = await supabase
        .from('invoices')
        .update({
          paid_amount: newPaid,
          balance: newBalance,
          status: newStatus,
        })
        .eq('id', invoice.id);

      if (updateError) throw updateError;

      await loadPayments();
      setForm((prev) => ({ ...prev, amount: '', reference: '', note: '' }));
      if (onSaved) await onSaved();
    } catch (err: any) {
      console.error('Error recording payment:', err);
      setError(err.message || 'Failed to record payment');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          className="bg-[#001829] border border-[#007EA7] border-opacity-30 rounded-xl shadow-2xl w-full max-w-3xl p-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-[#F5F5F5]">Record Payment</h2>
              <p className="text-[#BFC7CE] text-sm mt-1">
                {invoice.invoice_number} · Total {currencySymbol(invoice.currency)}{invoice.total.toLocaleString()}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-[#BFC7CE] hover:text-[#F5F5F5] text-xl"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-[#002D4A] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
              <p className="text-sm text-[#BFC7CE] mb-2">Balance</p>
              <p className="text-3xl font-bold text-orange-400">
                {currencySymbol(invoice.currency)}{balance.toLocaleString()}
              </p>
              <p className="text-sm text-[#BFC7CE] mt-3">Paid so far</p>
              <p className="text-lg font-semibold text-green-400">
                {currencySymbol(invoice.currency)}{totalPaid.toLocaleString()}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-[#002D4A] border border-[#007EA7] border-opacity-20 rounded-lg p-4 space-y-3">
              {error && (
                <div className="p-3 bg-red-900 bg-opacity-20 border border-red-500 border-opacity-50 text-red-200 text-sm rounded">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-[#F5F5F5] text-sm mb-1">Amount</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full px-3 py-2 bg-[#001829] border border-[#007EA7] border-opacity-40 rounded text-[#F5F5F5] focus:outline-none focus:border-[#007EA7]"
                  placeholder="0.00"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#F5F5F5] text-sm mb-1">Method</label>
                  <select
                    value={form.method}
                    onChange={(e) => setForm({ ...form, method: e.target.value })}
                    className="w-full px-3 py-2 bg-[#001829] border border-[#007EA7] border-opacity-40 rounded text-[#F5F5F5] focus:outline-none focus:border-[#007EA7]"
                  >
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="cash">Cash</option>
                    <option value="card">Card</option>
                    <option value="cheque">Cheque</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#F5F5F5] text-sm mb-1">Payment Date</label>
                  <input
                    type="date"
                    value={form.paid_at}
                    onChange={(e) => setForm({ ...form, paid_at: e.target.value })}
                    className="w-full px-3 py-2 bg-[#001829] border border-[#007EA7] border-opacity-40 rounded text-[#F5F5F5] focus:outline-none focus:border-[#007EA7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#F5F5F5] text-sm mb-1">Reference</label>
                <input
                  type="text"
                  value={form.reference}
                  onChange={(e) => setForm({ ...form, reference: e.target.value })}
                  className="w-full px-3 py-2 bg-[#001829] border border-[#007EA7] border-opacity-40 rounded text-[#F5F5F5] focus:outline-none focus:border-[#007EA7]"
                  placeholder="Transaction ID / bank ref"
                />
              </div>

              <div>
                <label className="block text-[#F5F5F5] text-sm mb-1">Note (optional)</label>
                <textarea
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 bg-[#001829] border border-[#007EA7] border-opacity-40 rounded text-[#F5F5F5] focus:outline-none focus:border-[#007EA7]"
                  placeholder="Any extra context"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-[#F5F5F5] font-semibold py-2 rounded transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-[#007EA7] hover:bg-[#0096D6] disabled:opacity-50 text-[#001829] font-semibold py-2 rounded transition"
                >
                  {saving ? 'Saving...' : 'Record Payment'}
                </button>
              </div>
            </form>
          </div>

          <div className="bg-[#002D4A] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#F5F5F5] font-semibold">Payment History</h3>
              <p className="text-sm text-[#BFC7CE]">
                {payments.length} entr{payments.length === 1 ? 'y' : 'ies'}
              </p>
            </div>

            {loading ? (
              <p className="text-[#BFC7CE] text-sm">Loading payments...</p>
            ) : payments.length === 0 ? (
              <p className="text-[#BFC7CE] text-sm">No payments recorded yet.</p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {payments.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between bg-[#001829] border border-[#007EA7] border-opacity-10 rounded px-3 py-2"
                  >
                    <div>
                      <p className="text-[#F5F5F5] font-semibold text-sm">
                        {currencySymbol(invoice.currency)}{p.amount.toLocaleString()} · {p.method?.replace('_', ' ')}
                      </p>
                      <p className="text-[#BFC7CE] text-xs">
                        {new Date(p.paid_at).toLocaleDateString()} {p.reference ? ` · ${p.reference}` : ''}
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
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
