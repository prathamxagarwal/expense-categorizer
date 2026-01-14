import express from "express";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

let expense = [];

app.post("/add-expense", (req, res) => {
  const { amount, description, category } = req.body;

  expense.push({ amount, description, category });
  res.json({ success: true, expense });
});

app.get("/expense", (req, res) => {
  res.json(expense);
});

app.delete("/delete-expense/:index", (req, res) => {
  const index = req.params.index;
  expense.splice(index, 1);
  res.json({ success: true, expense });
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
