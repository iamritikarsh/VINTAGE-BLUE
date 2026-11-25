/**
 * Vintage Blue — Informational Pages Data Store
 * All copy, shipping policies, returns guidelines, size tables, and FAQs
 * are centralised here for easy client editing in one place.
 */

// Shared Contact & Brand Constants
export const brandMeta = {
  name: "Vintage Blue",
  workshop: "Industrial Area A, Delhi",
  email: "hello@vintageblue.studio",
  hours: "10am – 6pm IST, Monday through Saturday",
  currency: "₹",
  freeShippingThreshold: 1999,
  returnWindowDays: 15,
  instagram: "https://instagram.com",
  whatsapp: "https://whatsapp.com"
};

// 1. Shipping Page Data
export const shippingFaqs = [
  {
    id: "ship-cost",
    q: "How much does shipping cost?",
    a: "We offer complimentary standard shipping across India on all orders over ₹1,999. For orders below ₹1,999, a flat shipping fee of ₹150 is applied at checkout."
  },
  {
    id: "ship-dispatch",
    q: "When will my order be dispatched?",
    a: "Orders are prepared and dispatched from our workshop in Delhi within 24 to 48 hours on business days (Monday through Friday, excluding national holidays)."
  },
  {
    id: "ship-timing",
    q: "What are the estimated delivery timelines?",
    a: "Delivery to Delhi NCR takes 1 to 2 business days. Major metro cities (Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad, Pune, Ahmedabad) take 2 to 4 business days. The rest of India typically receives delivery in 4 to 6 business days."
  },
  {
    id: "ship-track",
    q: "How can I track my shipment?",
    a: "As soon as your parcel is collected by our courier partner, you will receive an SMS and email notification with your AWB number and live tracking link."
  },
  {
    id: "ship-cod",
    q: "Do you offer Cash on Delivery (COD)?",
    a: "Yes, Cash on Delivery is available across most serviceable pin codes in India for orders up to ₹5,000. Our dispatch team may contact you via WhatsApp or phone to confirm the address before dispatch."
  },
  {
    id: "ship-failed",
    q: "What happens if I miss my delivery?",
    a: "Our courier partners attempt delivery up to three times. If you miss a delivery attempt, they will reach out via SMS/call to reschedule before returning the parcel to our Delhi studio."
  },
  {
    id: "ship-intl",
    q: "Do you ship internationally?",
    a: "Currently, our website fulfills orders within India only. For custom international orders, please email hello@vintageblue.studio or message our WhatsApp desk."
  }
];

export const shippingData = {
  title: "Shipping & Delivery",
  intro: "Every piece is inspected, packed, and dispatched directly from our workshop at Industrial Area A, Delhi.",
  sections: [
    {
      label: "Rates & Thresholds",
      content: [
        "Complimentary standard shipping is provided on all orders of ₹1,999 or above.",
        "For orders under ₹1,999, a flat delivery fee of ₹150 is charged to cover secure surface courier handling."
      ]
    },
    {
      label: "Dispatch Time",
      content: [
        "Orders are cut, sewn, and packed in small batches. In-stock garments are dispatched within 24 to 48 business hours from our Delhi workshop.",
        "Orders placed on weekends or national holidays are dispatched on the following business day."
      ]
    },
    {
      label: "Delivery Estimates",
      content: [
        "Delhi NCR: 1 to 2 business days following dispatch.",
        "Major Metros: 2 to 4 business days (Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad, Pune, Ahmedabad).",
        "Rest of India: 4 to 6 business days depending on regional transit connectivity."
      ]
    },
    {
      label: "Order Tracking",
      content: [
        "A tracking link and AWB consignment number are shared via SMS and email immediately upon dispatch.",
        "You can follow real-time milestone scans directly through the carrier tracking portal."
      ]
    },
    {
      label: "Cash on Delivery",
      content: [
        "Cash on Delivery is supported for orders up to ₹5,000 across serviceable pin codes in India.",
        "Please have the exact cash amount ready upon delivery as courier executives may not carry change."
      ]
    },
    {
      label: "Failed Delivery",
      content: [
        "Our logistics partner will make up to three attempts to hand over your parcel.",
        "If delivery cannot be completed, our studio team will contact you to verify coordinates before re-routing."
      ]
    }
  ],
  faqs: shippingFaqs
};

