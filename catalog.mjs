// Demo catalog and read-only MCP tools for Souk Al Hiraf.
// Prices are fictional demo data in Egyptian pounds, not a live store offer.

export const PRODUCTS = [
  {
    id: 'khayamiya-cushion',
    name: 'وسادة خيامية مطرزة',
    category: 'منسوجات',
    occasions: ['هدية', 'بيت جديد', 'زفاف'],
    priceEGP: 650,
    maker: 'ورشة الخيامية',
    city: 'القاهرة',
    materials: ['قطن', 'خيوط ملونة'],
    leadTimeDays: 3,
    inStock: true,
    description: 'وسادة قطنية بزخرفة هندسية مستوحاة من فن الخيامية، مناسبة لركن قراءة أو مجلس ضيوف.',
  },
  {
    id: 'fayoum-bowl',
    name: 'سلطانية خزف الفيوم',
    category: 'خزف',
    occasions: ['بيت جديد', 'هدية', 'عزومة'],
    priceEGP: 420,
    maker: 'خزف تونس',
    city: 'الفيوم',
    materials: ['طين', 'طلاء زجاجي'],
    leadTimeDays: 2,
    inStock: true,
    description: 'سلطانية خزفية مرسومة يدويًا بألوان ترابية، عملية للتقديم اليومي وسهلة التنظيف.',
  },
  {
    id: 'brass-tray',
    name: 'صينية نحاس منقوشة',
    category: 'نحاس',
    occasions: ['زفاف', 'عزومة', 'هدية'],
    priceEGP: 1450,
    maker: 'نحاس خان الخليلي',
    city: 'القاهرة',
    materials: ['نحاس'],
    leadTimeDays: 5,
    inStock: true,
    description: 'صينية تقديم نحاسية بنقش يدوي، قطعة مركزية للقهوة العربية والحلويات.',
  },
  {
    id: 'palm-basket',
    name: 'سلة خوص ملونة',
    category: 'خوص',
    occasions: ['بيت جديد', 'هدية', 'تنظيم'],
    priceEGP: 280,
    maker: 'أيادي النوبة',
    city: 'أسوان',
    materials: ['خوص النخيل', 'ألياف طبيعية'],
    leadTimeDays: 2,
    inStock: true,
    description: 'سلة خفيفة بألوان نوبية لتنظيم المجلات أو أغطية الكنبة أو لعب الأطفال.',
  },
  {
    id: 'mother-pearl-box',
    name: 'علبة صدف للمجوهرات',
    category: 'صدف',
    occasions: ['هدية', 'زفاف', 'ذكرى'],
    priceEGP: 980,
    maker: 'صدف البحر الأحمر',
    city: 'الغردقة',
    materials: ['خشب', 'صدف'],
    leadTimeDays: 4,
    inStock: false,
    description: 'علبة خشبية مطعمة بالصدف لحفظ المجوهرات والذكريات الصغيرة.',
  },
  {
    id: 'linen-runner',
    name: 'مفرش سفرة كتان',
    category: 'منسوجات',
    occasions: ['عزومة', 'بيت جديد', 'زفاف'],
    priceEGP: 760,
    maker: 'كتان الدلتا',
    city: 'المنصورة',
    materials: ['كتان'],
    leadTimeDays: 3,
    inStock: true,
    description: 'مفرش كتان طبيعي بحافة مطرزة خفيفة، يليق بسفرة يومية أو عزومة عائلية.',
  },
  {
    id: 'glass-lamp',
    name: 'مصباح زجاج ملون',
    category: 'زجاج',
    occasions: ['بيت جديد', 'هدية', 'رمضان'],
    priceEGP: 890,
    maker: 'زجاج القاهرة',
    city: 'القاهرة',
    materials: ['زجاج', 'معدن'],
    leadTimeDays: 4,
    inStock: true,
    description: 'مصباح طاولة بزجاج ملون يوزع إضاءة دافئة على ركن القراءة أو المدخل.',
  },
  {
    id: 'olive-board',
    name: 'لوح تقديم خشب الزيتون',
    category: 'خشب',
    occasions: ['عزومة', 'هدية', 'بيت جديد'],
    priceEGP: 540,
    maker: 'خشب سيوة',
    city: 'سيوة',
    materials: ['خشب الزيتون'],
    leadTimeDays: 3,
    inStock: true,
    description: 'لوح تقديم من خشب الزيتون بعروق طبيعية، مناسب للجبن والمقبلات.',
  },
  {
    id: 'silver-pendant',
    name: 'قلادة فضة بزخرفة نوبية',
    category: 'فضة',
    occasions: ['هدية', 'ذكرى', 'زفاف'],
    priceEGP: 1750,
    maker: 'فضة أسوان',
    city: 'أسوان',
    materials: ['فضة 925'],
    leadTimeDays: 6,
    inStock: true,
    description: 'قلادة فضية بزخرفة هندسية نوبية وسلسلة قابلة لتعديل الطول.',
  },
  {
    id: 'clay-tagine',
    name: 'طاجن فخار للفرن',
    category: 'خزف',
    occasions: ['عزومة', 'بيت جديد', 'رمضان'],
    priceEGP: 360,
    maker: 'فخار قنا',
    city: 'قنا',
    materials: ['فخار'],
    leadTimeDays: 2,
    inStock: true,
    description: 'طاجن فخار عميق للطهي البطيء وتقديم الأكلات العائلية على السفرة.',
  },
  {
    id: 'leather-journal',
    name: 'دفتر جلد طبيعي',
    category: 'جلد',
    occasions: ['هدية', 'ذكرى', 'عمل'],
    priceEGP: 690,
    maker: 'جلد المدابغ',
    city: 'القاهرة',
    materials: ['جلد طبيعي', 'ورق معاد تدويره'],
    leadTimeDays: 3,
    inStock: true,
    description: 'دفتر بغلاف جلد طبيعي وورق سميك، مناسب للكتابة والرسم الخفيف.',
  },
  {
    id: 'wool-rug',
    name: 'سجادة صوف صغيرة',
    category: 'منسوجات',
    occasions: ['بيت جديد', 'زفاف', 'هدية'],
    priceEGP: 2400,
    maker: 'نسيج أخميم',
    city: 'سوهاج',
    materials: ['صوف'],
    leadTimeDays: 7,
    inStock: false,
    description: 'سجادة صوف منسوجة يدويًا بألوان دافئة لمدخل أو ركن قراءة.',
  },
];

