# Lead tracking

| Event | Meaning |
| --- | --- |
| `page_view`, `service_view` | Public page visit and visit to an eligible service page |
| `phone_click`, `whatsapp_click` | Visitor followed a direct telephone or WhatsApp link |
| `quote_open` | Visitor opened an Imprint quotation page via a link |
| `product_enquiry_started` | Visitor submitted a valid product configuration to start a quote |
| `artwork_selected` | Visitor selected artwork in their browser |
| `quote_whatsapp_handoff`, `contact_whatsapp_handoff` | Visitor submitted a valid form and the site requested opening a WhatsApp draft |

GTM uses the same names prefixed with `pelinks_`. Avoid sending names, numbers, form fields, file identifiers, order references or WhatsApp message URLs. A handoff can be recorded even when the user abandons the draft. An artwork selection confirms intent only.

Count received, qualified and won leads from business records. Give each enquiry an internal record with date, division, broad source when known, qualification outcome and revenue when closed. Use aggregate reporting and permission-controlled business systems. If reliable delivery later becomes available through an authorised CRM or first-party form endpoint, record actual successful delivery only after that system acknowledges it.

Weekly funnel: organic landings → enquiry handoffs → enquiries received → qualified leads → quotes → closed revenue. Report tap-to-call and WhatsApp as engagement signals. Where attribution cannot be resolved from consented reporting or the sales record, use Unknown.
