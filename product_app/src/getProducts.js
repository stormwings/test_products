export async function getProducts() {
  const res = await fetch("http://localhost:8000/products");
  const data = await res.json();

  return data;
}

export async function sendReview(productId, reviewData) {
  const res = await fetch(
    `http://localhost:8000/products/${productId}/reviews`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reviewData),
    }
  );

  const data = await res.json();
  return data;
}
