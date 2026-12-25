const FREE_SHIPPING_VOUCHERS = [
  { id: "ongkir-1", label: "Voucher Ongkir 3RB", voucherValue: 3000, minSpend: 30000, merchantSubsidy: 2000 },
  { id: "ongkir-2", label: "Voucher Ongkir 4RB", voucherValue: 4000, minSpend: 40000, merchantSubsidy: 3000 },
  { id: "ongkir-3", label: "Voucher Ongkir 5RB", voucherValue: 5000, minSpend: 50000, merchantSubsidy: 4000 },
  { id: "ongkir-4", label: "Voucher Ongkir 10RB", voucherValue: 10000, minSpend: 100000, merchantSubsidy: 9000 },
];

function buildFoodVouchers({ lowSubsidy, highSubsidy, v1DiscountMin = 40, v1DiscountMax, hasPeakDay }) {
  const list = [
    {
      index: 1,
      name: "Voucher Makanan 1",
      subsidyPct: lowSubsidy,
      discountMin: v1DiscountMin,
      discountMax: v1DiscountMax,
      maxDiscountMin: 20000,
      maxDiscountMax: 24000,
      minSpendMin: 30000,
      minSpendMax: 40000,
      peakDays: false,
    },
    {
      index: 2,
      name: "Voucher Makanan 2",
      subsidyPct: lowSubsidy,
      discountMin: 40,
      discountMax: 50,
      maxDiscountMin: 10000,
      maxDiscountMax: 15000,
      minSpendMin: 0,
      minSpendMax: 0,
      peakDays: false,
    },
    {
      index: 3,
      name: "Voucher Makanan 3",
      subsidyPct: highSubsidy,
      discountMin: 35,
      discountMax: 50,
      maxDiscountMin: 30000,
      maxDiscountMax: 50000,
      minSpendMin: 40000,
      minSpendMax: 60000,
      peakDays: false,
    },
    {
      index: 4,
      name: "Voucher Makanan 4",
      subsidyPct: highSubsidy,
      discountMin: 25,
      discountMax: 40,
      maxDiscountMin: 100000,
      maxDiscountMax: 200000,
      minSpendMin: 100000,
      minSpendMax: 120000,
      peakDays: false,
    },
  ];

  if (hasPeakDay) {
    list.push({
      index: 5,
      name: "Voucher Makanan 5 (Peak Days)",
      subsidyPct: lowSubsidy,
      discountMin: 60,
      discountMax: 65,
      maxDiscountMin: 20000,
      maxDiscountMax: 30000,
      minSpendMin: 30000,
      minSpendMax: 40000,
      peakDays: true,
    });
  }

  return list;
}

const PACKAGES = [
  {
    id: "standard",
    name: "Standard",
    subsidyLabel: "54%-64%",
    hasFreeShipping: false,
    hasPeakDay: false,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 54, highSubsidy: 64, v1DiscountMax: 50, hasPeakDay: false }),
  },
  {
    id: "standard-ongkir",
    name: "Standard & Gratis Ongkir",
    subsidyLabel: "54%-64%",
    hasFreeShipping: true,
    hasPeakDay: false,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 54, highSubsidy: 64, v1DiscountMax: 50, hasPeakDay: false }),
  },
  {
    id: "standard-plus",
    name: "Standard+",
    subsidyLabel: "56%-66%",
    hasFreeShipping: false,
    hasPeakDay: false,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 56, highSubsidy: 66, v1DiscountMin: 50, v1DiscountMax: 60, hasPeakDay: false }),
  },
  {
    id: "standard-plus-ongkir",
    name: "Standard+ & Gratis Ongkir",
    subsidyLabel: "56%-66%",
    hasFreeShipping: true,
    hasPeakDay: false,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 56, highSubsidy: 66, v1DiscountMin: 50, v1DiscountMax: 60, hasPeakDay: false }),
  },
  {
    id: "premium",
    name: "Premium",
    subsidyLabel: "59%-69%",
    hasFreeShipping: false,
    hasPeakDay: true,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 59, highSubsidy: 69, v1DiscountMax: 50, hasPeakDay: true }),
  },
  {
    id: "premium-ongkir",
    name: "Premium & Gratis Ongkir",
    subsidyLabel: "59%-69%",
    hasFreeShipping: true,
    hasPeakDay: true,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 59, highSubsidy: 69, v1DiscountMax: 50, hasPeakDay: true }),
  },
  {
    id: "premium-plus",
    name: "Premium+",
    subsidyLabel: "61%-71%",
    hasFreeShipping: false,
    hasPeakDay: true,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 61, highSubsidy: 71, v1DiscountMax: 60, hasPeakDay: true }),
  },
  {
    id: "premium-plus-ongkir",
    name: "Premium+ & Gratis Ongkir",
    subsidyLabel: "61%-71%",
    hasFreeShipping: true,
    hasPeakDay: true,
    foodVouchers: buildFoodVouchers({ lowSubsidy: 61, highSubsidy: 71, v1DiscountMax: 60, hasPeakDay: true }),
  },
];

const GOFOOD_TIERS = {
  gold: {
    id: "gofood-maksimal-pro-gold",
    name: "GoFood Maksimal PRO (Gold)",
    shortName: "Gold",
    minPct: 10,
    maxPct: 45,
    programRateLabel: "10–45% (Subsidi Gojek 25%)",
    details: [
      "Strategi Promo: Diskon Persentase — Gold (skema maksimal buat tarik pelanggan)",
      "Kisaran diskon: 10%–45% dengan Maks. pengeluaran Tak terbatas",
      "Disubsidi Gojek 25% dari nilai diskon (Merchant menanggung 75% dari nilai diskon)",
      "Menu Murah (31 Okt–25 Des 2026): Harga yang diterima sudah dipotong biaya layanan (~10%), tidak dipotong lagi & tidak kena diskon lain",
    ],
  },
  silver: {
    id: "gofood-maksimal-pro-silver",
    name: "GoFood Maksimal PRO (Silver)",
    shortName: "Silver",
    minPct: 10,
    maxPct: 30,
    programRateLabel: "10–30% (Subsidi Gojek 25%)",
    details: [
      "Strategi Promo: Diskon Persentase — Silver (diskon lebih kecil namun tetap jangkau banyak pelanggan)",
      "Kisaran diskon: 10%–30% dengan Maks. pengeluaran Tak terbatas",
      "Disubsidi Gojek 25% dari nilai diskon (Merchant menanggung 75% dari nilai diskon)",
      "Menu Murah (31 Okt–25 Des 2026): Harga yang diterima sudah dipotong biaya layanan (~10%), tidak dipotong lagi & tidak kena diskon lain",
    ],
  },
};

const GOFOOD_PACKAGE = GOFOOD_TIERS.gold;

const STORAGE_KEY = "sf_merchantcalc_saved_v1";

const state = {
  platform: "shopeefood", // 'shopeefood' | 'grabfood' | 'gofood'
  selectedPkgId: "standard",
  filter: "all",
  mode: "manual", // 'manual' | 'optimal'
  qty: 1,
  gofoodTier: "gold", // 'gold' | 'silver'
  crossCompareMode: "current", // 'current' | 'optimal'
  platformSettings: {
    shopeefood: { baseCommission: 20, fixedFee: 0 },
    grabfood: { baseCommission: 20, fixedFee: 0 },
    gofood: { baseCommission: 20, fixedFee: 1000 },
  },
};

let crossPlatformChartInstance = null;
let markupSensitivityChartInstance = null;

const GRAB_PACKAGES = [
  {
    id: "grab-reguler",
    name: "GrabFood Reguler",
    programRateLabel: "Komisi Dasar",
    isBooster: false,
    details: ["Komisi standar GrabFood (tanpa biaya program Booster)", "Bisa ikut Super Deals Makan Malam (30%) atau promo mandiri"],
  },
  {
    id: "grab-booster",
    name: "Diskon Puas Surabaya - Booster",
    programRateLabel: "38%",
    isBooster: true,
    details: [
      "Biaya Program 38% (Iklan Pencarian & Listing, Flash Sale, Promo Always On, Promo Lokal, Promo Taktikal, Eksposur in-App)",
      "Terdaftar otomatis promo GrabFood (termasuk Diskon Kilat) & dikeluarkan dari promo co-fund lain (kecuali promo ongkir)",
      "Keluar program promosi kapan saja setelah 7 hari",
    ],
  },
];

const el = {
  productName: document.getElementById("productName"),
  hppTotal: document.getElementById("hppTotal"),
  offlinePrice: document.getElementById("offlinePrice"),
  orderTotal: document.getElementById("orderTotal"),
  targetSettlement: document.getElementById("targetSettlement"),
  priceRounding: document.getElementById("priceRounding"),
  optimalPriceResult: document.getElementById("optimalPriceResult"),
  baseCommission: document.getElementById("baseCommission"),
  fixedFee: document.getElementById("fixedFee"),
  ppnEnabled: document.getElementById("ppnEnabled"),
  ppnPercent: document.getElementById("ppnPercent"),
  chkFlashSale: document.getElementById("chkFlashSale"),
  pctFlashSale: document.getElementById("pctFlashSale"),
  chkDeals: document.getElementById("chkDeals"),
  pctDeals: document.getElementById("pctDeals"),
  chkGrabSuperDeals: document.getElementById("chkGrabSuperDeals"),
  pctGrabSuperDeals: document.getElementById("pctGrabSuperDeals"),
  chkGrabReguler: document.getElementById("chkGrabReguler"),
  chkGrabBooster: document.getElementById("chkGrabBooster"),
  chkGoFoodAds: document.getElementById("chkGoFoodAds"),
  gofoodAdsFee: document.getElementById("gofoodAdsFee"),
  chkGoFoodMaksimalPro: document.getElementById("chkGoFoodMaksimalPro"),
  pctGoFoodMaksimalPro: document.getElementById("pctGoFoodMaksimalPro"),
  gofoodProLabel: document.getElementById("gofoodProLabel"),
  btnGoFoodTierGold: document.getElementById("btnGoFoodTierGold"),
  btnGoFoodTierSilver: document.getElementById("btnGoFoodTierSilver"),
  chkGoFoodMenuMurah: document.getElementById("chkGoFoodMenuMurah"),
  gofoodMenuMurahNet: document.getElementById("gofoodMenuMurahNet"),
  chkCustomPromo: document.getElementById("chkCustomPromo"),
  pctCustomPromo: document.getElementById("pctCustomPromo"),
  effectivePriceText: document.getElementById("effectivePriceText"),
  menuPromoHint: document.getElementById("menuPromoHint"),
  scenarioMode: document.getElementById("scenarioMode"),
  isPeakDay: document.getElementById("isPeakDay"),
  useFreeShipping: document.getElementById("useFreeShipping"),
  packageSelect: document.getElementById("packageSelect"),
  selectedPkgSubtitle: document.getElementById("selectedPkgSubtitle"),
  marginHealthBanner: document.getElementById("marginHealthBanner"),
  healthIconWrap: document.getElementById("healthIconWrap"),
  healthTitle: document.getElementById("healthTitle"),
  healthDesc: document.getElementById("healthDesc"),
  kpiGrossOrder: document.getElementById("kpiGrossOrder"),
  kpiOrderMeta: document.getElementById("kpiOrderMeta"),
  kpiMerchantSubsidy: document.getElementById("kpiMerchantSubsidy"),
  kpiSubsidyShare: document.getElementById("kpiSubsidyShare"),
  kpiCommission: document.getElementById("kpiCommission"),
  kpiCommissionRate: document.getElementById("kpiCommissionRate"),
  kpiNetPayout: document.getElementById("kpiNetPayout"),
  kpiProfit: document.getElementById("kpiProfit"),
  breakdownList: document.getElementById("breakdownList"),
  pkgVoucherCount: document.getElementById("pkgVoucherCount"),
  voucherList: document.getElementById("voucherList"),
  peakNote: document.getElementById("peakNote"),
  customMarkupPct: document.getElementById("customMarkupPct"),
  markupSummaryGrid: document.getElementById("markupSummaryGrid"),
  markupTableBody: document.getElementById("markupTableBody"),
  compareTableBody: document.getElementById("compareTableBody"),
  crossPlatformCards: document.getElementById("crossPlatformCards"),
  crossPlatformTableBody: document.getElementById("crossPlatformTableBody"),
  btnCrossModeCurrent: document.getElementById("btnCrossModeCurrent"),
  btnCrossModeOptimal: document.getElementById("btnCrossModeOptimal"),
  orderTotalLabel: document.getElementById("orderTotalLabel"),
  savedCount: document.getElementById("saved-count"),
  savedModal: document.getElementById("savedModal"),
  savedMenusList: document.getElementById("savedMenusList"),
  toast: document.getElementById("toast"),
  toastMessage: document.getElementById("toast-message"),
};

