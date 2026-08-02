export interface TranslationDict {
  collection: string;
  vip_directory: string;
  manifesto: string;
  search_placeholder: string;
  secure_checkout: string;
  shopping_bag: string;
  add_to_cart: string;
  all_genders: string;
  all_objects: string;
  all_tags: string;
  gender_archetype: string;
  apparel_type: string;
  meticulous_filters: string;
  favorites: string;
  currency_pref: string;
  language_pref: string;
  free_shipping_nairobi: string;
  dispute_resolution: string;
  disputes: string;
  registry_profile: string;
  credentials: string;
  crypto_link: string;
  download_pwa: string;
  sort_by: string;
  sort_default: string;
  sort_price_asc: string;
  sort_price_desc: string;
  sort_rating: string;
  filter_in_stock: string;
  filter_all_status: string;
  saved_pieces: string;
  subtotal: string;
  discount: string;
  shipping: string;
  free_shipping: string;
  total_valuation: string;
  checkout_secure: string;
}

export const TRANSLATIONS: Record<string, TranslationDict> = {
  en: {
    collection: "Collection",
    vip_directory: "Directory",
    manifesto: "Manifesto",
    search_placeholder: "Search products...",
    secure_checkout: "Checkout",
    shopping_bag: "Shopping Bag",
    add_to_cart: "Add to Bag",
    all_genders: "All Genders",
    all_objects: "All Apparel",
    all_tags: "All Tags",
    gender_archetype: "Gender Archetype",
    apparel_type: "Apparel Type",
    meticulous_filters: "Meticulous Filters",
    favorites: "Favorites",
    currency_pref: "Currency Preference",
    language_pref: "Language Options",
    free_shipping_nairobi: "Flat Rate Delivery (KSh 500)",
    dispute_resolution: "Dispute Resolution Process",
    disputes: "Disputes & Claims",
    registry_profile: "Registry Profile",
    credentials: "Credentials",
    crypto_link: "Crypto Wallet Link",
    download_pwa: "Download Standalone PWA",
    sort_by: "Sort Sequences",
    sort_default: "Default Sequence",
    sort_price_asc: "Price: Low to High",
    sort_price_desc: "Price: High to Low",
    sort_rating: "Rating: Highest First",
    filter_in_stock: "In Stock Only",
    filter_all_status: "All Availabilities",
    saved_pieces: "Saved Pieces",
    subtotal: "Subtotal",
    discount: "Discount Reward",
    shipping: "Fulfillment Shipping",
    free_shipping: "KSH 500 FLAT RATE",
    total_valuation: "Total Valuation",
    checkout_secure: "Proceed to Checkout",
  },
  sw: {
    collection: "Mkusanyiko",
    vip_directory: "Orodha",
    manifesto: "Sera / Ilani",
    search_placeholder: "Tafuta bidhaa...",
    secure_checkout: "Malipo",
    shopping_bag: "Kikapu cha Manunuzi",
    add_to_cart: "Weka Kwenye Kikapu",
    all_genders: "Jinsia Zote",
    all_objects: "Mavazi Yote",
    all_tags: "Lebo Zote",
    gender_archetype: "Mfumo wa Jinsia",
    apparel_type: "Aina ya Mavazi",
    meticulous_filters: "Vichungi Maalum",
    favorites: "Vipendwa",
    currency_pref: "Chaguo la Sarafu",
    language_pref: "Chaguo za Lugha",
    free_shipping_nairobi: "Gharama ya Usafirishaji (KSh 500)",
    dispute_resolution: "Utaratibu wa Kutatua Migogoro",
    disputes: "Migogoro na Madai",
    registry_profile: "Wasifu wa Msajili",
    credentials: "Mabadiliko ya Wasifu",
    crypto_link: "Kiungo cha Wallet",
    download_pwa: "Pakua Programu (PWA)",
    sort_by: "Panga Bidhaa",
    sort_default: "Mpangilio wa Kawaida",
    sort_price_asc: "Bei: Chini hadi Juu",
    sort_price_desc: "Bei: Juu hadi Chini",
    sort_rating: "Ukadiriaji: Juu Kwanza",
    filter_in_stock: "Zilizopo Stoki Tu",
    filter_all_status: "Hali Zote za Bidhaa",
    saved_pieces: "Bidhaa Ulizohifadhi",
    subtotal: "Jumla Ndogo",
    discount: "Zawadi ya Punguzo",
    shipping: "Usafirishaji na Uwasilishaji",
    free_shipping: "KSH 500 FLAT RATE",
    total_valuation: "Jumla Kuu ya Thamani",
    checkout_secure: "Endelea na Malipo",
  },
  pt: {
    collection: "Coleção",
    vip_directory: "Diretório",
    manifesto: "Manifesto",
    search_placeholder: "Pesquisar produtos...",
    secure_checkout: "Checkout",
    shopping_bag: "Sacola de Compras",
    add_to_cart: "Adicionar à Sacola",
    all_genders: "Todos os Gêneros",
    all_objects: "Todas as Peças",
    all_tags: "Todas as Tags",
    gender_archetype: "Arquétipo de Gênero",
    apparel_type: "Tipo de Vestuário",
    meticulous_filters: "Filtros Meticulosos",
    favorites: "Favoritos",
    currency_pref: "Preferência de Moeda",
    language_pref: "Opções de Idioma",
    free_shipping_nairobi: "Taxa de Entrega (KSh 500)",
    dispute_resolution: "Resolução de Disputas",
    disputes: "Disputas e Reivindicações",
    registry_profile: "Perfil de Registro",
    credentials: "Credenciais de Segurança",
    crypto_link: "Vincular Carteira Crypto",
    download_pwa: "Baixar Aplicativo PWA",
    sort_by: "Ordenar Sequências",
    sort_default: "Sequência Padrão",
    sort_price_asc: "Preço: Menor para Maior",
    sort_price_desc: "Preço: Maior para Menor",
    sort_rating: "Avaliação: Maior Primeiro",
    filter_in_stock: "Apenas em Estoque",
    filter_all_status: "Todas as Disponibilidades",
    saved_pieces: "Peças Salvas",
    subtotal: "Subtotal",
    discount: "Recompensa de Desconto",
    shipping: "Frete de Encomenda",
    free_shipping: "KSH 500 FLAT RATE",
    total_valuation: "Valor Total",
    checkout_secure: "Prosseguir para o Pagamento",
  }
};

export const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1, suffix: 'USD' },
  KSh: { symbol: 'KSh', rate: 130, suffix: 'KES' },
  EUR: { symbol: '€', rate: 0.92, suffix: 'EUR' }
};

export function formatCurrency(priceInUSD: number, currencyCode: 'USD' | 'KSh' | 'EUR'): string {
  const cfg = CURRENCY_RATES[currencyCode] || CURRENCY_RATES.KSh;
  const converted = priceInUSD * cfg.rate;
  // Format with thousands separator and two decimal places
  const formattedVal = converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  
  if (currencyCode === 'KSh') {
    // KSh2,500.00 KES
    return `KSh${formattedVal} KES`;
  }
  return `${cfg.symbol}${formattedVal} ${cfg.suffix}`;
}

