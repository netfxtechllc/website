// Central site configuration. Everything a deploy might need to change lives here.

export const SITE = {
  name: 'NetFX Tech',
  legalName: 'NetFX Tech, LLC',
  tagline: 'The MSP that runs your ERP and infrastructure like a product, not a ticket queue.',
  email: 'support@netfxtech.com',
  phone: '(949) 413-6641',
  phoneHref: 'tel:+19494136641',
  city: 'Irvine',
  region: 'CA',
  responseCommitment: 'We reply within one business hour, 7am–6pm Pacific.',
} as const;

// Where the contact form POSTs (JSON body: { name, company, message, email }).
// Point this at your own backend, or an n8n Webhook node:
//   1. In n8n, add a Webhook node (method POST, respond "When Last Node Finishes").
//   2. Paste its production URL here, e.g. 'https://n8n.netfxtech.com/webhook/site-contact'.
export const FORM_ENDPOINT = 'https://example.netfxtech.com/contact';

export const NAV = [
  { label: 'Services', href: '/services/' },
  { label: 'How we work', href: '/how-we-work/' },
  { label: 'Results', href: '/case-studies/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;
