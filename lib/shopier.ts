// Manavgat Butik — Shopier API adapter
// YALNIZ server tarafında import edilir.

const BASE_URL = "https://api.shopier.com/v1";

function headers() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.SHOPIER_PAT}`,
  };
}

export interface ShopierProduct {
  id: string;
  url: string;
}

export interface ProductPayload {
  nameTr: string;
  descriptionTr: string;
  price: number;
  stockQuantity: number;
  imageUrls: string[]; // max 5, Storage public URL
}

function buildBody(p: ProductPayload) {
  return {
    title: p.nameTr,
    description: p.descriptionTr,
    type: "physical",
    priceData: { currency: "TRY", price: String(p.price.toFixed(2)) },
    stockQuantity: p.stockQuantity,
    shippingPayer: "buyerPays",
    media: p.imageUrls.slice(0, 5).map((url, i) => ({ type: "image", url, placement: i + 1 })),
  };
}

export async function createProduct(p: ProductPayload): Promise<ShopierProduct> {
  const res = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(buildBody(p)),
  });
  if (!res.ok) throw new Error(`Shopier create failed: ${res.status} ${await res.text()}`);
  return res.json();
}

export async function updateProduct(
  shopierProductId: string,
  p: ProductPayload,
): Promise<ShopierProduct> {
  const res = await fetch(`${BASE_URL}/products/${shopierProductId}`, {
    method: "PUT",
    headers: headers(),
    body: JSON.stringify(buildBody(p)),
  });
  if (!res.ok) throw new Error(`Shopier update failed: ${res.status} ${await res.text()}`);
  return res.json();
}

export async function deleteProduct(shopierProductId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/products/${shopierProductId}`, {
    method: "DELETE",
    headers: headers(),
  });
  if (!res.ok) throw new Error(`Shopier delete failed: ${res.status} ${await res.text()}`);
}
