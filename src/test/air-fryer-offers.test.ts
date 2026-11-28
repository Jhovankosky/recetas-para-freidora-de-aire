import { describe, expect, it } from "vitest";

import { GENERAL_CTA_TARGET, PURCHASE_OPTIONS } from "@/lib/air-fryer-offers";

describe("Air fryer purchase options", () => {
  it("routes general calls to the single pricing section", () => {
    expect(GENERAL_CTA_TARGET).toBe("#precios");
  });

  it("keeps the $6.90 offer linked to its specified checkout", () => {
    expect(PURCHASE_OPTIONS[0]).toEqual({
      price: "$6.90",
      title: "Oferta básica",
      checkoutUrl: "https://pay.hotmart.com/U108690363K?off=3clfufs2&checkoutMode=10",
    });
  });

  it("keeps the $9.90 offer linked to its specified checkout", () => {
    expect(PURCHASE_OPTIONS[1]).toEqual({
      price: "$9.90",
      title: "Súper oferta",
      checkoutUrl: "https://pay.hotmart.com/U108690363K?off=i5cx2osq&checkoutMode=10",
    });
  });

  it("shows exactly two checkout choices", () => {
    expect(PURCHASE_OPTIONS).toHaveLength(2);
  });
});