export const CATEGORIES = [...new Set(PRODUCTS.map((product) => product.category))].sort();
export const OCCASIONS = [...new Set(PRODUCTS.flatMap((product) => product.occasions))].sort();

const DELIVERY = {
  القاهرة: { feeEGP: 60, minDays: 1, maxDays: 2 },
  الجيزة: { feeEGP: 60, minDays: 1, maxDays: 2 },
  الإسكندرية: { feeEGP: 90, minDays: 2, maxDays: 3 },
  المنصورة: { feeEGP: 85, minDays: 2, maxDays: 4 },
  أسيوط: { feeEGP: 120, minDays: 3, maxDays: 5 },
  أسوان: { feeEGP: 150, minDays: 4, maxDays: 6 },
};

export const GOVERNORATES = Object.keys(DELIVERY);
const HIGHEST_PRICE = Math.max(...PRODUCTS.map((product) => product.priceEGP));

const PRODUCT_SCHEMA = {
  type: 'object',
  properties: {
    id: { type: 'string' }, name: { type: 'string' }, category: { type: 'string' },
    occasions: { type: 'array', items: { type: 'string' } }, priceEGP: { type: 'number' },
    maker: { type: 'string' }, city: { type: 'string' },
    materials: { type: 'array', items: { type: 'string' } },
    leadTimeDays: { type: 'number' }, inStock: { type: 'boolean' }, description: { type: 'string' },
  },
  required: ['id', 'name', 'category', 'occasions', 'priceEGP', 'maker', 'city', 'materials', 'leadTimeDays', 'inStock', 'description'],
};

export const TOOLS = [
  {
    name: 'search_products',
    title: 'Search artisan products',
    description:
      'Search the demo artisan catalog by Arabic category, occasion, free-text query, maximum price in EGP, and stock. With no arguments, list every product. Use this before recommending a product or quoting a price.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: CATEGORIES,
          description: 'Arabic category exactly as listed. Leave out for any category.',
        },
        occasion: {
          type: 'string',
          enum: OCCASIONS,
          description: 'Arabic occasion exactly as listed, such as هدية or بيت جديد. Leave out for any occasion.',
        },
        maxPriceEGP: {
          type: 'number',
          minimum: 0,
          maximum: HIGHEST_PRICE,
          description: 'Maximum product price in Egyptian pounds. Leave out for any price.',
        },
        inStockOnly: {
          type: 'boolean',
          description: 'Set true when the visitor needs an available product now.',
        },
        query: {
          type: 'string',
          description: 'Optional Arabic free text for a material, maker, city, or product word, such as كتان or فخار. Dialect spellings are normalized.',
        },
        sort: {
          type: 'string',
          enum: ['price-asc', 'price-desc', 'lead-time'],
          description: 'Optional ordering. Use price-asc when the visitor asks for the cheapest options.',
        },
      },
    },
    outputSchema: {
      type: 'object',
      properties: {
        currency: { type: 'string' }, count: { type: 'number' },
        products: { type: 'array', items: PRODUCT_SCHEMA }, note: { type: 'string' },
        error: { type: 'string' },
      },
    },
    outputSchema: {
      type: 'object',
      properties: { product: PRODUCT_SCHEMA, note: { type: 'string' }, error: { type: 'string' } },
    },
    outputSchema: {
      type: 'object',
      properties: {
        governorate: { type: 'string' }, feeEGP: { type: 'number' },
        minDays: { type: 'number' }, maxDays: { type: 'number' },
        currency: { type: 'string' }, note: { type: 'string' }, error: { type: 'string' },
      },
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_product',
    title: 'Get product details',
    description:
      'Get the full demo details for one product by its id from search_products. Use this before answering detailed questions about materials, maker, city, or lead time.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Product id returned by search_products.' },
      },
      required: ['id'],
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'estimate_delivery',
    title: 'Estimate delivery',
    description:
      'Estimate demo delivery fee and timing to an Egyptian governorate. This is not a checkout quote and does not place an order.',
    inputSchema: {
      type: 'object',
      properties: {
        governorate: {
          type: 'string',
          enum: GOVERNORATES,
          description: 'Egyptian governorate in Arabic exactly as listed.',
        },
      },
      required: ['governorate'],
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];

