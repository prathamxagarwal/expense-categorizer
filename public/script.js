function getCategory(text) {
  text = text.toLowerCase();

  if (text.includes("swiggy") || text.includes("zomato")) return "Food";
  if (text.includes("uber") || text.includes("ola")) return "Travel";
  if (text.includes("flipkart") || text.includes("amazon")) return "Shopping";

  return "Others";
}

function addExpense() {
  const amount = document.getElementById("amount").value;
  const description = document.getElementById("description").value;

  const category = getCategory(description);

  fetch("/add-expense", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, description, category })
  })
    .then(res => res.json())
    .then(data => displayExpenses(data.expense));
}

function displayExpenses(expenses) {
  const list = document.getElementById("expenseList");
  const totalEl = document.getElementById("total");

  list.innerHTML = "";
  let total = 0;

  expenses.forEach((e, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${e.description} - ₹${e.amount} (${e.category})
      <button onclick="deleteExpense(${index})">❌</button>
    `;

    list.appendChild(li);
    total += Number(e.amount);
  });

  totalEl.textContent = total;
}

function deleteExpense(index) {
  fetch(`/delete-expense/${index}`, {
    method: "DELETE"
  })
    .then(res => res.json())
    .then(data => displayExpenses(data.expense));
}
