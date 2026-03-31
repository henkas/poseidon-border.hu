export type Locale = "hu" | "en";

export type Dog = {
  id: string;
  callName: string;
  fullName: string;
  parent?: string;
  birthDate: string;
  color: string;
  sex: string;
  status: string;
  details: string[];
  image: string;
};

export type MemoriamDog = {
  name: string;
  lived: string;
};

type SiteCopy = {
  locale: Locale;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    dogs: string;
    myDogs: string;
    memoriam: string;
    contact: string;
  };
  languageLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    lines: string[];
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
    badgeTitle: string;
    badgeText: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    highlights: string[];
  };
  dogs: {
    eyebrow: string;
    title: string;
    intro: string;
    birthLabel: string;
    colorLabel: string;
    sexLabel: string;
    statusLabel: string;
    parentLabel: string;
  };
  myDogs: {
    eyebrow: string;
    title: string;
    intro: string;
    status: string;
  };
  memoriam: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    role: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    socialsLabel: string;
    address: string;
  };
  footer: string;
};

export const dogs: Record<Locale, Dog[]> = {
  hu: [
    {
      id: "nyra",
      callName: "Nyra",
      fullName: 'Poseidon Elfmagic Nairobi-Nyra "Nyra"',
      parent: 'Poseidon Elfmagic Liweca "Wicca" & Bariguard Bound Energie "Bandi"',
      birthDate: "2022. 04. 30.",
      color: "Red merle tricolor",
      sex: "Szuka",
      status: "Aktív fiatal kutya",
      details: [
        "A kennel fiatal generációja, Wicca és Bandi utódja.",
        "Sportos, figyelmes és a mindennapi kutyás élet része."
      ],
      image: "/images/site/image10.jpg"
    },
    {
      id: "wicca",
      callName: "Wicca",
      fullName: 'Poseidon Elfmagic Liweca "Wicca"',
      parent: 'Blessed Borders Moment of Choice "Ginny" & Elrond Wonderfull Dream "Thorin"',
      birthDate: "2019. 05. 14.",
      color: "Red tricolor",
      sex: "Szuka",
      status: "Tenyészszemle, agility kezdő, terelő ösztönpróba",
      details: [
        "A jelenlegi kennelmunka egyik központi kutyája és Nyra édesanyja.",
        "Fontos tenyészszuka, aki az agility és az ösztönmunka világában is jelen van."
      ],
      image: "/images/site/image11.jpg"
    },
    {
      id: "thorin",
      callName: "Thorin",
      fullName: 'Wonderfull Dream Elrond "Thorin"',
      birthDate: "2015. 10. 13.",
      color: "Red tricolor",
      sex: "Kan",
      status: "Fedezőkan, tenyészszemle, Agility A1, terelő ösztönpróba",
      details: [
        "A kennel meghatározó kanja, erős sportos háttérrel.",
        "Kiegyensúlyozott karakter, agility és terelő ösztönpróba tapasztalattal."
      ],
      image: "/images/site/image12.jpg"
    },
    {
      id: "ginny",
      callName: "Ginny",
      fullName: 'Blessed Borders Moment of Choice "Ginny"',
      birthDate: "2012. 09. 03.",
      color: "Tricolor",
      sex: "Szuka",
      status: "Veterán, Agility A2",
      details: [
        "Wicca édesanyja, a kennel történetének fontos veteránja.",
        "Tapasztalt, stabil kutya, hosszú agilitys múlttal."
      ],
      image: "/images/site/image13.jpg"
    },
    {
      id: "liana",
      callName: "Liana",
      fullName: 'Poseidon Elfmagic Zhyliana "Liana"',
      birthDate: "2011. 05. 22.",
      color: "Fekete-fehér",
      sex: "Szuka",
      status: "Veterán, Agility A2",
      details: [
        "Régi társ és meghatározó része a Poseidon Elfmagic történetnek.",
        "A kennel életének emlékezetes, szeretett szereplője."
      ],
      image: "/images/site/image14.jpg"
    }
  ],
  en: [
    {
      id: "nyra",
      callName: "Nyra",
      fullName: 'Poseidon Elfmagic Nairobi-Nyra "Nyra"',
      parent: 'Poseidon Elfmagic Liweca "Wicca" & Bariguard Bound Energie "Bandi"',
      birthDate: "2022. 04. 30.",
      color: "Red merle tricolor",
      sex: "Female",
      status: "Active young dog",
      details: [
        "Part of the younger kennel generation, out of Wicca and Bandi.",
        "Sporty, attentive, and fully part of everyday life with the dogs."
      ],
      image: "/images/site/image10.jpg"
    },
    {
      id: "wicca",
      callName: "Wicca",
      fullName: 'Poseidon Elfmagic Liweca "Wicca"',
      parent: 'Blessed Borders Moment of Choice "Ginny" & Elrond Wonderfull Dream "Thorin"',
      birthDate: "2019. 05. 14.",
      color: "Red tricolor",
      sex: "Female",
      status: "Breeding exam, agility beginner, herding instinct test",
      details: [
        "One of the central dogs in the kennel today and Nyra's mother.",
        "An important breeding female with experience in agility and instinct work."
      ],
      image: "/images/site/image11.jpg"
    },
    {
      id: "thorin",
      callName: "Thorin",
      fullName: 'Wonderfull Dream Elrond "Thorin"',
      birthDate: "2015. 10. 13.",
      color: "Red tricolor",
      sex: "Male",
      status: "Stud dog, breeding exam, Agility A1, herding instinct test",
      details: [
        "A defining male in the kennel with a strong sport background.",
        "Balanced temperament with experience in agility and herding instinct work."
      ],
      image: "/images/site/image12.jpg"
    },
    {
      id: "ginny",
      callName: "Ginny",
      fullName: 'Blessed Borders Moment of Choice "Ginny"',
      birthDate: "2012. 09. 03.",
      color: "Tricolor",
      sex: "Female",
      status: "Veteran, Agility A2",
      details: [
        "Wicca's mother and an important veteran in the kennel story.",
        "Steady and experienced, with a long agility background."
      ],
      image: "/images/site/image13.jpg"
    },
    {
      id: "liana",
      callName: "Liana",
      fullName: 'Poseidon Elfmagic Zhyliana "Liana"',
      birthDate: "2011. 05. 22.",
      color: "Black and white",
      sex: "Female",
      status: "Veteran, Agility A2",
      details: [
        "A long-time companion and a defining part of the Poseidon Elfmagic story.",
        "One of the kennel's memorable and much-loved veterans."
      ],
      image: "/images/site/image14.jpg"
    }
  ]
};