function formatRp(num) {
  const rounded = Math.round(num);
  const sign = rounded < 0 ? "-" : "";
  return sign + "Rp " + Math.abs(rounded).toLocaleString("id-ID");
}

function formatRb(num) {
  if (num === 0) return "Rp 0";
  return `${num / 1000}RB`;
}

function showToast(msg) {
  el.toastMessage.textContent = msg;
  el.toast.classList.remove("translate-y-24", "opacity-0");
  setTimeout(() => {
    el.toast.classList.add("translate-y-24", "opacity-0");
  }, 2400);
}

function pickScenarioValues(voucher, mode) {
  if (mode === "max") {
    return { discountPct: voucher.discountMax, maxDiscount: voucher.maxDiscountMax, minSpend: voucher.minSpendMin };
  }
  if (mode === "min") {
    return { discountPct: voucher.discountMin, maxDiscount: voucher.maxDiscountMin, minSpend: voucher.minSpendMax };
  }
  return {
    discountPct: (voucher.discountMin + voucher.discountMax) / 2,
    maxDiscount: (voucher.maxDiscountMin + voucher.maxDiscountMax) / 2,
    minSpend: (voucher.minSpendMin + voucher.minSpendMax) / 2,
  };
}

function readPromoInputsForPlatform(platform) {
  const activePromos = [];
  if (platform === "shopeefood") {
    if (el.chkFlashSale.checked) {
      activePromos.push({
        key: "flash-sale",
        name: "Flash Sale",
        pct: Math.min(90, Math.max(0, Number(el.pctFlashSale.value) || 0)),
        minReq: 25,
      });
    }
    if (el.chkDeals.checked) {
      activePromos.push({
        key: "deals",
        name: "Deals",
        pct: Math.min(90, Math.max(0, Number(el.pctDeals.value) || 0)),
        minReq: 35,
      });
    }
  } else if (platform === "grabfood") {
    if (el.chkGrabSuperDeals && el.chkGrabSuperDeals.checked) {
      activePromos.push({
        key: "super-deals",
        name: "Super Deals",
        pct: Math.min(90, Math.max(0, Number(el.pctGrabSuperDeals.value) || 0)),
        minReq: 30,
      });
    }
  } else if (platform === "gofood") {
    if (el.chkGoFoodMaksimalPro && el.chkGoFoodMaksimalPro.checked) {
      const tierCfg = GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold;
      activePromos.push({
        key: "maksimal-pro",
        name: `Maksimal PRO ${tierCfg.shortName}`,
        pct: Math.min(tierCfg.maxPct, Math.max(0, Number(el.pctGoFoodMaksimalPro.value) || 0)),
        minReq: tierCfg.minPct,
      });
    }
  }

  if (el.chkCustomPromo.checked) {
    activePromos.push({
      key: "custom",
      name: "Custom",
      pct: Math.min(90, Math.max(0, Number(el.pctCustomPromo.value) || 0)),
      minReq: 0,
    });
  }

  let retentionFactor = 1;
  for (const p of activePromos) {
    retentionFactor *= 1 - p.pct / 100;
  }

  return {
    activePromos,
    retentionFactor,
    menuDiscountPct: (1 - retentionFactor) * 100,
    menuPromoLabel: activePromos.length ? activePromos.map((p) => `${p.name} ${p.pct}%`).join(" + ") : "Tidak Pakai",
  };
}

function readPromoInputs() {
  return readPromoInputsForPlatform(state.platform);
}

function getInputsForPlatform(platform) {
  const addonVal = document.querySelector('input[name="addon"]:checked')?.value || "loyalitas";
  const grabUseReguler = el.chkGrabReguler ? el.chkGrabReguler.checked : false;
  const grabUseBooster = el.chkGrabBooster ? el.chkGrabBooster.checked : true;
  const promo = readPromoInputsForPlatform(platform);
  const unitPrice = Math.max(0, Number(el.orderTotal.value) || 0);
  const grossOrderTotal = unitPrice * state.qty;
  const discountedOrderTotal = Math.max(0, grossOrderTotal * promo.retentionFactor);
  const menuDiscountAmount = Math.max(0, grossOrderTotal - discountedOrderTotal);
  const ppnEnabled = el.ppnEnabled.checked;
  const ppnPct = ppnEnabled ? Math.max(0, Number(el.ppnPercent.value) || 0) : 0;

  const pSettings = state.platformSettings[platform] || { baseCommission: 20, fixedFee: 0 };
  const baseCommissionPct =
    platform === state.platform ? Math.max(0, Number(el.baseCommission.value) || 0) : pSettings.baseCommission;
  const fixedFee = platform === state.platform ? Math.max(0, Number(el.fixedFee.value) || 0) : pSettings.fixedFee;

  const gofoodTierCfg = GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold;
  const gofoodMenuMurahActive = platform === "gofood" && el.chkGoFoodMenuMurah && el.chkGoFoodMenuMurah.checked;
  const gofoodMenuMurahNet = gofoodMenuMurahActive ? Math.max(0, Number(el.gofoodMenuMurahNet.value) || 0) : 0;
  const gofoodProActive = !gofoodMenuMurahActive && platform === "gofood" && el.chkGoFoodMaksimalPro && el.chkGoFoodMaksimalPro.checked;
  const gofoodProPct = gofoodProActive ? Math.min(gofoodTierCfg.maxPct, Math.max(0, Number(el.pctGoFoodMaksimalPro.value) || 0)) : 0;
  const gofoodAdsFee =
    platform === "gofood" && el.chkGoFoodAds && el.chkGoFoodAds.checked
      ? Math.max(0, Number(el.gofoodAdsFee.value) || 0)
      : 0;

  return {
    platform,
    grabUseReguler,
    grabUseBooster,
    gofoodMenuMurahActive,
    gofoodMenuMurahNet,
    gofoodProActive,
    gofoodProPct,
    gofoodAdsFee,
    productName: el.productName.value.trim() || "Menu Kuliner",
    unitPrice,
    qty: state.qty,
    grossOrderTotal,
    discountedOrderTotal,
    menuDiscountAmount,
    ...promo,
    hppPerUnit: Math.max(0, Number(el.hppTotal.value) || 0),
    offlinePrice: Math.max(0, Number(el.offlinePrice.value) || 0),
    baseCommissionPct,
    fixedFee,
    ppnEnabled,
    ppnPct,
    addonPct: addonVal === "andalan" ? 2.78 : 0,
    addonName: addonVal === "andalan" ? "Iklan Andalan (+2.78%)" : "Iklan Loyalitas (+0%)",
    scenarioMode: el.scenarioMode.value,
    isPeakDay: el.isPeakDay.checked,
    useFreeShipping: el.useFreeShipping.checked,
  };
}

function getInputs() {
  return getInputsForPlatform(state.platform);
}

function simulatePackage(pkg, inputs, overrideUnitPrice = null) {
  const unitPrice = overrideUnitPrice !== null ? overrideUnitPrice : inputs.unitPrice;
  const grossOrderTotal = unitPrice * inputs.qty;
  const discountedOrderTotal = Math.max(0, grossOrderTotal * inputs.retentionFactor);
  const menuDiscountAmount = Math.max(0, grossOrderTotal - discountedOrderTotal);

  let bestFood = null;
  for (const v of pkg.foodVouchers) {
    if (v.peakDays && !inputs.isPeakDay) continue;
    const params = pickScenarioValues(v, inputs.scenarioMode);
    if (discountedOrderTotal < params.minSpend) continue;

    const rawDisc = discountedOrderTotal * (params.discountPct / 100);
    const buyerDiscount = Math.min(rawDisc, params.maxDiscount);
    const merchantFoodSubsidy = buyerDiscount * (v.subsidyPct / 100);
    const shopeeFoodSubsidy = buyerDiscount - merchantFoodSubsidy;

    if (!bestFood || buyerDiscount > bestFood.buyerDiscount) {
      bestFood = { voucher: v, params, buyerDiscount, merchantFoodSubsidy, shopeeFoodSubsidy };
    }
  }

  let bestOngkir = null;
  if (pkg.hasFreeShipping && inputs.useFreeShipping) {
    for (const o of FREE_SHIPPING_VOUCHERS) {
      if (discountedOrderTotal >= o.minSpend) bestOngkir = o;
    }
  }

  const buyerFoodDiscount = bestFood ? bestFood.buyerDiscount : 0;
  const merchantFoodSubsidy = bestFood ? bestFood.merchantFoodSubsidy : 0;
  const shopeeFoodSubsidy = bestFood ? bestFood.shopeeFoodSubsidy : 0;
  const merchantOngkirSubsidy = bestOngkir ? bestOngkir.merchantSubsidy : 0;

  const totalMerchantSubsidy = merchantFoodSubsidy + merchantOngkirSubsidy;
  const totalCommissionPct = inputs.baseCommissionPct + inputs.addonPct;
  const basePlatformFee = discountedOrderTotal * (totalCommissionPct / 100) + inputs.fixedFee;
  const ppnAmount = basePlatformFee * (inputs.ppnPct / 100);
  const totalPlatformFeeWithPpn = basePlatformFee + ppnAmount;

  const netPayoutOrder = discountedOrderTotal - totalMerchantSubsidy - totalPlatformFeeWithPpn;
  const netPayoutUnit = netPayoutOrder / inputs.qty;
  const totalHpp = inputs.hppPerUnit * inputs.qty;
  const estProfitOrder = netPayoutOrder - totalHpp;
  const estProfitUnit = estProfitOrder / inputs.qty;

  return {
    pkg,
    unitPrice,
    grossOrderTotal,
    discountedOrderTotal,
    menuDiscountAmount,
    bestFood,
    bestOngkir,
    buyerFoodDiscount,
    merchantFoodSubsidy,
    shopeeFoodSubsidy,
    merchantOngkirSubsidy,
    totalMerchantSubsidy,
    totalCommissionPct,
    basePlatformFee,
    ppnAmount,
    totalPlatformFeeWithPpn,
    netPayoutOrder,
    netPayoutUnit,
    totalHpp,
    estProfitOrder,
    estProfitUnit,
  };
}

function simulateGrabPackage(grabPkg, inputs, overrideUnitPrice = null) {
  const unitPrice = overrideUnitPrice !== null ? overrideUnitPrice : inputs.unitPrice;
  const grossOrderTotal = unitPrice * inputs.qty;
  const discountedOrderTotal = Math.max(0, grossOrderTotal * inputs.retentionFactor);
  const menuDiscountAmount = Math.max(0, grossOrderTotal - discountedOrderTotal);

  let totalCommissionPct = 0;
  if (grabPkg.id === "grab-none") {
    totalCommissionPct = 0;
  } else if (grabPkg.id === "grab-both") {
    totalCommissionPct = inputs.baseCommissionPct + 38;
  } else {
    totalCommissionPct = grabPkg.isBooster ? 38 : inputs.baseCommissionPct;
  }
  const basePlatformFee = discountedOrderTotal * (totalCommissionPct / 100) + inputs.fixedFee;
  const ppnAmount = basePlatformFee * (inputs.ppnPct / 100);
  const totalPlatformFeeWithPpn = basePlatformFee + ppnAmount;

  const netPayoutOrder = discountedOrderTotal - totalPlatformFeeWithPpn;
  const netPayoutUnit = netPayoutOrder / inputs.qty;
  const totalHpp = inputs.hppPerUnit * inputs.qty;
  const estProfitOrder = netPayoutOrder - totalHpp;
  const estProfitUnit = estProfitOrder / inputs.qty;

  return {
    pkg: grabPkg,
    isGrab: true,
    unitPrice,
    grossOrderTotal,
    discountedOrderTotal,
    menuDiscountAmount,
    bestFood: null,
    bestOngkir: null,
    buyerFoodDiscount: 0,
    merchantFoodSubsidy: 0,
    shopeeFoodSubsidy: 0,
    merchantOngkirSubsidy: 0,
    totalMerchantSubsidy: 0,
    totalCommissionPct,
    basePlatformFee,
    ppnAmount,
    totalPlatformFeeWithPpn,
    netPayoutOrder,
    netPayoutUnit,
    totalHpp,
    estProfitOrder,
    estProfitUnit,
  };
}

