export const PRICE_SECTION_ID = "precios";
export const GENERAL_CTA_TARGET = `#${PRICE_SECTION_ID}`;

export const PURCHASE_OPTIONS = [
  {
    price: "$6.90",
    title: "Oferta básica",
    checkoutUrl: "https://pay.hotmart.com/U108690363K?off=3clfufs2&checkoutMode=10",
  },
  {
    price: "$9.90",
    title: "Súper oferta",
    checkoutUrl: "https://pay.hotmart.com/U108690363K?off=i5cx2osq&checkoutMode=10",
  },
] as const;