export const memoriam: Record<Locale, MemoriamDog[]> = {
  hu: [
    { name: 'Poseidon Blue Princess Tiara "Tiara"', lived: "2007. 04. 25. - 2020. 12. 06." },
    { name: 'Poseidon Nichelle "Neon"', lived: "2003. 11. 05. - 2020. 06. 30." },
    { name: 'Poseidon X-Press Yourself "Gyll"', lived: "2010. 02. 22. - 2020. 06. 25." },
    { name: 'Mawlch Goss "Griff"', lived: "2002. 05. 25. - 2016. 03. 04." },
    { name: 'Charlie Brown at Real Pearl "Magic"', lived: "2000. 04. 21. - 2014." },
    { name: 'Poseidon Barcelona "Joy"', lived: "2000. 01. 22. - 2010." },
    { name: 'Borderguard Bon-Bon "Bon-Bon"', lived: "1998. 03. 29. - 2010." }
  ],
  en: [
    { name: 'Poseidon Blue Princess Tiara "Tiara"', lived: "2007. 04. 25. - 2020. 12. 06." },
    { name: 'Poseidon Nichelle "Neon"', lived: "2003. 11. 05. - 2020. 06. 30." },
    { name: 'Poseidon X-Press Yourself "Gyll"', lived: "2010. 02. 22. - 2020. 06. 25." },
    { name: 'Mawlch Goss "Griff"', lived: "2002. 05. 25. - 2016. 03. 04." },
    { name: 'Charlie Brown at Real Pearl "Magic"', lived: "2000. 04. 21. - 2014." },
    { name: 'Poseidon Barcelona "Joy"', lived: "2000. 01. 22. - 2010." },
    { name: 'Borderguard Bon-Bon "Bon-Bon"', lived: "1998. 03. 29. - 2010." }
  ]
};