function simulateGoFoodPackage(goPkg, inputs, overrideUnitPrice = null) {
  if (inputs.gofoodMenuMurahActive) {
    const netUnit = inputs.gofoodMenuMurahNet;
    const estBuyerPriceUnit = Math.round(netUnit / 0.9 / 100) * 100;
    const grossOrderTotal = estBuyerPriceUnit * inputs.qty;
    const netPayoutOrder = netUnit * inputs.qty - inputs.gofoodAdsFee;
    const netPayoutUnit = netPayoutOrder / inputs.qty;
    const totalHpp = inputs.hppPerUnit * inputs.qty;
    const estProfitOrder = netPayoutOrder - totalHpp;
    const estProfitUnit = estProfitOrder / inputs.qty;

    return {
      pkg: { ...goPkg, name: "GoFood Menu Murah (Terima Bersih)" },
      isGoFood: true,
      isMenuMurah: true,
      unitPrice: estBuyerPriceUnit,
      grossOrderTotal,
      discountedOrderTotal: grossOrderTotal,
      menuDiscountAmount: 0,
      bestFood: null,
      bestOngkir: null,
      buyerFoodDiscount: 0,
      merchantFoodSubsidy: 0,
      shopeeFoodSubsidy: 0,
      merchantOngkirSubsidy: 0,
      totalMerchantSubsidy: 0,
      totalCommissionPct: 0,
      basePlatformFee: 0,
      ppnAmount: 0,
      totalPlatformFeeWithPpn: inputs.gofoodAdsFee,
      netPayoutOrder,
      netPayoutUnit,
      totalHpp,
      estProfitOrder,
      estProfitUnit,
    };
  }

  const unitPrice = overrideUnitPrice !== null ? overrideUnitPrice : inputs.unitPrice;
  const grossOrderTotal = unitPrice * inputs.qty;
  const customPct = el.chkCustomPromo.checked ? Math.min(90, Math.max(0, Number(el.pctCustomPromo.value) || 0)) : 0;
  const afterCustomOrder = Math.max(0, grossOrderTotal * (1 - customPct / 100));
  const menuDiscountAmount = Math.max(0, grossOrderTotal - afterCustomOrder);

  const buyerFoodDiscount = inputs.gofoodProActive ? afterCustomOrder * (inputs.gofoodProPct / 100) : 0;
  const gojekSubsidy = buyerFoodDiscount * 0.25;
  const merchantFoodSubsidy = buyerFoodDiscount * 0.75;

  const commBasis = Math.max(0, afterCustomOrder - merchantFoodSubsidy);
  const totalCommissionPct = inputs.baseCommissionPct;
  const basePlatformFee = commBasis * (totalCommissionPct / 100) + inputs.fixedFee;
  const ppnAmount = basePlatformFee * (inputs.ppnPct / 100);
  const totalPlatformFeeWithPpn = basePlatformFee + ppnAmount + inputs.gofoodAdsFee;

  const netPayoutOrder = afterCustomOrder - merchantFoodSubsidy - totalPlatformFeeWithPpn;
  const netPayoutUnit = netPayoutOrder / inputs.qty;
  const totalHpp = inputs.hppPerUnit * inputs.qty;
  const estProfitOrder = netPayoutOrder - totalHpp;
  const estProfitUnit = estProfitOrder / inputs.qty;

  return {
    pkg: goPkg,
    isGoFood: true,
    unitPrice,
    grossOrderTotal,
    discountedOrderTotal: afterCustomOrder,
    menuDiscountAmount,
    bestFood: null,
    bestOngkir: null,
    buyerFoodDiscount,
    merchantFoodSubsidy,
    shopeeFoodSubsidy: gojekSubsidy,
    merchantOngkirSubsidy: 0,
    totalMerchantSubsidy: merchantFoodSubsidy,
    totalCommissionPct,
    basePlatformFee,
    ppnAmount,
    totalPlatformFeeWithPpn,
    netPayoutOrder,
    netPayoutUnit,
    totalHpp,
    estProfitOrder,
    estProfitUnit,
  };
}

function simulateActive(pkgOrOther, inputs, overrideUnitPrice = null) {
  if (inputs.platform === "grabfood") {
    return simulateGrabPackage(pkgOrOther, inputs, overrideUnitPrice);
  }
  if (inputs.platform === "gofood") {
    return simulateGoFoodPackage(pkgOrOther, inputs, overrideUnitPrice);
  }
  return simulatePackage(pkgOrOther, inputs, overrideUnitPrice);
}

function findOptimalUnitPrice(pkg, inputs, targetNetUnit, roundingStep) {
  if (targetNetUnit <= 0) return 0;
  let low = 0;
  let high = Math.max(100000, targetNetUnit * 12);

  for (let i = 0; i < 45; i++) {
    const mid = (low + high) / 2;
    const sim = simulateActive(pkg, inputs, mid);
    if (sim.netPayoutUnit >= targetNetUnit) {
      high = mid;
    } else {
      low = mid;
    }
  }

  if (roundingStep === "none") return Math.ceil(high);
  const step = parseInt(roundingStep, 10);
  let rounded = Math.ceil(high / step) * step;
  let guard = 0;
  while (simulateActive(pkg, inputs, rounded).netPayoutUnit < targetNetUnit - 1 && guard < 40) {
    rounded += step;
    guard++;
  }
  return rounded;
}

function syncMenuPromoUI(inputs) {
  el.effectivePriceText.textContent =
    inputs.menuDiscountPct > 0
      ? `${formatRp(inputs.discountedOrderTotal)} (-${inputs.menuDiscountPct.toFixed(2).replace(/\.00$/, "")}%)`
      : formatRp(inputs.discountedOrderTotal);

  const warnings = inputs.activePromos
    .filter((p) => p.minReq > 0 && p.pct < p.minReq)
    .map((p) => `${p.name} minimal ${p.minReq}%`);

  if (warnings.length > 0) {
    el.menuPromoHint.textContent = `Perhatian: ${warnings.join("; ")}.`;
    el.menuPromoHint.className = "text-[11px] text-red-400 font-semibold leading-snug";
  } else if (inputs.activePromos.length > 1) {
    el.menuPromoHint.textContent = `Gabungan ${inputs.menuPromoLabel} dihitung bertingkat (efektif -${inputs.menuDiscountPct.toFixed(2)}%).`;
    el.menuPromoHint.className = "text-[11px] text-zinc-400 leading-snug";
  } else if (inputs.activePromos.length === 1) {
    const k = inputs.activePromos[0].key;
    el.menuPromoHint.textContent =
      k === "flash-sale"
        ? "Flash Sale: hanya menu utama (bukan topping/varian), wajib foto, periode 1–22 Jan 2027."
        : k === "deals"
          ? "ShopeeFood Deals: hanya menu utama, wajib foto & stok tersedia hingga voucher berakhir."
          : k === "super-deals"
            ? "Super Deals Makan Malam (17.00–21.00): diskon 30% hidangan pilihan, 100% ditanggung resto."
            : k === "maksimal-pro"
              ? `${(GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold).name}: diskon ${(GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold).minPct}–${(GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold).maxPct}% (maks. pengeluaran tak terbatas), disubsidi Gojek 25% (merchant tanggung 75%).`
              : "Simulasi diskon menu custom sebelum dihitung komisi & PPN.";
    el.menuPromoHint.className = "text-[11px] text-zinc-400 leading-snug";
  } else {
    el.menuPromoHint.textContent = "Opsional: centang 1 atau lebih promo untuk melihat efeknya jika digabung dengan Voucher Exclusive.";
    el.menuPromoHint.className = "text-[11px] text-zinc-400 leading-snug";
  }
}

function renderPackageSelect() {
  if (state.platform === "grabfood") {
    const activeGrab = getActivePackage(getInputs());
    el.packageSelect.innerHTML = `<option value="${activeGrab.id}" selected>${activeGrab.name} (${activeGrab.programRateLabel})</option>`;
    return;
  }
  if (state.platform === "gofood") {
    const tierCfg = GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold;
    el.packageSelect.innerHTML = `<option value="${tierCfg.id}" selected>${tierCfg.name} (${tierCfg.minPct}–${tierCfg.maxPct}%)</option>`;
    return;
  }
  el.packageSelect.innerHTML = PACKAGES.map(
    (p) => `<option value="${p.id}" ${p.id === state.selectedPkgId ? "selected" : ""}>${p.name} (${p.subsidyLabel})</option>`
  ).join("");
}

