import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Zoryflix”, “we”, “us”)` : 'Zoryflix (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Zoryflix – Terms of Service: Orders, Screens & Household Use',
    metaDescription: 'Zoryflix terms of service for its best IPTV subscription: how an order is confirmed, the screens each plan allows, household use, refunds and support rules.',
    description: 'The rules that apply when you browse this website or take a Zoryflix plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms cover everyone who visits ${domain} and to each subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['Zoryflix is an internet television service. When your order is confirmed we send a login that you enter into a compatible player app made by another company. We do not build, sell or control those apps.', 'The channel and VOD line-up changes over time. If one channel is important to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. How to order and pay', p: ['An order is a WhatsApp message to us, sent directly or prepared by the [pricing page](/pricing/) and the [order form](/order/). The website itself takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan allows a set number of screens to play at once. You can install the player on more devices, but only that many may stream together.', 'Your login belongs to your own household. Sharing it outside your home, reselling it or publishing it online is not allowed, and such lines may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service unlawfully, not to disrupt it, not to record or redistribute streams, and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running well, but your experience also depends on your internet line, your device and third-party apps, which we do not control. We cannot promise uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect content owners’ rights. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, Zoryflix is not liable for indirect or consequential loss linked to using the service. Nothing here removes your legal rights as a consumer.'] },
      { h: '10. Changes', p: ['We may revise these terms. The date at the top of the page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Send questions about these terms to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Zoryflix – Privacy Policy: No Accounts, No Tracking Cookies',
    metaDescription: 'Zoryflix privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and the rights you have.',
    description: 'What this website and the Zoryflix team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and keeps nothing you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run inside your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data such as IP address, browser type and requested pages in order to serve the site securely.'] },
      { h: '3. Cookies and storage', p: ['We use no advertising or analytics cookies. The site sets one session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that changes, we will update this policy and ask for consent where needed.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we can see your number, profile name and messages, which we use to reply, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records stay while they are needed to run the service and meet legal duties, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['We never sell personal data. We share it only with providers required to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy can change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Zoryflix – Refund Policy: 5-Day Window for Technical Faults',
    metaDescription: 'Zoryflix refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, you can ask for a refund. Steps and conditions.',
    description: 'When a Zoryflix subscription can be refunded and how to ask.',
    sections: [
      { h: '1. Check before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels before you pay. A [free trial](/free-trial/) on request removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you can ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, write to us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, for example [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), get solved fast. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds return through the original payment method where possible, and timing depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not restrict any rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Zoryflix – DMCA & Copyright Policy: Notices & Replies',
    metaDescription: 'Zoryflix DMCA and copyright policy: how rights holders file a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Zoryflix, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['Zoryflix respects content owners’ rights and expects its customers to do likewise. We review every copyright notice and act on valid ones, which can mean removing or disabling access to the material concerned.'] },
      { h: '2. Submitting a notice', p: [`Send notices to us via [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice needs to contain:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel in question, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright repeatedly.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Naming them implies no endorsement.'] },
    ],
  },
};