export const socials = {
  facebook: "https://www.facebook.com/PoseidonKennelAgilityDogs/",
  instagram: "https://www.instagram.com/poseidonelfmagic?igsh=M3V5dnM0ZnNoNHBh&utm_source=qr",
  tiktok: "https://www.tiktok.com/@poseidonelfmagic?_t=ZN-8tYlitZ2GCk&_r=1"
};

export const siteCopy: Record<Locale, SiteCopy> = {
  hu: {
    locale: "hu",
    meta: {
      title: "Poseidon Border Collie | Poseidon Elfmagic Kennel",
      description:
        "Modern border collie kennel weboldal magyarul és angolul, több mint 30 év sportos és családias kutyás tapasztalattal."
    },
    nav: {
      about: "Rólunk",
      dogs: "Kutyáink",
      myDogs: "Mydogs",
      memoriam: "In memoriam",
      contact: "Kapcsolat"
    },
    languageLabel: "Nyelv",
    hero: {
      eyebrow: "Poseidon Border Collie",
      title: "Sportos border collie kennel meleg, emberközeli hangulattal.",
      intro:
        "A Poseidon Elfmagic Kennel Fejes Zsuzsanna több évtizedes border collie, agility és tenyésztői tapasztalatára épül.",
      lines: [
        "Debrecen, Balatonszárszó, Ajka. Sok év, sok fantasztikus és felejthetetlen kutya.",
        "Kutyás csapat, barátságok, sporttársak, agility versenyek, bírálatok, edzések és bemutatók.",
        "A kutyákkal élni itt nem hobbi, hanem életforma."
      ],
      primaryCta: "Kutyák megismerése",
      secondaryCta: "Kapcsolat",
      stats: [
        { value: "30+", label: "év tapasztalat" },
        { value: "5", label: "bemutatott kutya" },
        { value: "7", label: "emlékezett társ" }
      ],
      badgeTitle: "Jelenlegi fókusz",
      badgeText: "Kölykök most nincsenek, az oldal a kennelről és a kutyákról szól."
    },
    about: {
      eyebrow: "Rólunk",
      title: "Agility, tenyésztés és mindennapi élet a kutyákkal",
      intro:
        "A kennel története sportból, közös munkából és hosszú ember-kutya kapcsolatokból áll össze.",
      highlights: [
        "Több mint harminc év border collie-val és kutyás közösséggel.",
        "FCI agility bírói, edzői és tenyésztői háttér.",
        "A megbízható családi természet és a sportos munkakedv egyszerre fontos."
      ]
    },
    dogs: {
      eyebrow: "Kutyáink",
      title: "Aktív és veterán társak",
      intro:
        "Az oldalon jelenleg a legfontosabb bemutatkozó információk érhetők el a Poseidon Elfmagic kutyáiról.",
      birthLabel: "Születés",
      colorLabel: "Szín",
      sexLabel: "Nem",
      statusLabel: "Státusz",
      parentLabel: "Szülők"
    },
    myDogs: {
      eyebrow: "Mydogs",
      title: "A részletes profilok hamarosan visszatérnek",
      intro:
        "A korábbi külön mydogs felület jelenleg nem elérhető, ezért itt most csak egy rövid összefoglaló látható.",
      status: "A részletes oldalak, fotók és eredmények később kerülnek vissza ezen a domainen."
    },
    memoriam: {
      eyebrow: "Emlékeinkben",
      title: "Akik örökre velünk maradnak",
      intro: "Minden kutya része marad a kennel történetének, a sportnak és a közös emlékeknek."
    },
    contact: {
      eyebrow: "Kapcsolat",
      title: "Lépj velünk kapcsolatba",
      intro: "Tenyésztéssel, agilityvel vagy a kennel életével kapcsolatban itt érsz el minket.",
      role: "Border Collie tenyésztő | FCI Agility bíró | Agility kiképző",
      addressLabel: "Cím",
      phoneLabel: "Telefonszám",
      emailLabel: "E-mail",
      socialsLabel: "Közösségi oldalak",
      address: "8400 Ajka, Magyarország"
    },
    footer: "Poseidon Elfmagic Kennel. Minden jog fenntartva."
  },
  en: {
    locale: "en",
    meta: {
      title: "Poseidon Border Collie | Poseidon Elfmagic Kennel",
      description:
        "A warm bilingual Border Collie kennel website from Hungary, built around 30+ years of dogs, agility, and kennel life."
    },
    nav: {
      about: "About",
      dogs: "Dogs",
      myDogs: "Mydogs",
      memoriam: "In memoriam",
      contact: "Contact"
    },
    languageLabel: "Language",
    hero: {
      eyebrow: "Poseidon Border Collie",
      title: "A sport Border Collie kennel with a warm, dog-first atmosphere.",
      intro:
        "Poseidon Elfmagic Kennel is built on Fejes Zsuzsanna's decades of Border Collies, agility work, and breeding experience.",
      lines: [
        "Debrecen, Balatonszarszo, Ajka. Many years and many unforgettable dogs.",
        "A dog team, friendships, sport partners, agility competitions, judging, training sessions, and demonstrations.",
        "Living with dogs here is not a hobby. It is a way of life."
      ],
      primaryCta: "Meet the dogs",
      secondaryCta: "Contact",
      stats: [
        { value: "30+", label: "years of experience" },
        { value: "5", label: "featured dogs" },
        { value: "7", label: "remembered companions" }
      ],
      badgeTitle: "Current focus",
      badgeText: "There are no puppies now. This site currently focuses on the kennel and the dogs."
    },
    about: {
      eyebrow: "About",
      title: "Agility, breeding, and everyday life with the dogs",
      intro: "The kennel story is shaped by sport, shared work, and long human-dog relationships.",
      highlights: [
        "More than thirty years with Border Collies and the dog community.",
        "Background in FCI agility judging, training, and breeding.",
        "Family temperament and sporting drive matter equally."
      ]
    },
    dogs: {
      eyebrow: "Dogs",
      title: "Active and veteran companions",
      intro: "This page currently gathers the key introductory information about the Poseidon Elfmagic dogs.",
      birthLabel: "Date of birth",
      colorLabel: "Color",
      sexLabel: "Sex",
      statusLabel: "Status",
      parentLabel: "Parents"
    },
    myDogs: {
      eyebrow: "Mydogs",
      title: "Detailed profiles will return soon",
      intro:
        "The older standalone mydogs area is currently offline, so this site only shows a concise summary for now.",
      status: "The full profile pages, photos, and results will return later on this domain."
    },
    memoriam: {
      eyebrow: "In memoriam",
      title: "The dogs who remain with us forever",
      intro: "Each of them stays part of the kennel story, the sport, and the shared memories."
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in touch",
      intro: "For breeding, agility, or kennel-related questions, this is the best place to reach out.",
      role: "Border Collie breeder | FCI Agility judge | Agility trainer",
      addressLabel: "Address",
      phoneLabel: "Phone",
      emailLabel: "Email",
      socialsLabel: "Social links",
      address: "8400 Ajka, Hungary"
    },
    footer: "Poseidon Elfmagic Kennel. All rights reserved."
  }
};