function renderDetail(sim, inputs) {
  const { pkg, bestFood, bestOngkir, isGrab, isGoFood } = sim;

  if (isGrab) {
    el.selectedPkgSubtitle.textContent = `GrabFood • ${pkg.name} (${sim.totalCommissionPct.toFixed(1)}%)`;
    el.pkgVoucherCount.textContent = `${pkg.details.length} Ketentuan Program`;
    el.peakNote.classList.add("hidden");
  } else if (isGoFood) {
    const tierCfg = GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold;
    el.selectedPkgSubtitle.textContent = sim.isMenuMurah
      ? `GoFood • Menu Murah (Terima Bersih ${formatRp(inputs.gofoodMenuMurahNet)}/item, tidak dipotong lagi)`
      : `GoFood • ${inputs.gofoodProActive ? `Maksimal PRO ${tierCfg.shortName} (${inputs.gofoodProPct}%)` : "Reguler Tanpa Maksimal PRO"}`;
    el.pkgVoucherCount.textContent = `${pkg.details.length} Ketentuan Program`;
    el.peakNote.classList.add("hidden");
  } else {
    const totalVouchers = pkg.foodVouchers.length + (pkg.hasFreeShipping ? FREE_SHIPPING_VOUCHERS.length : 0);
    el.selectedPkgSubtitle.textContent = `Subsidi ${pkg.subsidyLabel} • ${pkg.hasFreeShipping ? "Gratis Ongkir" : "Tanpa Gratis Ongkir"}`;
    el.pkgVoucherCount.textContent = `${totalVouchers} Jenis Voucher`;
    el.peakNote.classList.toggle("hidden", !pkg.hasPeakDay);
  }

  // Margin Health Banner
  const diffVsOffline = sim.netPayoutUnit - inputs.offlinePrice;
  if (sim.estProfitUnit < 0) {
    el.marginHealthBanner.className = "rounded-2xl p-4 border border-red-500/40 bg-red-950/30 text-red-200 flex items-center justify-between gap-3 flex-wrap";
    el.healthIconWrap.className = "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-red-500/20 text-red-400";
    el.healthTitle.textContent = "RUGI / BONCOS DARI MODAL (HPP)";
    el.healthDesc.textContent = `Profit bersih per porsi ${formatRp(sim.estProfitUnit)}. Naikkan harga App atau kurangi tumpukan promo.`;
  } else if (diffVsOffline < 0) {
    el.marginHealthBanner.className = "rounded-2xl p-4 border border-amber-500/40 bg-amber-950/30 text-amber-100 flex items-center justify-between gap-3 flex-wrap";
    el.healthIconWrap.className = "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-500/20 text-amber-400";
    el.healthTitle.textContent = "TERIMA BERSIH DI BAWAH HARGA OFFLINE";
    el.healthDesc.textContent = `Net payout/porsi (${formatRp(sim.netPayoutUnit)}) lebih rendah ${formatRp(Math.abs(diffVsOffline))} dari harga offline.`;
  } else {
    el.marginHealthBanner.className = "rounded-2xl p-4 border border-emerald-500/40 bg-emerald-950/30 text-emerald-100 flex items-center justify-between gap-3 flex-wrap";
    el.healthIconWrap.className = "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-emerald-500/20 text-emerald-400";
    el.healthTitle.textContent = "MARGIN AMAN (≥ HARGA OFFLINE)";
    el.healthDesc.textContent = `Net payout/porsi ${formatRp(sim.netPayoutUnit)} (+${formatRp(diffVsOffline)} vs offline) • Profit ${formatRp(sim.estProfitUnit)}/porsi.`;
  }

  // KPIs
  el.kpiGrossOrder.textContent = formatRp(sim.discountedOrderTotal);
  el.kpiOrderMeta.textContent = `${inputs.qty}x @ ${formatRp(sim.unitPrice)}${inputs.menuDiscountPct > 0 ? ` (-${inputs.menuDiscountPct.toFixed(1)}%)` : ""}`;

  el.kpiMerchantSubsidy.textContent = formatRp(sim.totalMerchantSubsidy);
  el.kpiSubsidyShare.textContent = isGrab
    ? inputs.menuDiscountPct > 0
      ? `Didanai di diskon menu (-${inputs.menuDiscountPct.toFixed(0)}%)`
      : "Tidak ada subsidi voucher terpisah"
    : isGoFood
      ? sim.isMenuMurah
        ? "Sudah net (tidak dipotong diskon/komisi lagi)"
        : inputs.gofoodProActive
          ? `75% dari diskon ${inputs.gofoodProPct}% (Gojek 25%)`
          : "Maksimal PRO tidak aktif"
      : bestFood
      ? `Voucher #${bestFood.voucher.index} (${bestFood.voucher.subsidyPct}%)${bestOngkir ? ` + Ongkir ${formatRb(bestOngkir.merchantSubsidy)}` : ""}`
      : bestOngkir
        ? `Ongkir ${formatRb(bestOngkir.merchantSubsidy)}`
        : "Tidak ada voucher aktif";

  el.kpiCommission.textContent = formatRp(sim.totalPlatformFeeWithPpn);
  el.kpiCommissionRate.textContent = `${sim.totalCommissionPct.toFixed(2)}%${inputs.ppnEnabled ? ` + PPN ${inputs.ppnPct}%` : ""}`;

  el.kpiNetPayout.textContent = formatRp(sim.netPayoutOrder);
  el.kpiProfit.textContent = `Profit: ${formatRp(sim.estProfitOrder)} (${formatRp(sim.estProfitUnit)}/porsi)`;
  el.kpiProfit.className = `text-[11px] font-semibold block mt-0.5 ${sim.estProfitOrder >= 0 ? "text-emerald-300" : "text-red-400"}`;

  // Waterfall Breakdown
  const rows = [
    { label: `Harga Normal Pesanan (${inputs.qty}x @ ${formatRp(sim.unitPrice)})`, val: formatRp(sim.grossOrderTotal), cls: "text-white" },
  ];
  if (inputs.menuDiscountPct > 0) {
    rows.push(
      { label: `Diskon Menu (${inputs.menuPromoLabel})`, val: `- ${formatRp(sim.menuDiscountAmount)}`, cls: "text-red-400" },
      { label: "Subtotal Setelah Diskon Menu (Dasar Voucher & Komisi)", val: formatRp(sim.discountedOrderTotal), cls: "text-zinc-200" }
    );
  }
  if (isGrab) {
    rows.push(
      {
        label: `${pkg.name} (${sim.totalCommissionPct.toFixed(1)}%)${inputs.fixedFee > 0 ? ` + Biaya ${formatRp(inputs.fixedFee)}` : ""}`,
        val: `- ${formatRp(sim.basePlatformFee)}`,
        cls: "text-amber-400",
      },
      { label: `PPN Jasa Aplikasi (${inputs.ppnPct}%)`, val: `- ${formatRp(sim.ppnAmount)}`, cls: "text-amber-400" },
      { label: "Uang Bersih Diterima (Net Payout)", val: formatRp(sim.netPayoutOrder), cls: "text-emerald-400 font-extrabold", total: true },
      {
        label: `Dikurangi HPP (${formatRp(sim.totalHpp)}) → Profit Bersih`,
        val: `${formatRp(sim.estProfitOrder)} (${formatRp(sim.estProfitUnit)}/porsi)`,
        cls: sim.estProfitOrder >= 0 ? "text-emerald-400 font-extrabold" : "text-red-400 font-extrabold",
        total: true,
      }
    );
  } else if (isGoFood && sim.isMenuMurah) {
    rows.push(
      { label: `Perkiraan Dibayar Pelanggan (~${inputs.qty}x @ ${formatRp(sim.unitPrice)})`, val: formatRp(sim.grossOrderTotal), cls: "text-zinc-300" },
      { label: "Terima Bersih Menu Murah (Sudah dipotong biaya layanan ~10%, tidak dipotong lagi)", val: formatRp(inputs.gofoodMenuMurahNet * inputs.qty), cls: "text-emerald-400 font-bold" }
    );
    if (inputs.gofoodAdsFee > 0) {
      rows.push({ label: "Iklan GoFood (Opsional)", val: `- ${formatRp(inputs.gofoodAdsFee)}`, cls: "text-amber-400" });
    }
    rows.push(
      { label: "Uang Bersih Diterima (Net Payout)", val: formatRp(sim.netPayoutOrder), cls: "text-emerald-400 font-extrabold", total: true },
      {
        label: `Dikurangi HPP (${formatRp(sim.totalHpp)}) → Profit Bersih`,
        val: `${formatRp(sim.estProfitOrder)} (${formatRp(sim.estProfitUnit)}/porsi)`,
        cls: sim.estProfitOrder >= 0 ? "text-emerald-400 font-extrabold" : "text-red-400 font-extrabold",
        total: true,
      }
    );
  } else if (isGoFood) {
    rows.push(
      {
        label: `Subsidi Maksimal PRO Merchant (75% dari ${formatRp(sim.buyerFoodDiscount)})`,
        val: `- ${formatRp(sim.merchantFoodSubsidy)}`,
        cls: "text-red-400",
      },
      { label: "Subsidi Ditanggung Gojek (25% — Info)", val: formatRp(sim.shopeeFoodSubsidy), cls: "text-gofood" },
      {
        label: `Komisi Dasar GoFood (${inputs.baseCommissionPct}%)${inputs.fixedFee > 0 ? ` + Biaya ${formatRp(inputs.fixedFee)}` : ""}`,
        val: `- ${formatRp(sim.basePlatformFee)}`,
        cls: "text-amber-400",
      },
      { label: `PPN Jasa Aplikasi (${inputs.ppnPct}%)`, val: `- ${formatRp(sim.ppnAmount)}`, cls: "text-amber-400" }
    );
    if (inputs.gofoodAdsFee > 0) {
      rows.push({ label: "Iklan GoFood (Opsional)", val: `- ${formatRp(inputs.gofoodAdsFee)}`, cls: "text-amber-400" });
    }
    rows.push(
      { label: "Uang Bersih Diterima (Net Payout)", val: formatRp(sim.netPayoutOrder), cls: "text-emerald-400 font-extrabold", total: true },
      {
        label: `Dikurangi HPP (${formatRp(sim.totalHpp)}) → Profit Bersih`,
        val: `${formatRp(sim.estProfitOrder)} (${formatRp(sim.estProfitUnit)}/porsi)`,
        cls: sim.estProfitOrder >= 0 ? "text-emerald-400 font-extrabold" : "text-red-400 font-extrabold",
        total: true,
      }
    );
  } else {
    rows.push(
      {
        label: `Subsidi Voucher Makanan Merchant (${bestFood ? `${bestFood.voucher.subsidyPct}% dari ${formatRp(sim.buyerFoodDiscount)}` : "0%"})`,
        val: `- ${formatRp(sim.merchantFoodSubsidy)}`,
        cls: "text-red-400",
      },
      { label: "Subsidi Voucher Makanan Ditanggung Shopee (Info)", val: formatRp(sim.shopeeFoodSubsidy), cls: "text-emerald-400" },
      {
        label: bestOngkir ? `Subsidi Gratis Ongkir (${bestOngkir.label}, min ${formatRb(bestOngkir.minSpend)})` : "Subsidi Gratis Ongkir Merchant",
        val: `- ${formatRp(sim.merchantOngkirSubsidy)}`,
        cls: sim.merchantOngkirSubsidy > 0 ? "text-red-400" : "text-zinc-400",
      },
      {
        label: `Komisi Dasar + ${inputs.addonName}${inputs.fixedFee > 0 ? ` + Biaya ${formatRp(inputs.fixedFee)}` : ""}`,
        val: `- ${formatRp(sim.basePlatformFee)}`,
        cls: "text-amber-400",
      },
      { label: `PPN Jasa Aplikasi (${inputs.ppnPct}%)`, val: `- ${formatRp(sim.ppnAmount)}`, cls: "text-amber-400" },
      { label: "Uang Bersih Diterima (Net Payout)", val: formatRp(sim.netPayoutOrder), cls: "text-emerald-400 font-extrabold", total: true },
      {
        label: `Dikurangi HPP (${formatRp(sim.totalHpp)}) → Profit Bersih`,
        val: `${formatRp(sim.estProfitOrder)} (${formatRp(sim.estProfitUnit)}/porsi)`,
        cls: sim.estProfitOrder >= 0 ? "text-emerald-400 font-extrabold" : "text-red-400 font-extrabold",
        total: true,
      }
    );
  }

  el.breakdownList.innerHTML = rows
    .map(
      (r) => `
      <div class="flex justify-between items-start gap-3 pb-2 ${r.total ? "pt-2 border-t border-borderline" : "border-b border-borderline/50"}">
        <dt class="text-zinc-300">${r.label}</dt>
        <dd class="font-mono font-semibold whitespace-nowrap ${r.cls}">${r.val}</dd>
      </div>`
    )
    .join("");

  if (isGrab) {
    const grabCards = [...pkg.details];
    if (el.chkGrabSuperDeals && el.chkGrabSuperDeals.checked) {
      const sdPct = Number(el.pctGrabSuperDeals.value) || 30;
      grabCards.push(
        `Super Deals Makan Malam (17.00–21.00): Diskon ${sdPct}% hidangan yang dipilih (100% ditanggung resto / Anda mendanai nilai diskon).`,
        "Durasi Super Deals: 8 Dec 2026 – 31 Dec 2026 (dapat keluar program promosi kapan saja setelah 3 hari)."
      );
    }
    el.pkgVoucherCount.textContent = `${grabCards.length} Ketentuan Program`;
    el.voucherList.innerHTML = grabCards
      .map(
        (d, idx) => `
        <div class="p-3 rounded-xl border border-grabfood/40 bg-surface/80 text-xs">
          <div class="font-bold text-grabfood mb-1">Ketentuan Program #${idx + 1}</div>
          <div class="text-zinc-300 text-[11px] leading-relaxed">${d}</div>
        </div>`
      )
      .join("");
    return;
  }

  if (isGoFood) {
    el.voucherList.innerHTML = pkg.details
      .map(
        (d, idx) => `
        <div class="p-3 rounded-xl border border-gofood/40 bg-surface/80 text-xs">
          <div class="font-bold text-gofood mb-1">Ketentuan GoFood #${idx + 1}</div>
          <div class="text-zinc-300 text-[11px] leading-relaxed">${d}</div>
        </div>`
      )
      .join("");
    return;
  }

  // Voucher Cards
  const foodCards = pkg.foodVouchers
    .map((v) => {
      const isActive = bestFood && bestFood.voucher.index === v.index;
      return `
      <div class="p-3 rounded-xl border ${isActive ? "border-accent bg-accent/10" : "border-borderline bg-surface/80"} text-xs">
        <div class="flex items-center justify-between gap-2 font-bold mb-1">
          <span class="text-white">#${v.index} ${v.name}${v.peakDays ? " *" : ""}</span>
          <span class="text-[10px] px-2 py-0.5 rounded-full ${isActive ? "bg-accent text-black" : "bg-card border border-borderline text-zinc-300"}">Subsidi ${v.subsidyPct}%</span>
        </div>
        <div class="text-zinc-400 text-[11px] leading-relaxed">
          Diskon: <strong class="text-zinc-200">${v.discountMin}%-${v.discountMax}%</strong> •
          Maks: <strong class="text-zinc-200">${formatRb(v.maxDiscountMin)}-${formatRb(v.maxDiscountMax)}</strong> •
          Min: <strong class="text-zinc-200">${v.minSpendMin === 0 ? "Rp 0" : `${formatRb(v.minSpendMin)}-${formatRb(v.minSpendMax)}`}</strong>
        </div>
      </div>`;
    })
    .join("");

  const ongkirCards = pkg.hasFreeShipping
    ? FREE_SHIPPING_VOUCHERS.map((o) => {
      const isActive = bestOngkir && bestOngkir.id === o.id;
      return `
        <div class="p-3 rounded-xl border border-l-4 border-l-sky-400 ${isActive ? "border-accent bg-accent/10" : "border-borderline bg-surface/80"} text-xs">
          <div class="flex items-center justify-between gap-2 font-bold mb-1">
            <span class="text-white">${o.label}</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full ${isActive ? "bg-accent text-black" : "bg-card border border-borderline text-sky-300"}">Subsidi ${formatRb(o.merchantSubsidy)}</span>
          </div>
          <div class="text-zinc-400 text-[11px]">Min. Belanja: <strong class="text-zinc-200">${formatRb(o.minSpend)}</strong></div>
        </div>`;
    }).join("")
    : "";

  el.voucherList.innerHTML = foodCards + ongkirCards;
}

