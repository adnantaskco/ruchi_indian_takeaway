export const SITE = {
  name: "Ruchi Indian Takeaway",
  shortName: "Ruchi",
  tagline: "British Bangladeshi & Indian Cuisine",
  heroSubtitle: "Quality Food Delivered To Your Door in Doncaster",
  heroDescription:
    "A family-run takeaway loved by locals in Belle Vue. Crafted fresh daily by Chef Akbar and his team with regional recipes from across Bangladesh and the Indian sub-continent.",
  phone: "01302 322 737",
  phoneHref: "tel:01302322737",
  email: "hello@ruchionline.co.uk",
  emailHref: "mailto:hello@ruchionline.co.uk",
  address: {
    line1: "1 St. Helens Road",
    line2: "Belle Vue",
    city: "Doncaster",
    postcode: "DN4 5EQ",
    full: "1 St. Helens Road, Belle Vue, Doncaster, DN4 5EQ",
  },
  coordinates: {
    lat: 53.517129,
    lng: -1.109608,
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
    deliveryPostcodes: ["DN1", "DN2", "DN3", "DN4", "DN5", "DN6", "DN11"],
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
      "Ruchi Takeaway in Doncaster is a family-run Indian takeaway loved by locals. With hard work, imagination and consistently high standards, Ruchi has developed into one of the best-loved Indian takeaways in Doncaster.",
      "As part of our commitment to continuous improvement, Ruchi has revised its famously inventive menu and gathered an expert team constantly striving to create dishes of the highest standards. Chef Akbar and his team take great care to choose only the best and freshest ingredients to give you a memorable takeaway experience.",
    ],
    menuIntro:
      "Our inventive menu overflows with fantastic regional recipes as well as some old favourites — collected from all over Bangladesh and the Indian sub-continent. We give our unique spin, using only the finest and freshest ingredients, to make every dish unforgettable.",
  },
  allergyNotice:
    "If you have an allergy that could harm your health, or have religious requirements (such as halal or kosher), we strongly advise you to contact us directly before you place your order. Please contact 01302 322 737 for more information.",
  offers: [
    {
      id: "collection-10",
      badge: "Auto-Applied",
      title: "10% Off Collection",
      highlight: "Orders Over £20",
      description:
        "Save 10% automatically when you collect your order over £20 directly from our Belle Vue kitchen.",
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
      role: "Local Customer · Doncaster",
      rating: 5,
      quote:
        "Always order from Ruchi and are never disappointed. Food always tastes great and they deliver at the time stated (generally an hour ahead so order early). Best Indian food in Doncaster.",
    },
    {
      id: "rob",
      name: "Rob",
      role: "Local Customer · Doncaster",
      rating: 5,
      quote:
        "I love the menu here at Ruchi. I love the kufta bari starter. Could do with having naan kebabs on the menu they are my fav, superb. Will be ordering again soon.",
    },
    {
      id: "fiona",
      name: "Fiona",
      role: "Verified Diner · Doncaster",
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