// 2. Returns & Exchanges Data
export const returnsFaqs = [
  {
    id: "ret-window",
    q: "What is your return window?",
    a: "We accept return and exchange requests within 15 days of order delivery. Requests initiated after 15 days cannot be processed."
  },
  {
    id: "ret-condition",
    q: "What condition must the garments be in?",
    a: "Garments must be unworn, unwashed, unaltered, and free of stains or fragrance, with all original tags attached in original packaging."
  },
  {
    id: "ret-exchange",
    q: "How do size exchanges work?",
    a: "If your piece does not fit quite right, size exchanges are complimentary across India. We arrange reverse pickup and ship the replacement size once inspected."
  },
  {
    id: "ret-cost",
    q: "Is there a charge for return pickup?",
    a: "We arrange reverse pickups from your doorstep free of charge for approved exchanges. For full monetary refunds, a reverse pickup fee of ₹150 is deducted from the refund total."
  },
  {
    id: "ret-refund-time",
    q: "When will I receive my refund?",
    a: "Once your returned piece arrives at our Delhi studio and passes quality check (within 24–48 hours of receipt), refunds are processed within 5 to 7 business days back to the original payment source. For COD orders, refund is made via direct UPI or bank transfer."
  },
  {
    id: "ret-damaged",
    q: "What if I receive a damaged or incorrect piece?",
    a: "In the rare event an incorrect or defective item is received, notify us within 48 hours of delivery at hello@vintageblue.studio with a photo. We will immediately ship an expedited replacement at no extra cost."
  }
];

export const returnsData = {
  title: "Returns & Exchanges",
  intro: "We design garments to be worn and kept for years. If a piece does not fit as intended, we make exchanges simple and direct.",
  sections: [
    {
      label: "15-Day Policy",
      content: [
        "You may request a size exchange or return within 15 days of receiving your order.",
        "Garments must remain in original, unworn condition with all garment tags, care labels, and packaging intact."
      ]
    },
    {
      label: "How to Return",
      content: [
        "1. Request: Email hello@vintageblue.studio or message WhatsApp with your Order ID, email address, and reason for exchange or return.",
        "2. Pickup: Our team schedules a complimentary doorstep reverse pickup within 2 to 3 business days.",
        "3. Packaging: Secure the piece in its original packaging with tags attached.",
        "4. Inspection & Completion: Upon arrival at our Delhi workshop, garments undergo a quality check within 24 hours, followed by replacement dispatch or refund processing."
      ]
    },
    {
      label: "Exchanges",
      content: [
        "We offer complimentary size exchanges for all standard catalog items, subject to stock availability.",
        "If the requested replacement size is out of stock, you may choose another piece of equal value or receive store credit / refund."
      ]
    },
    {
      label: "Refund Method",
      content: [
        "Prepaid orders: Refunds are reversed directly to the original card, net banking, or UPI account within 5 to 7 business days.",
        "Cash on Delivery orders: Refunds are transferred directly to your bank account or UPI ID once bank details are verified by our team."
      ]
    },
    {
      label: "Non-Returnable",
      content: [
        "Garments that have been altered, tailored, hemmed, washed, or worn cannot be accepted.",
        "Items marked as Final Sale or promotional samples are non-returnable and non-exchangeable."
      ]
    },
    {
      label: "Workshop Note",
      content: [
        "Because our garments are cut and sewn in-house at our Delhi workshop, detailed waist, rise, inseam, and chest dimensions are listed on each product detail page to ensure you find the right fit on the first try."
      ]
    }
  ],
  faqs: returnsFaqs
};