const QUERY_ALIASES = { فخار: 'خزف', هدية: 'هدية', هديه: 'هدية', بيت: 'بيت جديد', جواز: 'زفاف', فرح: 'زفاف', سفرة: 'عزومة', سفره: 'عزومة' };

export function normalizeArabic(value) {
  return String(value ?? '')
    .toLocaleLowerCase('ar-EG')
    .replace(/[ً-ٰٟ]/g, '')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function matchesQuery(product, rawQuery) {
  const query = normalizeArabic(rawQuery);
  if (!query) return true;
  const alias = QUERY_ALIASES[query] ?? QUERY_ALIASES[rawQuery?.trim()] ?? query;
  const haystack = normalizeArabic([product.name, product.category, product.maker, product.city, product.description, ...product.materials, ...product.occasions].join(' '));
  return haystack.includes(normalizeArabic(alias));
}

function readMaxPrice(value) {
  if (value === undefined || value === null) return { maxPriceEGP: Infinity };
  const number = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  if (typeof number === 'number' && Number.isFinite(number) && number >= 0) {
    return { maxPriceEGP: number };
  }
  return {
    error: `maxPriceEGP must be a non-negative number, such as 700, or left out. It was ${JSON.stringify(value)}.`,
  };
}

export function searchProducts(args = {}) {
  const limit = readMaxPrice(args.maxPriceEGP);
  if ('error' in limit) return limit;

  const category = typeof args.category === 'string' ? args.category.trim() : null;
  const occasion = typeof args.occasion === 'string' ? args.occasion.trim() : null;
  const inStockOnly = args.inStockOnly === true;

  const products = PRODUCTS.filter(
    (product) =>
      (!category || product.category === category) &&
      (!occasion || product.occasions.includes(occasion)) &&
      product.priceEGP <= limit.maxPriceEGP &&
      (!inStockOnly || product.inStock) &&
      matchesQuery(product, args.query),
  );
  if (args.sort === 'price-asc') products.sort((a, b) => a.priceEGP - b.priceEGP);
  if (args.sort === 'price-desc') products.sort((a, b) => b.priceEGP - a.priceEGP);
  if (args.sort === 'lead-time') products.sort((a, b) => a.leadTimeDays - b.leadTimeDays);

  return {
    currency: 'EGP',
    count: products.length,
    products,
    note: products.length ? 'Demo catalog data. Confirm availability and final price with the shop before ordering.' : 'No demo product matches. Suggest widening the budget, removing the stock filter, or choosing another category or occasion.',
  };
}

export function getProduct(args = {}) {
  const id = typeof args.id === 'string' ? args.id.trim() : '';
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    return {
      error: `No product has id ${JSON.stringify(args.id)}. Call search_products first and use an id it returns.`,
    };
  }
  return { product, note: 'Demo catalog data. Confirm availability and final price with the shop before ordering.' };
}

export function estimateDelivery(args = {}) {
  const governorate = typeof args.governorate === 'string' ? args.governorate.trim() : '';
  const estimate = DELIVERY[governorate];
  if (!estimate) {
    return {
      error: `Delivery is only estimated for: ${GOVERNORATES.join(', ')}. Ask the visitor for one of these governorates.`,
    };
  }
  return {
    governorate,
    ...estimate,
    currency: 'EGP',
    note: 'Demo estimate only. Product lead time is separate, and this does not place an order.',
  };
}

export function callTool(name, args = {}) {
  if (name === 'search_products') return searchProducts(args);
  if (name === 'get_product') return getProduct(args);
  if (name === 'estimate_delivery') return estimateDelivery(args);
  return { error: `Unknown tool ${name}. Available tools: ${TOOLS.map((tool) => tool.name).join(', ')}.` };
}
