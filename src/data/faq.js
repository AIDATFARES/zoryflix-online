export const faqCategories = [
  {
    id: 'basics',
    title: 'About Zoryflix',
    items: [
      { q: 'What exactly is Zoryflix?', a: 'Zoryflix is an IPTV subscription: television that arrives through your internet line and plays in an app on your Smart TV, streaming stick, phone or computer. A single login opens 50,000+ live channels and 200,000+ VOD movies and series. Every device has its own [install guide](/installation/).' },
      { q: 'Is it Zoryflix, ZORYFLIX or Zory Flix?', a: 'All three mean the same service. The brand is written Zoryflix, some people type it in capitals or as two words, and others add IPTV, as in Zoryflix IPTV. Whatever you type into Google, you land on this site.' },
      { q: 'What does every plan include?', a: 'Each plan unlocks the whole catalogue: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG guide. Plans only differ in length and in how many screens can play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I still need cable, a dish or an aerial?', a: 'No. You need an internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and line before paying.' },
      { q: 'Where is Zoryflix meant to be watched?', a: 'It is built for homes in the USA, Canada and Europe, and the channel list is collected from all over the world. Living somewhere else? [Ask the team](/contact/) first and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the total price of every plan and its cost per month.' },
      { q: 'What is a screen?', a: 'A screen is one device that is playing right now. The app can sit on as many devices as you like. The plan sets how many may stream together.' },
      { q: 'Is a 2-screen plan better value than two single plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Message us](/contact/) with your current plan and the team explains how to add a screen or extend the term.' },
      { q: 'Does the subscription renew automatically?', a: 'No. This site stores no card details, so nothing is charged on its own. You choose when to renew, in WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch Zoryflix on?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which app do I install?', a: 'That depends on the device. When you order, the team names a player that currently runs well on your model. The [login types article](/support/getting-started/#login-types) explains what each type of app expects.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or away, as long as you stay inside the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is it hard to set up?', a: 'Not at all. You install a player, enter the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can guide you live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG is part of every plan and appears in apps that support it, showing what is on now and next. See the [EPG help article](/support/getting-started/#epg-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How is payment handled?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and switches your line on in WhatsApp. This website never takes a payment itself.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can request a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Troubleshooting',
    items: [
      { q: 'How fast must my internet be?', a: 'Count on about 10 Mbps per Full HD stream and 25 Mbps or more per 4K stream. A network cable beats Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.' },
      { q: 'One channel refuses to load. What now?', a: 'Open two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More tips are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I write to support?', a: 'Whenever you like. People read WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Look at live channels, the TV guide and picture quality on your own device and line. List the channels you care about in the form, and read our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when it ends?', a: 'Nothing is charged. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month on one client connection. A 12-month single-screen line takes 12 credits, and a 3-month two-screen line takes 6.' },
  { q: 'Who sets the prices for my clients?', a: 'You do. Charge what your market accepts and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get a panel?', a: 'Pick a credit pack and send the request in WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first contact. Zoryflix supports you, the reseller, on WhatsApp around the clock, and your clients can use the public [install guides](/installation/).' },
];