// 3. Size Guide Data
export const sizeGuideData = {
  title: "Size Guide & Fit",
  intro: "Our patterns are draft-cut in our Delhi workshop with tailored comfort in mind. Compare your body measurements with our tables below to select the right size.",
  howToMeasure: {
    bottoms: [
      { step: "1. Waist", desc: "Measure around your natural waistline, where you typically wear trousers, keeping the measuring tape comfortably snug but not pulled tight." },
      { step: "2. Hip", desc: "Stand with your feet together and measure around the fullest part of your hips and seat." },
      { step: "3. Inseam", desc: "Measure from the inside crotch seam down the leg to the bottom of the hem or where you prefer the cuff to break." }
    ],
    tops: [
      { step: "1. Chest", desc: "Wrap the tape measure around the fullest part of your chest, directly beneath your armpits and across your shoulder blades." },
      { step: "2. Shoulder", desc: "Measure from the outer edge of one shoulder bone straight across the back of your neck to the edge of the other shoulder." },
      { step: "3. Sleeve", desc: "Measure from the top seam of your shoulder down the outer arm to your wrist bone." }
    ]
  },
  bottomsTable: {
    title: "Denim, Pants & Cargos",
    note: "All waist sizes represent the actual waist band measurement. Measurements are provided in both inches and centimetres.",
    columns: ["Size", "Waist", "Hip", "Front Rise", "Inseam"],
    rows: [
      { size: "30", waist: "30″ / 76 cm", hip: "38″ / 97 cm", rise: "11.2″ / 28.5 cm", inseam: "31″ / 79 cm" },
      { size: "32", waist: "32″ / 81 cm", hip: "40″ / 102 cm", rise: "11.6″ / 29.5 cm", inseam: "31.5″ / 80 cm" },
      { size: "34", waist: "34″ / 86 cm", hip: "42″ / 107 cm", rise: "12.0″ / 30.5 cm", inseam: "32″ / 81 cm" },
      { size: "36", waist: "36″ / 91 cm", hip: "44″ / 112 cm", rise: "12.4″ / 31.5 cm", inseam: "32″ / 81 cm" },
      { size: "38", waist: "38″ / 97 cm", hip: "46″ / 117 cm", rise: "12.8″ / 32.5 cm", inseam: "32.5″ / 82 cm" },
      { size: "40", waist: "40″ / 102 cm", hip: "48″ / 122 cm", rise: "13.2″ / 33.5 cm", inseam: "32.5″ / 82 cm" },
      { size: "42", waist: "42″ / 107 cm", hip: "50″ / 127 cm", rise: "13.6″ / 34.5 cm", inseam: "33″ / 84 cm" },
      { size: "44", waist: "44″ / 112 cm", hip: "52″ / 132 cm", rise: "14.0″ / 35.5 cm", inseam: "33″ / 84 cm" }
    ]
  },
  topsTable: {
    title: "Shirts & Jackets",
    note: "Tailored for comfortable layering. Sizes XS through 3XL apply to shirts; jackets extend up to 4XL.",
    columns: ["Size", "Chest", "Shoulder", "Sleeve Length", "Body Length"],
    rows: [
      { size: "S", chest: "40″ / 102 cm", shoulder: "18.0″ / 45.7 cm", sleeve: "24.5″ / 62.2 cm", length: "27.5″ / 70 cm" },
      { size: "M", chest: "42″ / 107 cm", shoulder: "18.7″ / 47.5 cm", sleeve: "25.0″ / 63.5 cm", length: "28.3″ / 72 cm" },
      { size: "L", chest: "44″ / 112 cm", shoulder: "19.5″ / 49.5 cm", sleeve: "25.5″ / 64.8 cm", length: "29.1″ / 74 cm" },
      { size: "XL", chest: "46″ / 117 cm", shoulder: "20.2″ / 51.3 cm", sleeve: "26.0″ / 66.0 cm", length: "29.9″ / 76 cm" },
      { size: "2XL", chest: "48″ / 122 cm", shoulder: "21.0″ / 53.3 cm", sleeve: "26.4″ / 67.0 cm", length: "30.7″ / 78 cm" },
      { size: "3XL", chest: "50″ / 127 cm", shoulder: "21.8″ / 55.4 cm", sleeve: "26.8″ / 68.0 cm", length: "31.5″ / 80 cm" },
      { size: "4XL", chest: "52″ / 132 cm", shoulder: "22.5″ / 57.2 cm", sleeve: "27.2″ / 69.0 cm", length: "32.3″ / 82 cm" }
    ]
  },
  fitGuide: [
    { name: "Hulk Super Baggy", desc: "Our widest silhouette with extreme thigh room, low rise, and generous stacking at the hem." },
    { name: "Rock Baggy", desc: "A classic 90s skater baggy with clean room through the thigh and calf, falling comfortably over shoes." },
    { name: "Jazz Comfort", desc: "An easy relaxed-tapered jean offering comfortable seat and thigh ease with a subtle taper toward the ankle." },
    { name: "Brawny Straight", desc: "A balanced, timeless straight leg falling in a clean line from thigh to hem without tapering." },
    { name: "Comfort Cargo & Pants", desc: "Functional utility cut with articulated knees, utility pockets, and relaxed leg drape for everyday ease." },
    { name: "Regular Tops", desc: "Vintage boxy fit with dropped shoulders and straight side seams designed for effortless layering." }
  ],
  betweenSizesNote: "If your measurements fall between sizes or you would like personal assistance choosing a cut, please message our Delhi team at hello@vintageblue.studio or via WhatsApp (10am–6pm IST)."
};

