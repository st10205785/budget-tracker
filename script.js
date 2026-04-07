// Initialize
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
  const balanceEl = document.getElementById("balance");
  const incomeEl = document.getElementById("income");
  const expenseEl = document.getElementById("expense");
  const transactionsEl = document.getElementById("transactions");

  let balance = 0, income = 0, expense = 0;

  transactionsEl.innerHTML = "";

  transactions.forEach((t, index) => {
    balance += t.amount;
    if (t.amount > 0) income += t.amount;
    else expense += t.amount;

    const li = document.createElement("li");
    li.classList.add(t.amount > 0 ? "income-item" : "expense-item");
    li.innerHTML = `${t.desc} <span>R${t.amount}</span> <button onclick="deleteTransaction(${index})">❌</button>`;
    transactionsEl.appendChild(li);
  });

  balanceEl.innerText = balance;
  incomeEl.innerText = income;
  expenseEl.innerText = expense;
}

function addTransaction() {
  const desc = document.getElementById("description").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (desc === "" || isNaN(amount)) {
    alert("Enter valid info");
    return;
  }

  transactions.push({ desc, amount });
  localStorage.setItem("transactions", JSON.stringify(transactions));

  document.getElementById("description").value = "";
  document.getElementById("amount").value = "";

  updateUI();
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateUI();
}

// Initial render
updateUI();