import { Route, Routes, Navigate } from "react-router";
import { useState } from "react";
import { v4 as uuid } from "uuid";
import "./App.css";

import Transaction from "./Transaction";
import DashBoard from "./DashBoard";
import Categories from "./Categories";
import AddTransaction from "./AddTransaction";
import { convertDate } from "./utility";
import NavBar from "./NavBar";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(0);

  function handleSubmit(formData) {
    const [transactionType, category, description, amount, date] = formData.values();
    const convertedDate = convertDate(date);

    if (transactionType === "income") {
      setBalance((balance) => balance + Number(amount));
    } else if (transactionType === "expense") {
      setBalance((balance) => balance - Number(amount));
    }

    setTransactions([
      ...transactions,
      {
        transactionType: transactionType,
        category: category,
        description: description,
        amount: Number(amount),
        date: convertedDate,
        id: uuid(),
      },
    ]);
  }

  const expenses = transactions
    .filter((transact) => transact.transactionType === "expense")
    .map((tran) => tran.amount)
    .reduce((accumulator, currentValue) => accumulator + currentValue, 0);

  const incomes = transactions
    .filter((transact) => transact.transactionType === "income")
    .map((tran) => tran.amount)
    .reduce((accumulator, currentValue) => accumulator + currentValue, 0);

  return (
    <div className="lg:flex lg:min-h-screen">
      <NavBar />
      <main className="p-2 bg-[#F5F3FC] grow-2 lg:min-h-[100%]">
        <Routes>
          <Route
            index
            element={<DashBoard expenses={expenses} incomes={incomes} balance={balance} transactions={transactions} />}
          />
          <Route
            path="transaction"
            element={
              <Transaction transactions={transactions} setTransactions={setTransactions} setBalance={setBalance} />
            }
          />
          <Route path="categories" element={<Navigate to="/categories/housing" replace />} />
          <Route path="categories/:category" element={<Categories transactions={transactions} />} />
          <Route path="addTransaction" element={<AddTransaction action={handleSubmit} />} />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