// 4. General FAQs Data (Grouped, Reusing Shipping & Returns questions)
export const faqsData = {
  title: "Frequently Asked Questions",
  intro: "Common questions about orders, shipping, returns, sizing, and garment care. If you need anything else, our workshop team is available at hello@vintageblue.studio.",
  groups: [
    {
      groupLabel: "Orders",
      items: [
        {
          id: "faq-ord-modify",
          q: "Can I modify or cancel my order after placing it?",
          a: "If you need to change your size or delivery address, please reach out via email or WhatsApp within 2 hours of placing the order before it enters cutting and dispatch."
        },
        {
          id: "faq-ord-confirm",
          q: "How do I know my order is confirmed?",
          a: "You will immediately receive an automated confirmation email with your order summary and order number. A WhatsApp confirmation is also sent if a mobile number was provided."
        }
      ]
    },
    {
      groupLabel: "Shipping & Delivery",
      // Reuses questions from shippingFaqs
      items: [
        shippingFaqs.find(f => f.id === "ship-cost"),
        shippingFaqs.find(f => f.id === "ship-timing"),
        shippingFaqs.find(f => f.id === "ship-track"),
        shippingFaqs.find(f => f.id === "ship-cod")
      ]
    },
    {
      groupLabel: "Returns & Exchanges",
      // Reuses questions from returnsFaqs
      items: [
        returnsFaqs.find(f => f.id === "ret-window"),
        returnsFaqs.find(f => f.id === "ret-exchange"),
        returnsFaqs.find(f => f.id === "ret-refund-time")
      ]
    },
    {
      groupLabel: "Sizing & Fit",
      items: [
        {
          id: "faq-size-fit",
          q: "How do I know which fit to order?",
          a: "Review our Size Guide page for exact garment dimensions, or refer to the fit note and model measurements on each product page. If in doubt, send your waist and height to hello@vintageblue.studio."
        },
        {
          id: "faq-size-shrink",
          q: "Do your denim and cargos shrink after washing?",
          a: "All our fabrics are preshrunk and enzyme-washed before cutting. When washed in cold water and air-dried, minimal shrinkage (less than 1%) occurs."
        }
      ]
    },
    {
      groupLabel: "Fabric & Care",
      items: [
        {
          id: "faq-fab-wash",
          q: "How should I wash raw and washed denim?",
          a: "Turn jeans inside out and wash in cold water with mild detergent on a gentle cycle. Never use bleach and hang dry in the shade to preserve indigo depth."
        },
        {
          id: "faq-fab-source",
          q: "Where are your fabrics manufactured?",
          a: "All fabrics are sourced through our parent mill network backed by 36 years of fabric craft, and every piece is cut and sewn in our Delhi workshop."
        }
      ]
    },
    {
      groupLabel: "Payments",
      items: [
        {
          id: "faq-pay-methods",
          q: "What payment methods do you accept?",
          a: "We accept all major credit and debit cards (Visa, Mastercard, RuPay, Amex), UPI (Google Pay, PhonePe, Paytm), Net Banking, and Cash on Delivery up to ₹5,000."
        },
        {
          id: "faq-pay-secure",
          q: "Are my payment details secure?",
          a: "Yes, all transactions are processed through end-to-end 256-bit encrypted banking gateways compliant with PCI-DSS Tier 1 security standards."
        }
      ]
    }
  ]
};

// Cross-links helper for bottom of info pages
export function getCrossLinks(currentPage) {
  const all = [
    { key: "shipping", href: "/shipping", label: "Shipping & Delivery" },
    { key: "returns", href: "/returns", label: "Returns & Exchanges" },
    { key: "size-guide", href: "/size-guide", label: "Size Guide" },
    { key: "faqs", href: "/faqs", label: "FAQs" },
    { key: "contact", href: "/contact", label: "Contact Us" }
  ];
  return all.filter(l => l.key !== currentPage);
}
