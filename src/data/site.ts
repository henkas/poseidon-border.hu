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
    memoriam: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    lines: string[];
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
  };
  current: {
    title: string;
    availabilityLabel: string;
    availabilityText: string;
    noteLabel: string;
    noteText: string;
  };
  dogs: {
    eyebrow: string;
    title: string;
    intro: string;
    viewLabel: string;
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
      sex: "szuka",
      status: "Aktív fiatal kutya",
      details: [
        "A kennel fiatal generációja, Wicca és Bandi utódja.",
        "Red merle tricolor szuka, a sportos és családias mindennapok része."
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
      sex: "szuka",
      status: "Tenyészszemle, agility kezdő, terelő ösztönpróba",
      details: [
        "A jelenlegi kennelmunka központi kutyája és Nyra édesanyja.",
        "Agilityben és ösztönpróbán is dolgozó, tenyésztésben fontos szuka."
      ],
      image: "/images/site/image11.jpg"
    },
    {
      id: "thorin",
      callName: "Thorin",
      fullName: 'Wonderfull Dream Elrond "Thorin"',
      birthDate: "2015. 10. 13.",
      color: "Red tricolor",
      sex: "kan",
      status: "Fedezőkan, tenyészszemle, Agility A1, terelő ösztönpróba",
      details: [
        "A kennel meghatározó kanja, erős sportos háttérrel.",
        "Agility és terelő ösztönpróba eredményekkel, kiegyensúlyozott karakterrel."
      ],
      image: "/images/site/image12.jpg"
    },
    {
      id: "ginny",
      callName: "Ginny",
      fullName: 'Blessed Borders Moment of Choice "Ginny"',
      birthDate: "2012. 09. 03.",
      color: "Tricolor",
      sex: "szuka",
      status: "Veterán, Agility A2",
      details: [
        "Wicca édesanyja, a kennel történetének fontos veteránja.",
        "Tapasztalt, stabil szuka, aki agilityben is dolgozott."
      ],
      image: "/images/site/image13.jpg"
    },
    {
      id: "liana",
      callName: "Liana",
      fullName: 'Poseidon Elfmagic Zhyliana "Liana"',
      birthDate: "2011. 05. 22.",
      color: "Fekete-fehér",
      sex: "szuka",
      status: "Veterán, Agility A2",
      details: [
        "Régi társ és meghatározó része a Poseidon Elfmagic történetnek.",
        "Veterán szuka, aki az agilitys mindennapok egyik emlékezetes szereplője."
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
      sex: "female",
      status: "Active young dog",
      details: [
        "Part of the kennel's younger generation, from Wicca and Bandi.",
        "A red merle tricolor female living an active sport and family life."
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
      sex: "female",
      status: "Breeding exam, agility beginner, herding instinct test",
      details: [
        "A central dog in the current kennel work and Nyra's mother.",
        "An important breeding female with agility and instinct test experience."
      ],
      image: "/images/site/image11.jpg"
    },
    {
      id: "thorin",
      callName: "Thorin",
      fullName: 'Wonderfull Dream Elrond "Thorin"',
      birthDate: "2015. 10. 13.",
      color: "Red tricolor",
      sex: "male",
      status: "Stud dog, breeding exam, Agility A1, herding instinct test",
      details: [
        "An important male in the kennel with a strong sport background.",
        "Balanced in temperament, with work in agility and herding instinct."
      ],
      image: "/images/site/image12.jpg"
    },
    {
      id: "ginny",
      callName: "Ginny",
      fullName: 'Blessed Borders Moment of Choice "Ginny"',
      birthDate: "2012. 09. 03.",
      color: "Tricolor",
      sex: "female",
      status: "Veteran, Agility A2",
      details: [
        "Wicca's mother and an important veteran in the kennel story.",
        "A steady, experienced female with a long agility background."
      ],
      image: "/images/site/image13.jpg"
    },
    {
      id: "liana",
      callName: "Liana",
      fullName: 'Poseidon Elfmagic Zhyliana "Liana"',
      birthDate: "2011. 05. 22.",
      color: "Black and white",
      sex: "female",
      status: "Veteran, Agility A2",
      details: [
        "A long-time companion and a defining part of the Poseidon Elfmagic story.",
        "A veteran female remembered for years of agility-filled everyday life."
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
    { name: 'Poseidon Blue Princess Tiara "Tiara"', lived: "Lived: 2007. 04. 25. - 2020. 12. 06." },
    { name: 'Poseidon Nichelle "Neon"', lived: "Lived: 2003. 11. 05. - 2020. 06. 30." },
    { name: 'Poseidon X-Press Yourself "Gyll"', lived: "Lived: 2010. 02. 22. - 2020. 06. 25." },
    { name: 'Mawlch Goss "Griff"', lived: "Lived: 2002. 05. 25. - 2016. 03. 04." },
    { name: 'Charlie Brown at Real Pearl "Magic"', lived: "Lived: 2000. 04. 21. - 2014." },
    { name: 'Poseidon Barcelona "Joy"', lived: "Lived: 2000. 01. 22. - 2010." },
    { name: 'Borderguard Bon-Bon "Bon-Bon"', lived: "Lived: 1998. 03. 29. - 2010." }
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
      title: "Poseidon Elfmagic Kennel",
      description: "Sport Border Collie kennel Magyarországon, több mint 30 év tapasztalattal, agility szemlélettel és családias kutyás élettel."
    },
    nav: {
      about: "Rólunk",
      dogs: "Kutyáim",
      memoriam: "In Memoriam",
      contact: "Kapcsolat"
    },
    hero: {
      eyebrow: "Sport Border Collie kennel",
      title: "Több mint 30 év border collie-val, agilityvel és közös élettel.",
      intro: "A Poseidon Elfmagic Kennel Fejes Zsuzsanna sportos, családias border collie kennelje.",
      lines: [
        "Debrecen, Balatonszárszó, Ajka. Hosszú évek, fantasztikus és felejthetetlen kutyák.",
        "Kutyás csapat, barátságok, sporttársak, agility versenyek, bírálatok, edzések és bemutatók.",
        "A kutyákkal élni nem hobbi, hanem életforma."
      ],
      primaryCta: "Ismerd meg a kutyákat",
      secondaryCta: "Kapcsolat",
      stats: [
        { value: "30+", label: "év tapasztalat" },
        { value: "5", label: "aktív kutya" },
        { value: "7", label: "emlékeinkben" }
      ]
    },
    current: {
      title: "Aktuális",
      availabilityLabel: "Elérhetőség",
      availabilityText: "Jelenleg nincs elvihető kiskutyánk.",
      noteLabel: "Fókusz",
      noteText: "A weboldal jelenleg a kennelről, a kutyákról és a kapcsolatfelvételről szól. Kölyök információk később kerülnek vissza."
    },
    dogs: {
      eyebrow: "A kennel kutyái",
      title: "Aktív és veterán társak",
      intro: "Az oldal jelenleg az elérhető fő információkat gyűjti össze a Poseidon Elfmagic kutyáiról.",
      viewLabel: "Profil"
    },
    memoriam: {
      eyebrow: "Emlékeinkben",
      title: "Azok a kutyák, akik örökre velünk maradnak",
      intro: "Ők mindannyian részei a kennel történetének, a sportnak és a mindennapoknak."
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
    footer: "Poseidon Elfmagic Kennel © 2022. Minden jog fenntartva."
  },
  en: {
    locale: "en",
    meta: {
      title: "Poseidon Elfmagic Kennel",
      description: "A Hungarian sport Border Collie kennel with 30+ years of experience, agility roots, and a warm everyday life with dogs."
    },
    nav: {
      about: "About",
      dogs: "Dogs",
      memoriam: "In Memoriam",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Sport Border Collie kennel",
      title: "More than 30 years with Border Collies, agility, and life built around dogs.",
      intro: "Poseidon Elfmagic Kennel is Fejes Zsuzsanna's Hungarian Border Collie sport kennel.",
      lines: [
        "Debrecen, Balatonszarszo, Ajka. Decades of unforgettable dogs and a life shaped by them.",
        "A dog team, friendships, sports partners, agility competitions, judging, training sessions, and demonstrations.",
        "Living with dogs is not a hobby here. It is a way of life."
      ],
      primaryCta: "Meet the dogs",
      secondaryCta: "Contact",
      stats: [
        { value: "30+", label: "years of experience" },
        { value: "5", label: "active dogs" },
        { value: "7", label: "remembered dogs" }
      ]
    },
    current: {
      title: "Current",
      availabilityLabel: "Availability",
      availabilityText: "There are currently no puppies available.",
      noteLabel: "Focus",
      noteText: "This website currently focuses on the kennel, the dogs, and contact details. Puppy information will return later."
    },
    dogs: {
      eyebrow: "The kennel dogs",
      title: "Active and veteran companions",
      intro: "This page currently brings together the main available information about the Poseidon Elfmagic dogs.",
      viewLabel: "Profile"
    },
    memoriam: {
      eyebrow: "In memoriam",
      title: "The dogs who remain with us forever",
      intro: "Each of them is part of the kennel story, the sport, and everyday life."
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
    footer: "Poseidon Elfmagic Kennel © 2022. All rights reserved."
  }
};