function renderMarkupSimulator(pkg, inputs) {
  const offlinePrice = inputs.offlinePrice;
  const customPct = Math.max(0, Number(el.customMarkupPct.value) || 0);

  const modes =
    inputs.platform === "grabfood"
      ? [
        { label: "GrabFood Reguler (tanpa promo)", factor: 1, pkgOverride: GRAB_PACKAGES[0] },
        { label: "Reguler + Super Deals (30%)", factor: 0.7, pkgOverride: GRAB_PACKAGES[0] },
        { label: "Diskon Puas Booster (38%)", factor: 1, pkgOverride: GRAB_PACKAGES[1] },
        { label: "Booster 38% + Super Deals 30%", factor: 0.7, pkgOverride: GRAB_PACKAGES[1] },
      ]
      : inputs.platform === "gofood"
        ? [
          { label: "GoFood Reguler (tanpa PRO)", factor: 1, pkgOverride: GOFOOD_TIERS.gold, goPro: false, goProPct: 0 },
          { label: "Maksimal PRO (10% — Min)", factor: 1, pkgOverride: GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold, goPro: true, goProPct: 10 },
          { label: "Maksimal PRO Silver (30% — Max)", factor: 1, pkgOverride: GOFOOD_TIERS.silver, goPro: true, goProPct: 30 },
          { label: "Maksimal PRO Gold (45% — Max)", factor: 1, pkgOverride: GOFOOD_TIERS.gold, goPro: true, goProPct: 45 },
        ]
        : [
          { label: `${pkg.name} saja`, factor: 1, pkgOverride: pkg },
          { label: "+ Flash Sale (25%)", factor: 0.75, pkgOverride: pkg },
          { label: "+ Deals (35%)", factor: 0.65, pkgOverride: pkg },
          { label: "+ Flash Sale & Deals (51.25%)", factor: 0.4875, pkgOverride: pkg },
        ];

  el.markupSummaryGrid.innerHTML = modes
    .map((m) => {
      const tempInputs = {
        ...inputs,
        retentionFactor: m.factor,
        ...(m.goPro !== undefined ? { gofoodProActive: m.goPro, gofoodProPct: m.goProPct } : {}),
      };
      const minAppPrice = findOptimalUnitPrice(m.pkgOverride, tempInputs, offlinePrice, "500");
      const markupPct = offlinePrice > 0 ? ((minAppPrice - offlinePrice) / offlinePrice) * 100 : 0;
      return `
      <div class="p-3 rounded-xl bg-surface border border-borderline">
        <span class="text-[11px] font-semibold text-zinc-400 block">${m.label}</span>
        <strong class="text-base font-mono font-extrabold text-accent block mt-0.5">${formatRp(minAppPrice)}</strong>
        <span class="text-[11px] text-zinc-400">Min. markup <strong class="text-white">+${markupPct.toFixed(0)}%</strong> agar aman</span>
      </div>`;
    })
    .join("");

  const presetPcts = [0, 50, 85, 90, 100, 120, 150, 200];
  const allPcts = presetPcts.includes(customPct) ? presetPcts : [...presetPcts, customPct];

  el.markupTableBody.innerHTML = allPcts
    .map((pct) => {
      const unitAppPrice = Math.round(offlinePrice * (1 + pct / 100));
      const sim = simulateActive(pkg, inputs, unitAppPrice);
      const diff = sim.netPayoutUnit - offlinePrice;
      const isSafe = diff >= 0;
      const isCustom = !presetPcts.includes(pct);

      return `
      <tr data-app-price="${unitAppPrice}" class="hover:bg-surface/80 cursor-pointer transition" title="Klik untuk pakai harga ${formatRp(unitAppPrice)}">
        <td class="py-2.5 px-3 font-bold text-white">+${pct}%${isCustom ? ' <span class="text-[10px] px-1.5 py-0.5 rounded bg-accent/20 text-accent ml-1">Custom</span>' : ""}</td>
        <td class="py-2.5 px-3 font-bold text-white">${formatRp(unitAppPrice)}</td>
        <td class="py-2.5 px-3 text-zinc-300">${formatRp(sim.discountedOrderTotal / inputs.qty)}</td>
        <td class="py-2.5 px-3 text-red-400">${formatRp(sim.totalMerchantSubsidy / inputs.qty)}</td>
        <td class="py-2.5 px-3 text-amber-400">${formatRp(sim.totalPlatformFeeWithPpn / inputs.qty)}</td>
        <td class="py-2.5 px-3 font-bold text-white">${formatRp(sim.netPayoutUnit)}</td>
        <td class="py-2.5 px-3 font-bold ${isSafe ? "text-emerald-400" : "text-red-400"}">${isSafe ? "+" : ""}${formatRp(diff)}</td>
        <td class="py-2.5 px-3">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isSafe ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-red-500/20 text-red-300 border border-red-500/40"}">
            ${isSafe ? "AMAN" : "BONCOS"}
          </span>
        </td>
      </tr>`;
    })
    .join("");
}

function renderComparison(inputs) {
  const filtered = PACKAGES.filter((p) => {
    if (state.filter === "ongkir") return p.hasFreeShipping;
    if (state.filter === "no-ongkir") return !p.hasFreeShipping;
    return true;
  });

  el.compareTableBody.innerHTML = filtered
    .map((pkg) => {
      const sim = simulatePackage(pkg, inputs);
      const isSelected = pkg.id === state.selectedPkgId;
      const activeVoucher = sim.bestFood ? `#${sim.bestFood.voucher.index} (${sim.bestFood.params.discountPct}%)` : "Tidak ada";

      return `
      <tr data-pkg-id="${pkg.id}" class="cursor-pointer transition ${isSelected ? "bg-accent/10" : "hover:bg-surface/80"}">
        <td class="py-2.5 px-3 font-sans font-bold text-white">
          ${pkg.name}${pkg.hasPeakDay ? ' <span class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 ml-1">Peak Days</span>' : ""}
        </td>
        <td class="py-2.5 px-3 text-zinc-200 font-bold">${pkg.subsidyLabel}</td>
        <td class="py-2.5 px-3 text-zinc-300">${activeVoucher}</td>
        <td class="py-2.5 px-3 text-red-400">${formatRp(sim.merchantFoodSubsidy)}</td>
        <td class="py-2.5 px-3 text-zinc-300">${sim.merchantOngkirSubsidy > 0 ? formatRp(sim.merchantOngkirSubsidy) : "-"}</td>
        <td class="py-2.5 px-3 text-amber-400">${formatRp(sim.totalPlatformFeeWithPpn)}</td>
        <td class="py-2.5 px-3 font-bold text-white">${formatRp(sim.netPayoutOrder)}</td>
        <td class="py-2.5 px-3 font-bold ${sim.estProfitOrder >= 0 ? "text-emerald-400" : "text-red-400"}">${formatRp(sim.estProfitOrder)}</td>
      </tr>`;
    })
    .join("");
}

function getActivePackage(inputs) {
  if (inputs.platform === "gofood") {
    return GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold;
  }
  if (inputs.platform === "grabfood") {
    if (inputs.grabUseReguler && inputs.grabUseBooster) {
      return {
        id: "grab-both",
        name: "Komisi Dasar + Diskon Puas Booster",
        programRateLabel: `${inputs.baseCommissionPct}% + 38%`,
        isBooster: true,
        details: [
          `Komisi Dasar GrabFood (${inputs.baseCommissionPct}%) + Biaya Program Diskon Puas Booster (38%) = ${(inputs.baseCommissionPct + 38).toFixed(1)}%`,
          ...GRAB_PACKAGES[1].details,
        ],
      };
    }
    if (inputs.grabUseBooster) return GRAB_PACKAGES[1];
    if (inputs.grabUseReguler) return GRAB_PACKAGES[0];
    return {
      id: "grab-none",
      name: "Tanpa Program GrabFood",
      programRateLabel: "0%",
      isBooster: false,
      details: ["Belum ada program GrabFood yang dicentang."],
    };
  }
  return PACKAGES.find((p) => p.id === state.selectedPkgId) || PACKAGES[0];
}

function simulateAllPlatforms() {
  const targetNet = state.mode === "optimal"
    ? Math.max(0, Number(el.targetSettlement.value) || 0)
    : Math.max(0, Number(el.offlinePrice.value) || 0);
  const roundingStep = el.priceRounding ? el.priceRounding.value : "500";

  const platforms = [
    { key: "shopeefood", label: "ShopeeFood", color: "#EE4D2D", textClass: "text-shopeefood", borderClass: "border-shopeefood/40" },
    { key: "grabfood", label: "GrabFood", color: "#00B14F", textClass: "text-grabfood", borderClass: "border-grabfood/40" },
    { key: "gofood", label: "GoFood", color: "#EE2737", textClass: "text-gofood", borderClass: "border-gofood/40" },
  ];

  return platforms.map((p) => {
    const pInputs = getInputsForPlatform(p.key);
    const pPkg = getActivePackage(pInputs);
    const optimalUnitPrice =
      p.key === "gofood" && pInputs.gofoodMenuMurahActive
        ? Math.round(pInputs.gofoodMenuMurahNet / 0.9 / 100) * 100
        : findOptimalUnitPrice(pPkg, pInputs, targetNet, roundingStep);

    const overridePrice = state.crossCompareMode === "optimal" ? optimalUnitPrice : null;
    const sim = simulateActive(pPkg, pInputs, overridePrice);

    let schemeName = pPkg.name;
    if (p.key === "shopeefood" && pInputs.activePromos.length > 0) {
      schemeName += ` + ${pInputs.menuPromoLabel}`;
    } else if (p.key === "grabfood" && pInputs.activePromos.length > 0) {
      schemeName += ` + ${pInputs.menuPromoLabel}`;
    } else if (p.key === "gofood" && !pInputs.gofoodMenuMurahActive) {
      const tierCfg = GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold;
      schemeName = pInputs.gofoodProActive ? `Maksimal PRO ${tierCfg.shortName} (${pInputs.gofoodProPct}%)` : "GoFood Reguler";
    }

    return {
      ...p,
      inputs: pInputs,
      pkg: pPkg,
      schemeName,
      sim,
      optimalUnitPrice,
    };
  });
}

