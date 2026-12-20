export const SITE = {
  name: "Ruchi Blackpool",
  shortName: "Ruchi",
  tagline: "British Bangladeshi & Indian Cuisine",
  heroSubtitle: "Quality Food Delivered To Your Door in Blackpool",
  heroDescription:
    "A family-run takeaway on Squires Gate Lane, Blackpool. Crafted fresh daily by Chef Akbar and his team with regional recipes from across Bangladesh and the Indian sub-continent.",
  phone: "01253 400300",
  phoneHref: "tel:01253400300",
  phoneSecondary: "01253 400310",
  phoneSecondaryHref: "tel:01253400310",
  email: "hello@ruchionline.co.uk",
  emailHref: "mailto:hello@ruchionline.co.uk",
  address: {
    line1: "303-305 Squires Gate Lane",
    line2: "",
    city: "Blackpool",
    postcode: "FY4 3RG",
    full: "303-305 Squires Gate Lane, Blackpool, FY4 3RG",
  },
  coordinates: {
    lat: 53.7821889,
    lng: -3.0263421,
  },
  maps: {
    shareUrl: "https://maps.app.goo.gl/bpQwyJEkChmWtVys7",
    embedUrl:
      "https://maps.google.com/maps?q=Ruchi+Indian+Takeaway,303-305+Squires+Gate+Lane,Blackpool,FY4+3RG&ll=53.7821889,-3.0263421&z=16&output=embed",
  },
  hours: {
    label: "Mon – Sun: 17:00 – 23:00",
    openHour: 17,
    openMinute: 0,
    closeHour: 23,
    closeMinute: 0,
    days: "Monday to Sunday",
  },
  prepTimes: {
    deliveryMinutes: 60,
    collectionMinutes: 25,
  },
  ordering: {
    officialOrderUrl: "https://ruchionline.co.uk/order",
    officialSiteUrl: "https://ruchionline.co.uk",
    deliveryPostcodes: ["FY4"],
    minDeliveryOrder: 10,
    deliveryChargePerMile: 1,
    collectionDiscountPercent: 10,
    collectionDiscountThreshold: 20,
    freeBhajiThreshold: 35,
  },
  story: {
    heading: "A Family Tradition of Flavour",
    subheading: "Our Story",
    paragraphs: [
      "Ruchi Blackpool is a family-run Indian takeaway on Squires Gate Lane loved by locals. With hard work, imagination and consistently high standards, Ruchi has developed into a go-to destination for authentic British Bangladeshi and Indian cuisine.",
      "As part of our commitment to continuous improvement, Ruchi has revised its famously inventive menu and gathered an expert team constantly striving to create dishes of the highest standards. Chef Akbar and his team take great care to choose only the best and freshest ingredients to give you a memorable takeaway experience.",
    ],
    menuIntro:
      "Our inventive menu overflows with fantastic regional recipes as well as some old favourites — collected from all over Bangladesh and the Indian sub-continent. We give our unique spin, using only the finest and freshest ingredients, to make every dish unforgettable.",
  },
  allergyNotice:
    "If you have an allergy that could harm your health, or have religious requirements (such as halal or kosher), we strongly advise you to contact us directly before you place your order. Please contact 01253 400300 or 01253 400310 for more information.",
  offers: [
    {
      id: "collection-10",
      badge: "Auto-Applied",
      title: "10% Off Collection",
      highlight: "Orders Over £20",
      description:
        "Save 10% automatically when you collect your order over £20 directly from our Squires Gate Lane kitchen.",
      orderType: "collection" as const,
    },
    {
      id: "free-bhajis",
      badge: "On Request",
      title: "Free Onion Bhajis",
      highlight: "Orders Over £35",
      description:
        "Spend £35 or more on your favourite starters, curries and chargrills to enjoy complimentary onion bhajis (on request).",
      orderType: "delivery" as const,
    },
  ],
  howItWorks: [
    {
      step: "01",
      title: "Food Selection",
      description:
        "Explore starters, curries, chargrills, biryanis and set meals from our extensive menu of 115+ freshly prepared dishes.",
    },
    {
      step: "02",
      title: "Cash or Card Payment",
      description:
        "Pay conveniently by cash on delivery or using a debit or credit card. All major cards accepted.",
    },
    {
      step: "03",
      title: "Delivered Fast",
      description:
        "Sit back and relax — we deliver direct to your door within ~60 minutes, or collect hot in ~25 minutes.",
    },
  ],
  highlights: [
    {
      title: "Tandoori & Chargrill",
      subtitle: "Marinated cuts seared over glowing charcoal embers",
      categorySlug: "tandoori-and-chargrill",
      image: "/images/ruchi/gallery/7.jpg",
      badge: "House Classic",
    },
    {
      title: "Chef's Specials",
      subtitle: "25 signature recipes crafted by Chef Akbar",
      categorySlug: "chefs-specials",
      image: "/images/ruchi/gallery/2.jpg",
      badge: "25 Dishes",
    },
    {
      title: "Set Meals & Offers",
      subtitle: "Complete feasts for 1 to 4, plus Value Meal for 2",
      categorySlug: "set-meals",
      image: "/images/ruchi/cate1.jpg",
      badge: "Best Value",
    },
  ],
  reviews: [
    {
      id: "polly",
      name: "Polly",
      role: "Customer Review · ruchionline.co.uk",
      rating: 5,
      quote:
        "Always order from Ruchi and are never disappointed. Food always tastes great and they deliver at the time stated (generally an hour ahead so order early). Best Indian food in Doncaster.",
    },
    {
      id: "rob",
      name: "Rob",
      role: "Customer Review · ruchionline.co.uk",
      rating: 5,
      quote:
        "I love the menu here at Ruchi. I love the kufta bari starter. Could do with having naan kebabs on the menu they are my fav, superb. Will be ordering again soon.",
    },
    {
      id: "fiona",
      name: "Fiona",
      role: "Customer Review · ruchionline.co.uk",
      rating: 5,
      quote:
        "I'm not the one to normally leave reviews.. but this food was outstanding and deserves recognition.. hot tasty and everything down to starters cooked to perfection.. plenty of salad and sauces too.. how every food delivery should be.. keep up the good work.. I'm impressed!",
    },
  ],
  gallery: [
    {
      src: "/images/ruchi/gallery/1.jpg",
      alt: "Clay tandoor oven baking fresh naan bread and spiced skewers",
      caption: "Inside the Clay Tandoor",
      category: "Kitchen",
    },
    {
      src: "/images/ruchi/gallery/7.jpg",
      alt: "Sizzling tandoori mixed grill platter with smoky spices",
      caption: "Sizzling Tandoori Mixed Grill",
      category: "Chargrill",
    },
    {
      src: "/images/ruchi/gallery/2.jpg",
      alt: "Rich spiced lamb chops curry garnished with fresh coriander",
      caption: "Spiced Lamb Chop Special",
      category: "Chef's Special",
    },
    {
      src: "/images/ruchi/gallery/8.jpg",
      alt: "Vibrant masala dish topped with fresh green coriander",
      caption: "Signature House Masala",
      category: "Popular Dish",
    },
    {
      src: "/images/ruchi/gallery/4.jpg",
      alt: "Charred tandoori chicken pieces served with fresh garnish",
      caption: "Charcoal-Roasted Chicken Tikka",
      category: "Tandoori",
    },
    {
      src: "/images/ruchi/gallery/3.jpg",
      alt: "King prawn bhuna cooked with peppers and aromatic herbs",
      caption: "King Prawn Bhuna",
      category: "Seafood",
    },
    {
      src: "/images/ruchi/gallery/5.jpg",
      alt: "Golden spiced chicken tikka starter with crisp salad",
      caption: "Tikka Starter & Salad",
      category: "Starters",
    },
    {
      src: "/images/ruchi/gallery/6.jpg",
      alt: "Stack of freshly cooked crisp golden popadoms",
      caption: "Fresh Crisp Popadoms",
      category: "Appetisers",
    },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
  ],
  legal: [
    { label: "Privacy Policy", href: "https://ruchionline.co.uk/site/privacy" },
    { label: "Terms & Conditions", href: "https://ruchionline.co.uk/site/terms" },
    { label: "Cookie Policy", href: "https://ruchionline.co.uk/site/cookie" },
  ],
} as const;
