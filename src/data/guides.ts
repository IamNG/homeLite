export type Guide = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  categorySlugs: string[];
  productSlugs: string[];
  publishedAt: string;
  updatedAt: string;
  sections: Array<{ heading: string; paragraphs: string[]; points?: string[] }>;
  faqs: Array<{ question: string; answer: string }>;
};

export const guides: Guide[] = [
  {
    slug: "rechargeable-torch-wholesale-guide",
    title: "Rechargeable Torch Wholesale Guide for Dealers & Distributors",
    eyebrow: "Wholesale buying guide",
    description: "A practical way for wholesalers and distributors to compare rechargeable torch formats, visible features and product-range fit before requesting a quote.",
    categorySlugs: ["rechargeable-torches", "batteries"],
    productSlugs: ["fauzi", "pointer", "rakshak", "rudra"],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Start with the market requirement", paragraphs: ["A wholesale torch range works best when its formats are matched to the markets a dealer or distributor already serves. Start with intended use, required form factor and the product specifications needed for that requirement.", "Homelite publishes product-level information so the sales discussion can begin with the actual model rather than generic catalogue language."] },
      { heading: "Compare the visible product details", paragraphs: ["Use the product page to compare listed lighting configuration, charging details, colours and available specifications. Do not assume a feature applies across every model; confirm it on the selected product page before requesting a quote."], points: ["Product type and listed specifications", "Available product highlights and colour variants", "Whether a supporting rechargeable battery format is relevant", "The dealer, distributor or bulk-enquiry requirement"] },
      { heading: "Make the enquiry commercially useful", paragraphs: ["A clear enquiry helps the wholesale team respond with the correct next steps. Include the product models of interest, your city or territory, business type and expected requirement. Pricing, MOQ, stock and delivery terms are discussed only after the business need is reviewed."] }
    ],
    faqs: [
      { question: "Does Homelite sell rechargeable torches online to consumers?", answer: "No. The Homelite website is built for wholesale, dealer and distributor enquiries, not consumer checkout." },
      { question: "Can a distributor enquire about more than one torch model?", answer: "Yes. Select the relevant models or mention them in the wholesale enquiry, along with your business and territory details." },
      { question: "Where can I see torch specifications?", answer: "Each published Homelite product page lists the available product specifications and highlights for that model." }
    ]
  },
  {
    slug: "ceiling-fan-wholesale-buying-guide",
    title: "Ceiling Fan Wholesale Buying Guide for Distribution Businesses",
    eyebrow: "Category guide",
    description: "A B2B guide for evaluating a ceiling-fan range using published model details, finish requirements and the needs of a dealer or distributor territory.",
    categorySlugs: ["ceiling-fans"],
    productSlugs: ["polo", "julio", "octave", "majestic"],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Build a range, not a one-model decision", paragraphs: ["For channel businesses, a ceiling-fan enquiry should consider the breadth of models that can fit local demand. Compare the published model finishes, listed specifications and product positioning before shortlisting a range.", "Homelite ceiling fan pages identify their product type and available details so a distributor can discuss the right models with the wholesale team."] },
      { heading: "Use model information carefully", paragraphs: ["Specifications and product features can vary by model. Review the individual product page rather than transferring a specification from one fan to another."], points: ["Motor and speed information where listed", "Decorative finish and colours where listed", "Model-specific highlights", "Territory and business requirement for a commercial conversation"] },
      { heading: "Plan the wholesale enquiry", paragraphs: ["When requesting a quote, share whether the enquiry is for a wholesale purchase, dealership or distribution opportunity. Adding your city/state and models of interest lets the team route the enquiry correctly without assuming retail intent."] }
    ],
    faqs: [
      { question: "Are Homelite ceiling fans listed with retail prices?", answer: "No. Retail prices are not displayed because Homelite handles business and channel enquiries." },
      { question: "Can I request a quote for multiple ceiling fan models?", answer: "Yes. Use the wholesale enquiry and name the models or category you are considering." },
      { question: "Does every ceiling fan have the same specifications?", answer: "No. Please refer to the individual product page for the available specifications of a selected model." }
    ]
  },
  {
    slug: "wholesale-fan-range-guide",
    title: "Wholesale Fan Range Guide: Table, Pedestal & DC Fan Formats",
    eyebrow: "Range planning guide",
    description: "How distributors can explore all-purpose, pedestal and DC fan product pages by intended format and published product details.",
    categorySlugs: ["all-purpose-fans", "pedestal-fans", "dc-fans"],
    productSlugs: ["kink", "dream", "blast", "flora"],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Choose the format before the model", paragraphs: ["All-purpose, pedestal and DC fan formats are different starting points for a wholesale range. Begin by matching the category to the market requirement, then compare the published models within that category."] },
      { heading: "Keep product claims model-specific", paragraphs: ["A clear catalogue is more useful than broad claims. Use the available highlights, specification table and product images on each Homelite page to compare a selected format."], points: ["Fan category and form factor", "Listed speed-control or motor details", "Available product colours and features", "The intended distribution or dealership requirement"] },
      { heading: "Use one universal wholesale enquiry", paragraphs: ["The same Homelite form supports a category question, bulk product enquiry, distributor application or general business enquiry. This means social campaigns and website visitors can use the same lead system without creating a separate form for every fan format."] }
    ],
    faqs: [
      { question: "Can a fan-category enquiry be submitted without choosing one model?", answer: "Yes. Select the category or describe your requirement in the wholesale enquiry form." },
      { question: "Is the site for retail fan orders?", answer: "No. Homelite uses the website for wholesalers, dealers and distributors." },
      { question: "Can a social-media campaign use the same form?", answer: "Yes. Homelite campaign pages use the same lead system and capture the campaign source." }
    ]
  },
  {
    slug: "rechargeable-battery-wholesale-guide",
    title: "Rechargeable Battery Wholesale Guide for Torch Product Ranges",
    eyebrow: "Supporting product guide",
    description: "A B2B guide to comparing published rechargeable battery formats and discussing the right product requirement with the Homelite wholesale team.",
    categorySlugs: ["batteries", "rechargeable-torches"],
    productSlugs: ["battery-4v-4500", "battery-4v-6000", "battery-6v-5000", "battery-12v-8000"],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Confirm the application first", paragraphs: ["Rechargeable battery discussions should start with the intended product application and the published specification of the selected battery model. Do not substitute a format based only on its name or image."] },
      { heading: "Read the product page before a quote", paragraphs: ["The Homelite catalogue presents available specifications for each published battery model. Review those details and include the model in the business enquiry so the wholesale team can understand the requirement."] },
      { heading: "Keep commercial details in the enquiry", paragraphs: ["Pricing, MOQ, availability and delivery depend on the business requirement and are not presented as public retail claims. Share your business type, location and expected requirement for a relevant response."] }
    ],
    faqs: [
      { question: "Are battery specifications identical across the range?", answer: "No. Refer to the individual Homelite battery page for the available details of that model." },
      { question: "Can I enquire about batteries along with torches?", answer: "Yes. The wholesale form accepts multi-product and category requirements." },
      { question: "Does Homelite show public MOQ or stock levels?", answer: "No. These commercial details are discussed after the wholesale requirement is reviewed." }
    ]
  },
  {
    slug: "cooler-pump-wholesale-guide",
    title: "Cooler Pump Wholesale Guide for Appliance Distribution",
    eyebrow: "Component guide",
    description: "A concise wholesale guide for exploring Homelite cooler-pump information and submitting an appliance-distribution enquiry.",
    categorySlugs: ["cooler-pumps"],
    productSlugs: ["cooler-pump"],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Use published details to shortlist", paragraphs: ["For a cooler-pump requirement, begin with the published Homelite product details and use the product page to review the available specifications and highlights."] },
      { heading: "Share the business requirement", paragraphs: ["A wholesale component enquiry is more useful when it includes the intended market, product requirement and business type. This helps the team understand whether the discussion is for wholesale supply, dealership or distribution."] },
      { heading: "Avoid assumptions about commercial terms", paragraphs: ["Public pages do not make unverified claims about stock, MOQ or delivery. These are commercial matters confirmed during the response to a genuine business enquiry."] }
    ],
    faqs: [
      { question: "Can a cooler-pump distributor request a business quote?", answer: "Yes. Use the wholesale enquiry form and select the cooler-pump product or category." },
      { question: "Are cooler pumps available for direct consumer checkout?", answer: "No. The website is intended for B2B wholesale and distribution conversations." },
      { question: "Where can I view product details?", answer: "Open the published Homelite cooler-pump page to see its available specifications and highlights." }
    ]
  },
  {
    slug: "homelite-distributor-application-guide",
    title: "How to Start a Homelite Distributor Discussion",
    eyebrow: "Distributor guide",
    description: "A clear overview of the information a prospective Homelite distributor should share to begin a relevant B2B discussion.",
    categorySlugs: ["rechargeable-torches", "ceiling-fans", "all-purpose-fans", "batteries"],
    productSlugs: ["pointer", "polo", "kink", "battery-6v-5000"],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Start with your business context", paragraphs: ["A distributor application is strongest when it explains the business rather than only asking for a price. Share the company name, contact person, city/state and the type of market you serve.", "This gives the Homelite wholesale team the context needed to route the conversation without making assumptions about retail demand or territory availability."] },
      { heading: "Identify the product opportunity", paragraphs: ["Mention the categories or product models that match your local market. A focused starting point—such as rechargeable torches, ceiling fans or batteries—helps both sides have a more useful first discussion."], points: ["Business type and operating location", "Relevant Homelite product categories", "Existing distribution or trade experience when applicable", "Expected business requirement and preferred next step"] },
      { heading: "Keep commercial decisions for the discussion", paragraphs: ["A distributor application is a non-binding business enquiry. Commercial terms, product availability, MOQ, pricing and territory discussions are confirmed only after the Homelite team reviews the requirement."] }
    ],
    faqs: [
      { question: "Is a distributor application a confirmed appointment?", answer: "No. It begins a business discussion with the Homelite wholesale team." },
      { question: "Can a prospective distributor select more than one category?", answer: "Yes. The enquiry can include multiple product categories or models." },
      { question: "Are pricing and territory commitments displayed publicly?", answer: "No. They are discussed after the business requirement is reviewed." }
    ]
  },
  {
    slug: "wholesale-enquiry-checklist",
    title: "Wholesale Product Enquiry Checklist for Dealers & Bulk Buyers",
    eyebrow: "Enquiry checklist",
    description: "The key details that help a wholesale product enquiry receive a more relevant response from the Homelite team.",
    categorySlugs: ["rechargeable-torches", "ceiling-fans", "all-purpose-fans", "pedestal-fans", "dc-fans", "batteries", "cooler-pumps"],
    productSlugs: [],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Choose the right enquiry type", paragraphs: ["Homelite uses one universal B2B lead system for wholesale quotes, product/bulk enquiries, distributor applications and general business questions. Select the option closest to your purpose so the request is handled appropriately."] },
      { heading: "Include information that changes the response", paragraphs: ["The form is intentionally short, but a few accurate business details make the follow-up more useful. Add the product/category, company name, contact details and city/state. Include GSTIN, quantity, territory or distribution experience only when relevant."], points: ["The product model or category of interest", "Company and contact person", "Phone/WhatsApp and email", "City/state and business type", "Requirement details relevant to the request"] },
      { heading: "Use the same route from every campaign", paragraphs: ["The website form records landing page and campaign attribution. This means an Instagram, Facebook or Google campaign can use a specific landing page while leads still enter the same business pipeline for follow-up."] }
    ],
    faqs: [
      { question: "Can I submit a general business enquiry without selecting a product?", answer: "Yes. Select the relevant enquiry type and describe the requirement." },
      { question: "Will a campaign lead go to a different sales process?", answer: "No. Campaign pages use the same lead pipeline and keep their source information for follow-up." },
      { question: "Should I enter unconfirmed quantity or commercial details?", answer: "Share only details you can state accurately. The wholesale team can clarify remaining requirements during the follow-up." }
    ]
  },
  {
    slug: "b2b-electrical-product-range-planning",
    title: "B2B Electrical Product Range Planning for Dealers & Distributors",
    eyebrow: "Channel planning guide",
    description: "How a dealer or distributor can use the Homelite catalogue to structure a multi-category product discussion without relying on retail-first buying signals.",
    categorySlugs: ["rechargeable-torches", "ceiling-fans", "all-purpose-fans", "pedestal-fans", "dc-fans", "batteries", "cooler-pumps"],
    productSlugs: ["pointer", "polo", "blast", "flora", "cooler-pump"],
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-11",
    sections: [
      { heading: "Use category pages as the starting point", paragraphs: ["The Homelite catalogue is organised by product category so a business can first identify the type of range relevant to its market. Category pages then link to model-specific specifications and product guidance."] },
      { heading: "Keep the discussion evidence-led", paragraphs: ["A useful B2B range discussion uses published model information, business context and market need. It should not depend on unverified availability, price or performance claims."], points: ["Review the category before selecting models", "Compare only specifications published for a specific model", "Use guides to understand the enquiry process", "Share the business context through the universal wholesale form"] },
      { heading: "Build a repeatable enquiry process", paragraphs: ["A single lead system lets sales campaigns point to focused landing pages while retaining product and campaign context. This helps the business compare lead quality across product categories without rebuilding forms for every promotion."] }
    ],
    faqs: [
      { question: "Can a dealer enquire across torch and fan categories together?", answer: "Yes. The universal wholesale form can capture a multi-category requirement." },
      { question: "Is the catalogue intended for consumer shopping?", answer: "No. Homelite is presented as a B2B catalogue for wholesale, dealer and distributor discussions." },
      { question: "Where can I compare model-specific details?", answer: "Each published Homelite product page lists its available specifications and highlights." }
    ]
  }
];

export const guideBySlug = (slug: string) => guides.find((guide) => guide.slug === slug);

export const guidesForCategory = (categorySlug: string) => guides.filter((guide) => guide.categorySlugs.includes(categorySlug));

export const guidesForProduct = (productSlug: string, categorySlug: string) => guides.filter((guide) => guide.productSlugs.includes(productSlug) || guide.categorySlugs.includes(categorySlug)).slice(0, 3);
