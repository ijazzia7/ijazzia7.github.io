/* YOUR PROJECTS. This is the only file to edit when you add one.

   1. Put the picture in the img folder.
   2. Copy a block below, paste it where it belongs and change the words.

   page: optional, the project's own page. To make one, copy an .html page you like and change the words.
   timeline: shows the project in the noise at the top. Keep these in date order.
       date, note   short words under the name
       picture      a wide .jpg (about 1440 x 500) or a silent .mp4
       link         where "See this project" goes
       focus        optional, 0 to 1: which part to keep when it is cropped (0 left, 1 right)
       focusY       optional, 0 to 1: which part to keep when the strip is short (0 top, 1 bottom)
       zoom         optional, 1.4 shows it bigger and crops more
       from         optional: the second a video starts at
       lift         optional, below 1 brightens a dark picture
   list: adds the project to "More research and models".
       text, picture (about 960 x 480), link, label
       reveal       optional: a second picture that wipes in over the first
       title        optional: 'dark' or 'light' text on a picture that already has room for it

   A project can have both, or only one.
   Websites are in the SITES list at the bottom. */

const PROJECTS = [
  {
    name: 'LSTM ship route prediction', page: 'ship-routes.html',
    timeline: {
      date: 'Sep 2024', note: 'Where will this ship be next?',
      picture: 'img/hero-ship.jpg', link: '#more', focus: 0.5
    },
    list: {
      text: 'An LSTM predicts a ship’s next position from its last 95 AIS points. I wrote a loss that is designed as 90% ordinary error and 10% penalty for straying outside a set area of the map. It was trained on a single day of data, so it’s a proof of the idea, not a record.',
      picture: 'img/tile-ships.jpg',
      link: 'https://github.com/ijazzia7/Predicting-Vessel-Trajectories-Using-LSTM-Networks-Crafting-a-Novel-Cost-Function-for-AIS-Data',
      label: 'Code on GitHub'
    }
  },
  {
    name: 'AI reading companion', page: 'reading-companion.html',
    timeline: {
      date: '2025', note: 'My thesis: a book that talks',
      picture: 'img/hero-reader.jpg', link: '#reader', focus: 0.5, lift: 0.8
    }
  },
  {
    name: 'Flood extent prediction', page: 'flood.html',
    timeline: {
      date: 'Aug 2025', note: 'Research at the University of Peshawar',
      picture: 'img/hero-flood.jpg', link: '#flood', focus: 0.25
    }
  },
  {
    name: 'Comiker', page: 'comiker.html', logo: 'img/logo-comiker.png',
    timeline: {
      date: 'Apr 2026', note: 'One photo becomes a comic',
      picture: 'img/hero-comiker.mp4', link: '#comiker', focus: 0.1
    }
  },
  {
    name: 'AAF', page: 'aaf.html', start: true,                       // the timeline opens on this one
    timeline: {
      date: 'Jul 2026', note: 'My paper on checking generated X-rays',
      picture: 'img/hero-aaf.jpg', link: '#research', focus: 0.5
    }
  },
  {
    name: 'Drawlore', page: 'drawlore.html', logo: 'img/logo-drawlore.png',
    timeline: {
      date: 'Aug 2026', note: 'Videos that draw themselves',
      picture: 'img/hero-drawlore.mp4', link: '#products', zoom: 1.4, focus: 1, focusY: 0.92, from: 3.4
    }
  },
  {
    name: 'ExpressiveGAN', page: 'expressivegan.html',
    list: {
      text: 'A GAN for chest X-rays, guided by a pretrained DenseNet’s activation maps so it learns medically meaningful patterns. Its discriminator gives a verdict and also a heatmap that shows where it looked.',
      picture: 'img/tile-expressive.jpg',
      link: 'https://github.com/ijazzia7/ExpressiveGANs-a-novel-architecture-for-disease-attentive-xray-generation',
      label: 'Code on GitHub'
    }
  },
  {
    name: 'Reading facial expressions', page: 'facial-expressions.html',
    list: {
      text: 'ResNet-50, EfficientNet-B0 and MobileNet-V3, compared across RAF-DB, FER2013 and AffectNet. In one FER2013 run, training accuracy reached 90% while validation stalled near 66%: big models memorising small, simple images.',
      picture: 'img/tile-faces.jpg', title: 'light',
      link: 'https://github.com/ijazzia7/Benchmarking-Modern-CNN-Architectures-for-Multi-Dataset-Facial-Expression-Recognition',
      label: 'Code on GitHub'
    }
  },
  {
    name: 'Colouring logos', page: 'logos.html',
    list: {
      text: 'A pix2pix GAN with a U-Net generator that paints a logo from its outline. I scraped the training logos and built the step that turns each one into an outline. The left half shows what the model is given, the right half what it paints.',
      picture: 'img/tile-logos-outline.jpg', reveal: 'img/tile-logos-colour.jpg', title: 'dark',
      link: 'https://github.com/ijazzia7/pix2pix-GAN-for-logo-colorization',
      label: 'Code on GitHub'
    }
  }
];

/* WHAT I WANT TO RESEARCH NEXT. These three come from the last page of the paper. */
const RESEARCH = [
  { topic: 'Small findings, not just big ones', why: 'My metric was tested on an enlarged heart, which is large and central. I want to know if it still works on small findings near the edge of the lung.' },
  { topic: 'Judging diffusion models', why: 'I tested GANs. Newer generators are mostly diffusion models, and they may fail in different ways.' },
  { topic: 'Metrics that survive a second run', why: 'One training run can make a metric look good. I want to test scores across many separately trained generators before anyone trusts them.' }
];

/* OTHER WEBSITES. Each one is a small card; "View more" opens the details in a popup. */
const SITES = [
  {
    name: 'Eman Welfare Society',
    tag: 'Volunteer work',
    picture: 'img/site-ews.jpg',
    text: [
      'A registered non-profit in Swabi, Khyber Pakhtunkhwa. It helps families with food, healthcare, sewing centres for women, education and flood relief.',
      'I designed and built the whole site for free, as my contribution to their work. It’s a custom WordPress theme with programmes, governance and a newsroom.'
    ],
    link: 'https://ews.org.pk/'
  },
  {
    name: 'Innovation for Sustainable Development',
    tag: 'NGO website',
    picture: 'img/site-isd.jpg',
    text: [
      'A Peshawar NGO, founded in 2017, that works on water and sanitation, climate resilience, gender, education and health.',
      'I built it as a custom WordPress theme, with sections for projects, partners, publications and news.'
    ],
    link: 'https://isd.org.pk/'
  }
];