function renderCrossPlatformComparison() {
  if (!el.crossPlatformCards || !el.crossPlatformTableBody) return;
  const results = simulateAllPlatforms();
  const offlinePrice = Math.max(0, Number(el.offlinePrice.value) || 0);

  let bestIdx = 0;
  for (let i = 1; i < results.length; i++) {
    if (results[i].sim.netPayoutUnit > results[bestIdx].sim.netPayoutUnit) {
      bestIdx = i;
    }
  }

  el.crossPlatformCards.innerHTML = results
    .map((r, idx) => {
      const isWinner = idx === bestIdx;
      const isActive = r.key === state.platform;
      const diffOffline = r.sim.netPayoutUnit - offlinePrice;
      const safe = diffOffline >= 0;

      return `
      <div data-cross-platform="${r.key}"
        class="cursor-pointer rounded-2xl p-4 bg-surface border transition ${isActive ? "ring-2 ring-accent/70 " + r.borderClass : r.borderClass + " hover:border-zinc-500"}">
        <div class="flex items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full" style="background:${r.color}"></span>
            <span class="text-sm font-extrabold ${r.textClass}">${r.label}</span>
          </div>
          <div class="flex items-center gap-1.5">
            ${isWinner ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-accent text-black">PALING UNTUNG</span>' : ""}
            ${isActive ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-card border border-borderline text-zinc-200">Aktif</span>' : ""}
          </div>
        </div>
        <div class="text-[11px] text-zinc-400 truncate mb-2" title="${r.schemeName}">${r.schemeName}</div>
        <div class="flex items-baseline justify-between gap-2">
          <div>
            <span class="text-[10px] text-zinc-400 block">Net / Porsi</span>
            <strong class="text-lg font-mono font-extrabold ${r.sim.netPayoutUnit >= 0 ? "text-emerald-400" : "text-red-400"}">${formatRp(r.sim.netPayoutUnit)}</strong>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-zinc-400 block">vs Offline</span>
            <strong class="text-xs font-mono font-bold ${safe ? "text-emerald-400" : "text-red-400"}">${safe ? "+" : ""}${formatRp(diffOffline)}</strong>
          </div>
        </div>
        <div class="mt-2.5 pt-2 border-t border-borderline/60 flex items-center justify-between text-[11px]">
          <span class="text-zinc-400">Optimal App:</span>
          <strong class="font-mono text-accent">${formatRp(r.optimalUnitPrice)}</strong>
        </div>
      </div>`;
    })
    .join("");

  el.crossPlatformTableBody.innerHTML = results
    .map((r, idx) => {
      const isWinner = idx === bestIdx;
      const isActive = r.key === state.platform;
      const totalDiscAndSub = r.sim.menuDiscountAmount + r.sim.totalMerchantSubsidy;
      const profitCls = r.sim.estProfitOrder >= 0 ? "text-emerald-400" : "text-red-400";

      return `
      <tr data-cross-platform="${r.key}" class="cursor-pointer transition ${isActive ? "bg-accent/10" : "hover:bg-surface/80"}">
        <td class="py-2.5 px-3 font-sans">
          <div class="flex items-center gap-2 font-bold ${r.textClass}">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${r.color}"></span>
            <span>${r.label}</span>
            ${isWinner ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-extrabold">Terbaik</span>' : ""}
          </div>
          <div class="text-[11px] text-zinc-400 font-normal mt-0.5">${r.schemeName}</div>
        </td>
        <td class="py-2.5 px-3 font-bold text-white">${formatRp(r.sim.unitPrice)}</td>
        <td class="py-2.5 px-3 text-red-400">${formatRp(totalDiscAndSub)}</td>
        <td class="py-2.5 px-3 text-amber-400">${formatRp(r.sim.totalPlatformFeeWithPpn)}</td>
        <td class="py-2.5 px-3 font-bold text-white">${formatRp(r.sim.netPayoutOrder)}</td>
        <td class="py-2.5 px-3 font-bold text-emerald-400">${formatRp(r.sim.netPayoutUnit)}</td>
        <td class="py-2.5 px-3 font-bold ${profitCls}">${formatRp(r.sim.estProfitOrder)}</td>
        <td class="py-2.5 px-3 font-bold text-accent">${formatRp(r.optimalUnitPrice)}</td>
      </tr>`;
    })
    .join("");

  return results;
}

function renderCharts(crossResults) {
  if (typeof Chart === "undefined") return;
  const results = crossResults || simulateAllPlatforms();
  const offlinePrice = Math.max(0, Number(el.offlinePrice.value) || 0);

  // 1. Bar Chart: Komposisi Arus Dana 3 Platform
  const barCtx = document.getElementById("crossPlatformChart");
  if (barCtx) {
    const labels = results.map((r) => r.label);
    const netData = results.map((r) => Math.max(0, Math.round(r.sim.netPayoutOrder)));
    const feeData = results.map((r) => Math.max(0, Math.round(r.sim.totalPlatformFeeWithPpn)));
    const subData = results.map((r) => Math.max(0, Math.round(r.sim.menuDiscountAmount + r.sim.totalMerchantSubsidy)));

    if (crossPlatformChartInstance) {
      crossPlatformChartInstance.data.labels = labels;
      crossPlatformChartInstance.data.datasets[0].data = netData;
      crossPlatformChartInstance.data.datasets[1].data = feeData;
      crossPlatformChartInstance.data.datasets[2].data = subData;
      crossPlatformChartInstance.update("none");
    } else {
      crossPlatformChartInstance = new Chart(barCtx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            { label: "Net Payout", data: netData, backgroundColor: "#10b981", borderRadius: 6 },
            { label: "Komisi + PPN + Biaya", data: feeData, backgroundColor: "#f59e0b", borderRadius: 6 },
            { label: "Diskon + Subsidi Merchant", data: subData, backgroundColor: "#ef4444", borderRadius: 6 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: "#d4d4d8", font: { family: "Plus Jakarta Sans", size: 11 } },
            },
            tooltip: {
              callbacks: {
                label: (ctx) => `${ctx.dataset.label}: ${formatRp(ctx.parsed.y)}`,
              },
            },
          },
          scales: {
            x: {
              stacked: true,
              ticks: { color: "#e4e4e7", font: { family: "Plus Jakarta Sans", weight: "bold", size: 11 } },
              grid: { display: false },
            },
            y: {
              stacked: true,
              ticks: {
                color: "#a1a1aa",
                font: { family: "JetBrains Mono", size: 10 },
                callback: (v) => "Rp " + (v / 1000).toFixed(0) + "rb",
              },
              grid: { color: "rgba(39, 39, 47, 0.7)" },
            },
          },
        },
      });
    }
  }

  // 2. Line Chart: Sensitivitas Markup vs Harga Offline
  const lineCtx = document.getElementById("markupSensitivityChart");
  if (lineCtx) {
    const pcts = [0, 50, 85, 90, 100, 120, 150, 200];
    const labels = pcts.map((p) => `+${p}%`);

    const sfInputs = getInputsForPlatform("shopeefood");
    const sfPkg = getActivePackage(sfInputs);
    const grabInputs = getInputsForPlatform("grabfood");
    const grabPkg = getActivePackage(grabInputs);
    const goInputs = getInputsForPlatform("gofood");
    const goPkg = getActivePackage(goInputs);

    const sfSeries = pcts.map((p) => Math.round(simulateActive(sfPkg, sfInputs, Math.round(offlinePrice * (1 + p / 100))).netPayoutUnit));
    const grabSeries = pcts.map((p) => Math.round(simulateActive(grabPkg, grabInputs, Math.round(offlinePrice * (1 + p / 100))).netPayoutUnit));
    const goSeries = pcts.map((p) => Math.round(simulateActive(goPkg, goInputs, Math.round(offlinePrice * (1 + p / 100))).netPayoutUnit));
    const offlineSeries = pcts.map(() => Math.round(offlinePrice));

    if (markupSensitivityChartInstance) {
      markupSensitivityChartInstance.data.labels = labels;
      markupSensitivityChartInstance.data.datasets[0].data = sfSeries;
      markupSensitivityChartInstance.data.datasets[1].data = grabSeries;
      markupSensitivityChartInstance.data.datasets[2].data = goSeries;
      markupSensitivityChartInstance.data.datasets[3].data = offlineSeries;
      markupSensitivityChartInstance.update("none");
    } else {
      markupSensitivityChartInstance = new Chart(lineCtx, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "ShopeeFood",
              data: sfSeries,
              borderColor: "#EE4D2D",
              backgroundColor: "rgba(238,77,45,0.15)",
              tension: 0.25,
              borderWidth: 2.5,
              pointRadius: 3,
            },
            {
              label: "GrabFood",
              data: grabSeries,
              borderColor: "#00B14F",
              backgroundColor: "rgba(0,177,79,0.15)",
              tension: 0.25,
              borderWidth: 2.5,
              pointRadius: 3,
            },
            {
              label: "GoFood",
              data: goSeries,
              borderColor: "#EE2737",
              backgroundColor: "rgba(238,39,55,0.15)",
              tension: 0.25,
              borderWidth: 2.5,
              pointRadius: 3,
            },
            {
              label: "Target Offline",
              data: offlineSeries,
              borderColor: "#FACC15",
              borderDash: [6, 4],
              borderWidth: 2,
              pointRadius: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: {
            legend: {
              labels: { color: "#d4d4d8", font: { family: "Plus Jakarta Sans", size: 11 } },
            },
            tooltip: {
              callbacks: {
                label: (ctx) => `${ctx.dataset.label}: ${formatRp(ctx.parsed.y)}`,
              },
            },
          },
          scales: {
            x: {
              ticks: { color: "#a1a1aa", font: { family: "JetBrains Mono", size: 10 } },
              grid: { color: "rgba(39, 39, 47, 0.4)" },
            },
            y: {
              ticks: {
                color: "#a1a1aa",
                font: { family: "JetBrains Mono", size: 10 },
                callback: (v) => "Rp " + (v / 1000).toFixed(0) + "rb",
              },
              grid: { color: "rgba(39, 39, 47, 0.7)" },
            },
          },
        },
      });
    }
  }
}

function setCrossCompareMode(mode) {
  state.crossCompareMode = mode;
  const isCurrent = mode === "current";
  if (el.btnCrossModeCurrent && el.btnCrossModeOptimal) {
    el.btnCrossModeCurrent.className = isCurrent
      ? "px-3 py-1.5 rounded-lg text-xs font-bold bg-accent text-black transition"
      : "px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-300 hover:text-white transition";
    el.btnCrossModeOptimal.className = !isCurrent
      ? "px-3 py-1.5 rounded-lg text-xs font-bold bg-accent text-black transition"
      : "px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-300 hover:text-white transition";
  }
  const crossResults = renderCrossPlatformComparison();
  renderCharts(crossResults);
}

function updateAll() {
  const inputs = getInputs();
  state.platformSettings[state.platform] = {
    baseCommission: inputs.baseCommissionPct,
    fixedFee: inputs.fixedFee,
  };
  const activePkg = getActivePackage(inputs);

  if (state.mode === "optimal") {
    const targetNet = Math.max(0, Number(el.targetSettlement.value) || 0);
    const optPrice = findOptimalUnitPrice(activePkg, inputs, targetNet, el.priceRounding.value);
    el.optimalPriceResult.textContent = formatRp(optPrice);
    el.orderTotal.value = optPrice;
    inputs.unitPrice = optPrice;
    inputs.grossOrderTotal = optPrice * inputs.qty;
    inputs.discountedOrderTotal = Math.max(0, inputs.grossOrderTotal * inputs.retentionFactor);
    inputs.menuDiscountAmount = Math.max(0, inputs.grossOrderTotal - inputs.discountedOrderTotal);
  }

  syncMenuPromoUI(inputs);
  if (inputs.platform === "grabfood") renderPackageSelect();
  const sim = simulateActive(activePkg, inputs);
  renderDetail(sim, inputs);
  renderMarkupSimulator(activePkg, inputs);
  renderComparison(inputs);
  const crossResults = renderCrossPlatformComparison();
  renderCharts(crossResults);
}

function switchPlatform(platform) {
  state.platform = platform;
  const isSF = platform === "shopeefood";
  const isGrab = platform === "grabfood";
  const isGoFood = platform === "gofood";

  document.getElementById("btnPlatformSF").className = isSF
    ? "px-4 py-2 rounded-xl text-xs font-extrabold bg-shopeefood text-white shadow-lg shadow-orange-500/20 transition flex items-center gap-2"
    : "px-4 py-2 rounded-xl text-xs font-bold bg-surface border border-borderline text-zinc-300 hover:border-shopeefood transition flex items-center gap-2";

  document.getElementById("btnPlatformGrab").className = isGrab
    ? "px-4 py-2 rounded-xl text-xs font-extrabold bg-grabfood text-black shadow-lg shadow-emerald-500/20 transition flex items-center gap-2"
    : "px-4 py-2 rounded-xl text-xs font-bold bg-surface border border-borderline text-zinc-300 hover:border-grabfood transition flex items-center gap-2";

  document.getElementById("btnPlatformGoFood").className = isGoFood
    ? "px-4 py-2 rounded-xl text-xs font-extrabold bg-gofood text-white shadow-lg shadow-red-500/25 transition flex items-center gap-2"
    : "px-4 py-2 rounded-xl text-xs font-bold bg-surface border border-borderline text-zinc-300 hover:border-gofood transition flex items-center gap-2";

  document.getElementById("platformBadge").innerHTML = isSF
    ? 'Aktif: <strong class="text-shopeefood">ShopeeFood</strong> (8 Paket Exclusive + Flash Sale &amp; Deals)'
    : isGrab
      ? 'Aktif: <strong class="text-grabfood">GrabFood</strong> (Diskon Puas Booster 38% + Super Deals 30%)'
      : `Aktif: <strong class="text-gofood">GoFood</strong> (Maksimal PRO ${(GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold).shortName} ${(GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold).minPct}–${(GOFOOD_TIERS[state.gofoodTier] || GOFOOD_TIERS.gold).maxPct}% • Subsidi Gojek 25%)`;

  document.getElementById("baseCommLabel").textContent = isSF
    ? "Komisi Dasar ShopeeFood"
    : isGrab
      ? "Komisi Dasar GrabFood (Reguler)"
      : "Komisi Dasar GoFood";

  if (el.orderTotalLabel) {
    const pName = isSF ? "ShopeeFood" : isGrab ? "GrabFood" : "GoFood";
    el.orderTotalLabel.textContent = `Harga Menu Normal di ${pName} (per 1x item)`;
  }

  const savedSettings = state.platformSettings[platform] || { baseCommission: 20, fixedFee: isGoFood ? 1000 : 0 };
  el.baseCommission.value = savedSettings.baseCommission;
  el.fixedFee.value = savedSettings.fixedFee;

  document.getElementById("sfAddonBox").classList.toggle("hidden", !isSF);
  document.getElementById("grabProgramBox").classList.toggle("hidden", !isGrab);
  document.getElementById("gofoodAddonBox").classList.toggle("hidden", !isGoFood);
  document.getElementById("sfMenuPromoRows").classList.toggle("hidden", !isSF);
  document.getElementById("grabMenuPromoRows").classList.toggle("hidden", !isGrab);
  document.getElementById("gofoodMenuPromoRows").classList.toggle("hidden", !isGoFood);
  document.getElementById("sfExclusiveOptions").classList.toggle("hidden", !isSF);

  renderPackageSelect();
  updateAll();
}

