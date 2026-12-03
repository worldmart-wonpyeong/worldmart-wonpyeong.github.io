// Newly photographed products for the main WorldMart catalog.
const addedProducts = {
  cosmetics: [
    { name:"콜게이트 맥시멈 프로텍션 치약 175g", zh:"Colgate Maximum Protection 牙膏 175g", price:null, img:"img/new-26654.jpg" },
    { name:"플랜트 베이스드 멀티액션 치약 200g", zh:"植物基 多效牙膏 200g", price:null, img:"img/new-26655.jpg" },
  ],
  khsauce: [
    { g:"소스", name:"캄푸드 스위트 칠리소스", zh:"Camfood 甜辣酱", price:null, img:"img/new-26656.jpg" },
    { g:"소스", name:"캄푸드 스위트 소이빈 페이스트", zh:"Camfood 甜黄豆酱", desc:"300g", price:null, img:"img/new-26657.jpg" },
  ],
  mmfood: [
    { g:"과자", name:"원샬 더블 프라이드 빈", zh:"One Shal 双炸豆", price:null, img:"img/new-26652.jpg" },
    { g:"절임 찻잎(라펫)", name:"포우훙 절임 찻잎 달콤한맛", zh:"Pho Htaung 甜味腌茶叶", price:null, img:"img/new-26645.jpg" },
    { g:"절임 찻잎(라펫)", name:"포우훙 절임 찻잎 매운맛", zh:"Pho Htaung 辣味腌茶叶", price:null, img:"img/new-26646.jpg" },
  ],
  snack: [
    { name:"밀크 쫀득 아몬드 300g", zh:"牛奶嚼劲杏仁 300g", price:null, img:"img/new-26658.jpg" },
    { name:"왕왕 센베이 105g", zh:"旺旺仙贝 105g", price:null, img:"img/new-26644.jpg" },
  ],
  seeds: [
    { name:"라오제커우 해바라기씨 235g", zh:"老街口 香瓜子 235g", price:null, img:"img/new-26659.jpg" },
    { name:"라오제커우 해바라기씨 원향 235g", zh:"老街口 原味瓜子 235g", price:null, img:"img/new-26660.jpg" },
  ],
};

const newArrivals = CATEGORIES.find(item => item.id === "newcn");
if (newArrivals) {
  const addedAt = "2026-12-03T00:00:00+09:00";
  newArrivals.items.push(...Object.values(addedProducts).flat().map(item => ({ ...item, addedAt })));
}

for (const [categoryId, items] of Object.entries(addedProducts)) {
  const category = CATEGORIES.find(item => item.id === categoryId);
  if (category) category.items.push(...items);
}
renderChips();
render();

