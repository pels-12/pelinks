import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../../contexts/AuthContext';

export default function QuotationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quote, setQuote] = useState<any>(null);
  const [lineItems, setLineItems] = useState<any[]>([]);
  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuote = async () => {
      setLoading(true);
      try {
        const { data: quoteData, error } = await supabase
          .from('quotes')
          .select('*, clients(*)')
          .eq('id', id)
          .single();

        if (error) throw error;
        setQuote(quoteData);
        setClient(quoteData?.clients);

        const { data: itemsData } = await supabase
          .from('quote_line_items')
          .select('*')
          .eq('quote_id', id)
          .order('order_index');

        setLineItems(itemsData || []);
      } catch (err) {
        console.error('Error loading quote:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, [id]);

  const subtotal = useMemo(
    () => lineItems.reduce((sum, item) => sum + item.quantity * item.unit_price, 0),
    [lineItems]
  );
  const vat = useMemo(() => subtotal * 0.075, [subtotal]);
  const total = useMemo(() => subtotal + vat, [subtotal, vat]);

  if (loading) {
    return (
      <div className="text-center text-[#BFC7CE]">Loading quotation...</div>
    );
  }

  if (!quote) {
    return (
      <div className="text-center text-[#BFC7CE]">Quotation not found.</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-[#F5F5F5]">Quotation</h1>
          <p className="text-[#BFC7CE]">{quote.quote_number}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate(`/internal/quotes/${quote.id}/pdf`)}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded"
          >
            📄 PDF
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate(`/internal/invoices/new?quoteId=${quote.id}`)}
            className="bg-[#007EA7] hover:bg-[#0096D6] text-[#001829] font-semibold px-4 py-2 rounded"
          >
            💰 Convert to Invoice
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate('/internal/quotes')}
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
          <p className="text-[#BFC7CE] text-sm">Date: {new Date(quote.date).toLocaleDateString()}</p>
          <p className="text-[#BFC7CE] text-sm">Valid Until: {quote.valid_until ? new Date(quote.valid_until).toLocaleDateString() : 'N/A'}</p>
          <p className="text-[#BFC7CE] text-sm">Job Order: {quote.job_order_number || 'N/A'}</p>
          <p className="text-[#BFC7CE] text-sm capitalize">Status: {quote.status}</p>
          <p className="text-[#BFC7CE] text-sm">Currency: {quote.currency === 'NGN' ? '₦ NGN' : '$ USD'}</p>
        </div>
      </div>

      {quote.scope_of_work && (
        <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
          <h3 className="text-[#F5F5F5] font-semibold mb-2">Scope of Work</h3>
          <p className="text-[#BFC7CE] text-sm whitespace-pre-wrap">{quote.scope_of_work}</p>
        </div>
      )}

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
                <p className="text-[#BFC7CE] text-sm">
                  {quote.currency === 'NGN' ? '₦' : '$'}{item.unit_price.toLocaleString()}
                </p>
                <p className="text-[#007EA7] font-bold text-sm">
                  {quote.currency === 'NGN' ? '₦' : '$'}{(item.quantity * item.unit_price).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4 flex flex-col items-end gap-2">
        <div className="flex justify-between w-full md:w-1/2 text-[#BFC7CE]">
          <span>Subtotal</span>
          <span className="font-semibold">{quote.currency === 'NGN' ? '₦' : '$'}{subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between w-full md:w-1/2 text-[#BFC7CE]">
          <span>VAT (7.5%)</span>
          <span className="font-semibold">{quote.currency === 'NGN' ? '₦' : '$'}{vat.toLocaleString()}</span>
        </div>
        <div className="flex justify-between w-full md:w-1/2 text-[#F5F5F5] text-lg font-bold border-t border-[#007EA7] border-opacity-30 pt-2">
          <span>Grand Total</span>
          <span className="text-[#007EA7]">{quote.currency === 'NGN' ? '₦' : '$'}{total.toLocaleString()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
          <h3 className="text-[#F5F5F5] font-semibold mb-2">Payment Terms</h3>
          <p className="text-[#BFC7CE] text-sm">{quote.payment_terms}</p>
        </div>
        <div className="bg-[#003459] border border-[#007EA7] border-opacity-20 rounded-lg p-4">
          <h3 className="text-[#F5F5F5] font-semibold mb-2">Notes</h3>
          <p className="text-[#BFC7CE] text-sm whitespace-pre-wrap">{quote.notes}</p>
        </div>
      </div>
    </div>
  );
}