function setGoFoodTier(tier, skipUpdate = false) {
  state.gofoodTier = tier === "silver" ? "silver" : "gold";
  const cfg = GOFOOD_TIERS[state.gofoodTier];

  if (el.btnGoFoodTierGold && el.btnGoFoodTierSilver) {
    el.btnGoFoodTierGold.className =
      state.gofoodTier === "gold"
        ? "px-2.5 py-1 rounded-md text-[11px] font-bold bg-gofood text-white transition"
        : "px-2.5 py-1 rounded-md text-[11px] font-semibold text-zinc-300 hover:text-white transition";
    el.btnGoFoodTierSilver.className =
      state.gofoodTier === "silver"
        ? "px-2.5 py-1 rounded-md text-[11px] font-bold bg-gofood text-white transition"
        : "px-2.5 py-1 rounded-md text-[11px] font-semibold text-zinc-300 hover:text-white transition";
  }

  if (el.gofoodProLabel) {
    el.gofoodProLabel.innerHTML = `Maksimal PRO ${cfg.shortName} <small class="text-zinc-400">(${cfg.minPct}–${cfg.maxPct}%, subsidi Gojek 25%)</small>`;
  }

  if (el.pctGoFoodMaksimalPro) {
    el.pctGoFoodMaksimalPro.max = cfg.maxPct;
    const curVal = Number(el.pctGoFoodMaksimalPro.value) || cfg.maxPct;
    if (state.gofoodTier === "silver" && curVal > 30) {
      el.pctGoFoodMaksimalPro.value = 30;
    } else if (state.gofoodTier === "gold" && curVal === 30) {
      el.pctGoFoodMaksimalPro.value = 45;
    }
  }

  if (!skipUpdate) {
    if (state.platform === "gofood") {
      document.getElementById("platformBadge").innerHTML =
        `Aktif: <strong class="text-gofood">GoFood</strong> (Maksimal PRO ${cfg.shortName} ${cfg.minPct}–${cfg.maxPct}% • Subsidi Gojek 25%)`;
      renderPackageSelect();
    }
    updateAll();
  }
}

// Mode & Qty Switchers
function switchMode(mode) {
  state.mode = mode;
  const isManual = mode === "manual";
  document.getElementById("panel-mode-manual").classList.toggle("hidden", !isManual);
  document.getElementById("panel-mode-optimal").classList.toggle("hidden", isManual);

  document.getElementById("tab-mode-manual").className = isManual
    ? "p-3 rounded-xl border-2 border-accent bg-accent/10 text-left transition"
    : "p-3 rounded-xl border border-borderline bg-surface hover:border-zinc-600 text-left transition";
  document.getElementById("tab-mode-optimal").className = !isManual
    ? "p-3 rounded-xl border-2 border-accent bg-accent/10 text-left transition"
    : "p-3 rounded-xl border border-borderline bg-surface hover:border-zinc-600 text-left transition";
  updateAll();
}

function setOrderQty(qty) {
  state.qty = qty;
  document.querySelectorAll(".qty-btn").forEach((btn) => {
    const active = Number(btn.dataset.qty) === qty;
    btn.className = active
      ? "qty-btn px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-accent text-black"
      : "qty-btn px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-card border border-borderline text-zinc-300 hover:border-accent";
  });
  updateAll();
}

// Saved Menus (localStorage)
function getSavedMenus() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function updateSavedCounter() {
  el.savedCount.textContent = getSavedMenus().length;
}

