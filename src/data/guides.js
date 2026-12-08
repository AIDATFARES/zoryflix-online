import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the Zoryflix team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your Zoryflix details',
  body: 'Use the [login type](/support/getting-started/#login-types) the team sent: Xtream Codes (server address, username, password) or an M3U link. Enter each value by hand and slowly. Logins are case-sensitive, and a stray space after the password is the usual cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then star your favourites',
  body: 'The first sign-in downloads the channel list and the TV guide, which can take a minute or two. Once it ends, open a group, start a channel and mark the ones you watch most as favourites.',
};

const sharedRequirements = [
  'A running Zoryflix plan or free trial, and the login the team sent over WhatsApp',
  'A stable internet line (on a TV, a network cable is steadier than Wi-Fi)',
  'A bit of free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says the login is wrong',
    a: 'Type the details rather than pasting them. Check capital letters, a zero typed as the letter O, and make sure a server address starts with “http://” and ends with its port. Still failing? Send a screenshot via the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or pause',
    a: 'Restart the device and the router, use a cable where you can and pause big downloads elsewhere on the network. Also confirm you stay within the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists each step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can arrive a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick gives almost any HDMI television a Zoryflix screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen, highlight Find and pick Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button turns into Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Open Settings → Applications → Manage Installed Applications, select the player, then choose Clear cache and Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the typical cause, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield fetch their players from Google Play. After sign-in, Zoryflix feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV models, start the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player the team recommended (see [getting started](/support/getting-started/#choosing-a-player)), select Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its start screen', a: 'Go to Settings → Apps, pick the player and clear its cache and data. Restart via Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer many IPTV players in their store. Some apps take the Zoryflix login directly on the TV, others show a device code you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to search for the player the team named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, open the player’s website on a phone or computer, enter the code and add your Zoryflix M3U link or Xtream details. Other apps let you sign in on the TV itself. You can also send the code to the [Zoryflix team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for another app that runs on your set, or connect a [Firestick](/installation/firestick/) to an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player there and Zoryflix plays on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Enter the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we named, select Install and start it from the home bar when it is ready.' },
      { title: 'Register the TV or log in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your Zoryflix playlist. If not, enter the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wire is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Zoryflix runs in an App Store player that you steer with the Siri Remote, which makes a tidy living-room setup. Guides for other devices are in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen open the App Store and pick Search.' },
      { title: 'Get the player', body: 'Find the player we suggested, select Get and open it once the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads Zoryflix from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) for you to type into the settings.',
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address on the sticker under the box (it normally begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to Zoryflix [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, choose Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “Zoryflix”, type the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The Zoryflix channel list loads while it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Zoryflix goes where you go on iPhone and iPad: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV uses plenty, and the [buffering guide](/blog/fix-iptv-buffering/) has tips to reduce it.' },
    ],
  },
  android: {
    intro: 'Google Play carries many IPTV players for Android phones and tablets, so Zoryflix goes wherever you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or open the playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, pick Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Zoryflix in a native Mac App Store player or open the playlist in VLC, just as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Zoryflix login. In VLC, pick File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need your approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `Zoryflix on ${d.name}: install guide`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which app should I use on ${d.short}?`,
          a: 'Apps change often, so the [Zoryflix team](/contact/) names one that works well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Will one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
