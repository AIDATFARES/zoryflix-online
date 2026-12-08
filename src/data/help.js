/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Zoryflix – Getting Started with the Best IPTV Subscription',
    metaDescription: 'Zoryflix getting started: the best IPTV subscription explained from first order to Xtream or M3U login and the EPG guide, with 50,000+ channels to open.',
    intro: 'Everything for day one, from picking a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'A team member answers in the chat, confirms the price and how to pay, and then activates your line. The website never charges you itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'You receive one of three login types. **Xtream Codes** is a server address plus a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you key into a MAG box.',
          'Xtream Codes is normally the smoothest, because the app loads channel groups, the TV guide and the VOD library in one go. An M3U link is the easy fallback for desktop players like VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide, the grid that shows what is on now and next for each channel. Zoryflix includes it, and it shows in every app that can read guide data.',
          'The grid can take a few minutes to fill after the first sign-in. If it stays blank, use the refresh option in the player settings, or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Zoryflix plays in player apps made by other companies. The best one depends on your device, so the team names one that currently works well on your model.',
          'Install it, then follow the [guide for your device](/installation/). The player may sit on several devices; your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Type the login exactly as it was sent. It is case-sensitive, and a trailing space triggers an error. The first sync fetches the channel list and the guide, which takes a minute or two.',
          'When it is done, add the channels you watch most to your favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels to test. It opens WhatsApp with your answers ready.',
          'The team sends the trial login in the chat. It costs nothing, and you only choose a plan if you liked it. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Zoryflix – IPTV Troubleshooting: Buffering & Login Fixes',
    metaDescription: 'Zoryflix troubleshooting: quick fixes for buffering, a refused login, a blank TV guide, one dead channel or a crashing app, backed by 24/7 WhatsApp support.',
    intro: 'Fast fixes for the problems we hear about most. If none works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable in place of Wi-Fi. Pause big downloads, game updates and other streams in the house.',
          'Also check that you are inside your plan’s screen count, since a phone or second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) goes through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Retype the details by hand. Look for capital letters, a zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is blank',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up storage. On a Firestick, a full stick is the usual reason.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Zoryflix – Billing Help: Renewals, Screens & 5-Day Refunds',
    metaDescription: 'Zoryflix billing help for the best IPTV subscription value: renewals, extra screens and the 5-day refund window, with plans from $35 and no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot resolve it within 5 days of purchase, you may request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