function saveCurrentMenu() {
  const inputs = getInputs();
  const list = getSavedMenus();
  list.unshift({
    id: Date.now(),
    platform: state.platform,
    name: inputs.productName,
    unitPrice: inputs.unitPrice,
    hpp: inputs.hppPerUnit,
    offline: inputs.offlinePrice,
    pkgId: state.selectedPkgId,
    baseCommission: inputs.baseCommissionPct,
    fixedFee: inputs.fixedFee,
    ppnEnabled: inputs.ppnEnabled,
    ppnPercent: Number(el.ppnPercent.value) || 11,
    flashSale: el.chkFlashSale.checked ? Number(el.pctFlashSale.value) : 0,
    deals: el.chkDeals.checked ? Number(el.pctDeals.value) : 0,
    grabReguler: el.chkGrabReguler ? el.chkGrabReguler.checked : true,
    grabBooster: el.chkGrabBooster ? el.chkGrabBooster.checked : true,
    grabSuperDeals: el.chkGrabSuperDeals && el.chkGrabSuperDeals.checked ? Number(el.pctGrabSuperDeals.value) : 0,
    gofoodTier: state.gofoodTier,
    gofoodPro: el.chkGoFoodMaksimalPro && el.chkGoFoodMaksimalPro.checked ? Number(el.pctGoFoodMaksimalPro.value) : 0,
    gofoodMenuMurah: el.chkGoFoodMenuMurah && el.chkGoFoodMenuMurah.checked ? Number(el.gofoodMenuMurahNet.value) : 0,
    gofoodAds: el.chkGoFoodAds && el.chkGoFoodAds.checked ? Number(el.gofoodAdsFee.value) : 0,
    customPromo: el.chkCustomPromo.checked ? Number(el.pctCustomPromo.value) : 0,
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
  updateSavedCounter();
  showToast(`Menu "${inputs.productName}" disimpan!`);
}

function openSavedMenusModal() {
  const list = getSavedMenus();
  el.savedMenusList.innerHTML = list.length
    ? list
      .map(
        (m) => `
      <div class="p-3 rounded-xl bg-surface border border-borderline flex items-center justify-between gap-3">
        <div>
          <div class="text-xs font-bold text-white">${m.name}</div>
          <div class="text-[11px] text-zinc-400">App: ${formatRp(m.unitPrice)} • Offline: ${formatRp(m.offline)} • HPP: ${formatRp(m.hpp)}</div>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="loadSavedMenu(${m.id})" class="px-2.5 py-1 rounded-lg bg-accent text-black text-[11px] font-bold">Muat</button>
          <button type="button" onclick="deleteSavedMenu(${m.id})" class="px-2 py-1 rounded-lg bg-red-500/20 text-red-300 text-[11px] font-bold">Hapus</button>
        </div>
      </div>`
      )
      .join("")
    : `<p class="text-xs text-zinc-400 text-center py-6">Belum ada menu tersimpan.</p>`;
  el.savedModal.classList.remove("hidden");
}

function closeSavedMenusModal() {
  el.savedModal.classList.add("hidden");
}

function loadSavedMenu(id) {
  const m = getSavedMenus().find((x) => x.id === id);
  if (!m) return;
  el.productName.value = m.name;
  el.orderTotal.value = m.unitPrice;
  el.hppTotal.value = m.hpp;
  el.offlinePrice.value = m.offline;
  state.selectedPkgId = m.pkgId || "standard";
  el.packageSelect.value = state.selectedPkgId;
  if (typeof m.ppnEnabled === "boolean") el.ppnEnabled.checked = m.ppnEnabled;
  if (m.ppnPercent !== undefined) el.ppnPercent.value = m.ppnPercent;

  el.chkFlashSale.checked = m.flashSale > 0;
  el.pctFlashSale.disabled = !(m.flashSale > 0);
  if (m.flashSale > 0) el.pctFlashSale.value = m.flashSale;

  el.chkDeals.checked = m.deals > 0;
  el.pctDeals.disabled = !(m.deals > 0);
  if (m.deals > 0) el.pctDeals.value = m.deals;

  if (el.chkGrabReguler && typeof m.grabReguler === "boolean") el.chkGrabReguler.checked = m.grabReguler;
  if (el.chkGrabBooster && typeof m.grabBooster === "boolean") el.chkGrabBooster.checked = m.grabBooster;
  if (el.chkGrabSuperDeals && m.grabSuperDeals !== undefined) {
    el.chkGrabSuperDeals.checked = m.grabSuperDeals > 0;
    el.pctGrabSuperDeals.disabled = !(m.grabSuperDeals > 0);
    if (m.grabSuperDeals > 0) el.pctGrabSuperDeals.value = m.grabSuperDeals;
  }

  if (m.gofoodTier) {
    setGoFoodTier(m.gofoodTier, true);
  }
  if (el.chkGoFoodMaksimalPro && m.gofoodPro !== undefined) {
    el.chkGoFoodMaksimalPro.checked = m.gofoodPro > 0;
    el.pctGoFoodMaksimalPro.disabled = !(m.gofoodPro > 0);
    if (m.gofoodPro > 0) el.pctGoFoodMaksimalPro.value = m.gofoodPro;
  }
  if (el.chkGoFoodMenuMurah && m.gofoodMenuMurah !== undefined) {
    el.chkGoFoodMenuMurah.checked = m.gofoodMenuMurah > 0;
    el.gofoodMenuMurahNet.disabled = !(m.gofoodMenuMurah > 0);
    if (m.gofoodMenuMurah > 0) el.gofoodMenuMurahNet.value = m.gofoodMenuMurah;
  }
  if (el.chkGoFoodAds && m.gofoodAds !== undefined) {
    el.chkGoFoodAds.checked = m.gofoodAds > 0;
    el.gofoodAdsFee.disabled = !(m.gofoodAds > 0);
    if (m.gofoodAds > 0) el.gofoodAdsFee.value = m.gofoodAds;
  }

  el.chkCustomPromo.checked = m.customPromo > 0;
  el.pctCustomPromo.disabled = !(m.customPromo > 0);
  if (m.customPromo > 0) el.pctCustomPromo.value = m.customPromo;

  const targetPlatform = m.platform || "shopeefood";
  if (m.baseCommission !== undefined || m.fixedFee !== undefined) {
    state.platformSettings[targetPlatform] = {
      baseCommission: m.baseCommission ?? 20,
      fixedFee: m.fixedFee ?? (targetPlatform === "gofood" ? 1000 : 0),
    };
  }
  closeSavedMenusModal();
  switchPlatform(targetPlatform);
  showToast(`Menu "${m.name}" dimuat!`);
}

function deleteSavedMenu(id) {
  const next = getSavedMenus().filter((x) => x.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  updateSavedCounter();
  openSavedMenusModal();
}

function copySummaryToClipboard() {
  const inputs = getInputs();
  const activePkg = getActivePackage(inputs);
  const sim = simulateActive(activePkg, inputs);
  const cross = simulateAllPlatforms();
  const platformLabel =
    inputs.platform === "shopeefood" ? "ShopeeFood" : inputs.platform === "grabfood" ? "GrabFood" : "GoFood";

  const lines = [
    `[${inputs.productName}] - ${platformLabel} (${activePkg.name})`,
    `Harga App (${inputs.qty}x): ${formatRp(sim.grossOrderTotal)} | Promo Menu: ${inputs.menuPromoLabel}`,
    `Diskon+Subsidi Merchant: ${formatRp(sim.menuDiscountAmount + sim.totalMerchantSubsidy)} | Komisi+PPN+Biaya: ${formatRp(sim.totalPlatformFeeWithPpn)}`,
    `Net Payout: ${formatRp(sim.netPayoutOrder)} (${formatRp(sim.netPayoutUnit)}/porsi) | Profit: ${formatRp(sim.estProfitOrder)}`,
    ``,
    `--- Perbandingan Lintas Platform (Net/Porsi | Optimal) ---`,
    ...cross.map(
      (r) => `${r.label}: ${formatRp(r.sim.netPayoutUnit)}/porsi | Optimal App: ${formatRp(r.optimalUnitPrice)}`
    ),
  ];
  navigator.clipboard.writeText(lines.join("\n")).then(() => showToast("Ringkasan 3 platform disalin ke clipboard!"));
}

function exportComparisonCSV() {
  const inputs = getInputs();
  const cross = simulateAllPlatforms();
  const lines = [
    "PERBANDINGAN LINTAS 3 PLATFORM",
    "Platform,Skema,Harga App,Diskon & Subsidi,Komisi+PPN+Biaya,Net Payout Order,Net Payout Porsi,Est Profit,Harga Optimal",
  ];
  for (const r of cross) {
    lines.push(
      [
        `"${r.label}"`,
        `"${r.schemeName}"`,
        Math.round(r.sim.unitPrice),
        Math.round(r.sim.menuDiscountAmount + r.sim.totalMerchantSubsidy),
        Math.round(r.sim.totalPlatformFeeWithPpn),
        Math.round(r.sim.netPayoutOrder),
        Math.round(r.sim.netPayoutUnit),
        Math.round(r.sim.estProfitOrder),
        Math.round(r.optimalUnitPrice),
      ].join(",")
    );
  }

  lines.push("");
  lines.push("PERBANDINGAN 8 PAKET EXCLUSIVE SHOPEEFOOD");
  lines.push("Paket,Subsidi,Voucher Aktif,Subsidi Makanan,Subsidi Ongkir,Komisi+PPN,Net Payout,Est Profit");
  const sfInputs = getInputsForPlatform("shopeefood");
  for (const pkg of PACKAGES) {
    const sim = simulatePackage(pkg, sfInputs);
    const vText = sim.bestFood ? `#${sim.bestFood.voucher.index} (${sim.bestFood.params.discountPct}%)` : "Tidak ada";
    lines.push(
      [
        `"${pkg.name}"`,
        `"${pkg.subsidyLabel}"`,
        `"${vText}"`,
        Math.round(sim.merchantFoodSubsidy),
        Math.round(sim.merchantOngkirSubsidy),
        Math.round(sim.totalPlatformFeeWithPpn),
        Math.round(sim.netPayoutOrder),
        Math.round(sim.estProfitOrder),
      ].join(",")
    );
  }
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `merchantcalc-simulasi-${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("File CSV lintas platform berhasil diunduh!");
}

function resetDefault() {
  state.platformSettings = {
    shopeefood: { baseCommission: 20, fixedFee: 0 },
    grabfood: { baseCommission: 20, fixedFee: 0 },
    gofood: { baseCommission: 20, fixedFee: 1000 },
  };
  el.productName.value = "Terang Bulan Coklat";
  el.hppTotal.value = 9000;
  el.offlinePrice.value = 14000;
  el.orderTotal.value = 26500;
  el.targetSettlement.value = 14000;
  el.ppnEnabled.checked = true;
  el.ppnPercent.value = 11;
  el.chkFlashSale.checked = false;
  el.pctFlashSale.disabled = true;
  el.pctFlashSale.value = 25;
  el.chkDeals.checked = false;
  el.pctDeals.disabled = true;
  el.pctDeals.value = 35;
  if (el.chkGrabReguler) el.chkGrabReguler.checked = true;
  if (el.chkGrabBooster) el.chkGrabBooster.checked = true;
  if (el.chkGrabSuperDeals) {
    el.chkGrabSuperDeals.checked = true;
    el.pctGrabSuperDeals.disabled = false;
    el.pctGrabSuperDeals.value = 30;
  }
  if (el.chkGoFoodMaksimalPro) {
    setGoFoodTier("gold", true);
    el.chkGoFoodMaksimalPro.checked = true;
    el.pctGoFoodMaksimalPro.disabled = false;
    el.pctGoFoodMaksimalPro.value = 45;
  }
  if (el.chkGoFoodMenuMurah) {
    el.chkGoFoodMenuMurah.checked = false;
    el.gofoodMenuMurahNet.disabled = true;
    el.gofoodMenuMurahNet.value = 19800;
  }
  if (el.chkGoFoodAds) {
    el.chkGoFoodAds.checked = false;
    el.gofoodAdsFee.disabled = true;
    el.gofoodAdsFee.value = 2000;
  }
  el.chkCustomPromo.checked = false;
  el.pctCustomPromo.disabled = true;
  el.pctCustomPromo.value = 10;
  el.scenarioMode.value = "max";
  el.isPeakDay.checked = false;
  el.useFreeShipping.checked = true;
  el.customMarkupPct.value = 180;
  state.selectedPkgId = "standard";
  el.packageSelect.value = "standard";
  setOrderQty(1);
  switchMode("manual");
  switchPlatform("shopeefood");
  showToast("Pengaturan dikembalikan ke default!");
}

// Event Listeners
document.getElementById("tab-mode-manual").addEventListener("click", () => switchMode("manual"));
document.getElementById("tab-mode-optimal").addEventListener("click", () => switchMode("optimal"));

document.querySelectorAll(".qty-btn").forEach((btn) => {
  btn.addEventListener("click", () => setOrderQty(Number(btn.dataset.qty)));
});

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchMode("manual");
    el.orderTotal.value = btn.dataset.amount;
    updateAll();
  });
});

[
  [el.chkFlashSale, el.pctFlashSale],
  [el.chkDeals, el.pctDeals],
  [el.chkGrabSuperDeals, el.pctGrabSuperDeals],
  [el.chkGoFoodMaksimalPro, el.pctGoFoodMaksimalPro],
  [el.chkGoFoodMenuMurah, el.gofoodMenuMurahNet],
  [el.chkGoFoodAds, el.gofoodAdsFee],
  [el.chkCustomPromo, el.pctCustomPromo],
].forEach(([chk, inp]) => {
  if (!chk || !inp) return;
  chk.addEventListener("change", () => {
    inp.disabled = !chk.checked;
    if (chk === el.chkGoFoodMenuMurah && chk.checked && el.chkGoFoodMaksimalPro) {
      el.chkGoFoodMaksimalPro.checked = false;
      el.pctGoFoodMaksimalPro.disabled = true;
    }
    if (chk === el.chkGoFoodMaksimalPro && chk.checked && el.chkGoFoodMenuMurah) {
      el.chkGoFoodMenuMurah.checked = false;
      el.gofoodMenuMurahNet.disabled = true;
    }
    updateAll();
  });
});

[
  el.productName,
  el.hppTotal,
  el.offlinePrice,
  el.orderTotal,
  el.targetSettlement,
  el.priceRounding,
  el.baseCommission,
  el.fixedFee,
  el.ppnEnabled,
  el.ppnPercent,
  el.pctFlashSale,
  el.pctDeals,
  el.pctGrabSuperDeals,
  el.pctGoFoodMaksimalPro,
  el.gofoodMenuMurahNet,
  el.gofoodAdsFee,
  el.pctCustomPromo,
  el.scenarioMode,
  el.isPeakDay,
  el.useFreeShipping,
  el.customMarkupPct,
].forEach((node) => {
  if (!node) return;
  node.addEventListener("input", updateAll);
  node.addEventListener("change", updateAll);
});

document.querySelectorAll('input[name="addon"]').forEach((r) => r.addEventListener("change", updateAll));
[el.chkGrabReguler, el.chkGrabBooster].forEach((chk) => {
  if (!chk) return;
  chk.addEventListener("change", () => {
    renderPackageSelect();
    updateAll();
  });
});

el.packageSelect.addEventListener("change", (e) => {
  if (state.platform !== "grabfood") {
    state.selectedPkgId = e.target.value;
    updateAll();
  }
});

el.compareTableBody.addEventListener("click", (e) => {
  const row = e.target.closest("tr[data-pkg-id]");
  if (!row) return;
  state.selectedPkgId = row.dataset.pkgId;
  el.packageSelect.value = state.selectedPkgId;
  updateAll();
});

if (el.crossPlatformCards) {
  el.crossPlatformCards.addEventListener("click", (e) => {
    const card = e.target.closest("[data-cross-platform]");
    if (!card) return;
    switchPlatform(card.dataset.crossPlatform);
  });
}

if (el.crossPlatformTableBody) {
  el.crossPlatformTableBody.addEventListener("click", (e) => {
    const row = e.target.closest("tr[data-cross-platform]");
    if (!row) return;
    switchPlatform(row.dataset.crossPlatform);
  });
}

if (el.btnCrossModeCurrent) {
  el.btnCrossModeCurrent.addEventListener("click", () => setCrossCompareMode("current"));
}

if (el.btnCrossModeOptimal) {
  el.btnCrossModeOptimal.addEventListener("click", () => setCrossCompareMode("optimal"));
}

el.markupTableBody.addEventListener("click", (e) => {
  const row = e.target.closest("tr[data-app-price]");
  if (!row) return;
  switchMode("manual");
  el.orderTotal.value = row.dataset.appPrice;
  updateAll();
  showToast(`Harga App diubah ke ${formatRp(Number(row.dataset.appPrice))}`);
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.className = "filter-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-surface border border-borderline text-zinc-300";
    });
    btn.className = "filter-btn px-3 py-1.5 rounded-full text-xs font-bold bg-accent text-black";
    state.filter = btn.dataset.filter;
    updateAll();
  });
});

// Konfigurasi Banner (bisa diisi imageUrl 1200x240 px atau teks default)
const SPONSOR_CONFIG = {
  enabled: true,
  badgeText: "Sponsor Partner",
  imageUrl: "banner-sponsor.png",
  targetUrl: "#markup-heading",
  subTag: "Promosikan Kemasan, Bahan Baku, atau Aplikasi Kasir Anda",
  title: "Ingin Produk atau Layanan Kuliner Anda Tampil di Sini?",
  description: "Ganti gambar banner Anda sendiri (1200×240 px) atau teks promo melalui pengaturan SPONSOR_CONFIG di app.js.",
  ctaLabel: "Cek Simulasi Markup",
};

function initSponsorBanner() {
  const section = document.getElementById("sponsor-banner-section");
  if (!section) return;
  if (!SPONSOR_CONFIG.enabled) {
    section.classList.add("hidden");
    return;
  }

  const badgeEl = document.getElementById("sponsor-badge-text");
  if (badgeEl) {
    badgeEl.innerHTML = `<i data-lucide="megaphone" class="w-3 h-3 text-accent"></i> ${SPONSOR_CONFIG.badgeText}`;
  }

  const imgWrapper = document.getElementById("sponsor-image-wrapper");
  const defaultWrapper = document.getElementById("sponsor-default-wrapper");
  const imgEl = document.getElementById("sponsor-banner-img");

  if (SPONSOR_CONFIG.imageUrl && SPONSOR_CONFIG.imageUrl.trim() !== "") {
    imgWrapper.href = SPONSOR_CONFIG.targetUrl || "#";
    imgEl.src = SPONSOR_CONFIG.imageUrl.trim();
    imgEl.onerror = function () {
      imgWrapper.classList.add("hidden");
      defaultWrapper.classList.remove("hidden");
    };
    imgWrapper.classList.remove("hidden");
    defaultWrapper.classList.add("hidden");
  } else {
    document.getElementById("sponsor-subtag").textContent = SPONSOR_CONFIG.subTag;
    document.getElementById("sponsor-title").textContent = SPONSOR_CONFIG.title;
    document.getElementById("sponsor-desc").textContent = SPONSOR_CONFIG.description;
    document.getElementById("sponsor-cta-label").textContent = SPONSOR_CONFIG.ctaLabel;
    document.getElementById("sponsor-cta-btn").href = SPONSOR_CONFIG.targetUrl || "#";
    imgWrapper.classList.add("hidden");
    defaultWrapper.classList.remove("hidden");
  }
}

function closeSponsorBanner() {
  const section = document.getElementById("sponsor-banner-section");
  if (section) section.classList.add("hidden");
}

// Init
initSponsorBanner();
renderPackageSelect();
updateSavedCounter();
updateAll();
if (window.lucide) lucide.createIcons();
