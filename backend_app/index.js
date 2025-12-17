const express = require("express");
const app = express();
const port = 8000;
const cors = require("cors");

app.use(cors());
app.use(express.json());

// `GET /products` - Returns a list of products. Each product has an `id`, `name`, and an array of `reviews`.

const products = [
  {
    id: 1,
    name: "joystick",
    price: 100,
    reviews: [{ reviewer: "Mariano", rating: 5, comment: "works well!!" }],
  },
  {
    id: 2,
    name: "computer",
    price: 5000,
    reviews: [
      { reviewer: "Florencia", rating: 5, comment: "excelent producto" },
    ],
  },
];

app.get("/products", (req, res) => {
  res.json({ isSuccess: true, data: { products } });
});

// `POST /products/:id/reviews` - Accepts a review object `{ reviewer: string, rating: number (1-5), comment: string }` and adds it to the product’s reviews.

app.post("/products/:id/reviews", (req, res) => {
  const id = parseInt(req.params.id);
  const { reviewer, rating, comment } = req.body;

  if (!reviewer) {
    return res
      .status(400)
      .json({ isSuccess: false, message: "reviewer required" });
  }

  if (!comment) {
    return res
      .status(400)
      .json({ isSuccess: false, message: "comment required" });
  }

  if (!rating || rating < 1 || rating > 5) {
    return res
      .status(400)
      .json({ isSuccess: false, message: "ratting must be between 1 and 5" });
  }

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ isSuccess: false, message: "not found" });
  }

  product.reviews.push({ reviewer, rating, comment });

  res.status(201).json({ isSuccess: true, data: { product } });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

module.exports = app;
