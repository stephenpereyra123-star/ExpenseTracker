import { FiArrowDown, FiArrowUp } from "react-icons/fi";
import { LuWallet } from "react-icons/lu";
import { HiMiniArrowSmallRight } from "react-icons/hi2";
import { BsDot } from "react-icons/bs";
import { Link } from "react-router";
import AddIcon from "./AddIcon";

export default function DashBoard({ expenses, incomes, balance, transactions }) {
  return (
    <div>
      <section className="text-center">
        <h1 className="text-2xl font-bold">DashBoard</h1>
        <p className="font-medium text-sm">Track your income and expenses</p>
      </section>
      <section className="mt-8">
        <ul className="flex flex-col items-center gap-10">
          <li className="expense-sub-cards">
            <LuWallet className="text-[#653BD7] dashboard-icons" />
            <h2 className="text-xs col-span-2 md:text-sm">Balance</h2>
            <p className="transactions-total">${balance}</p>
          </li>
          <li className="expense-sub-cards">
            <FiArrowDown className="text-[#10B981] dashboard-icons" />
            <h2 className="text-xs col-span-2 md:text-sm">Income</h2>
            <p className="transactions-total">${incomes}</p>
          </li>
          <li className="expense-sub-cards">
            <FiArrowUp className="text-[#F43F5E] dashboard-icons " />
            <h2 className="text-xs md:text-sm">Expense's</h2>
            <p className="transactions-total">${expenses}</p>
          </li>
        </ul>
      </section>

      <section className="bg-[#FAF9FC] p-3 rounded-lg mt-4">
        <div className="flex justify-between">
          <h3 className="text-xl font-medium">Recent Transaction</h3>
          <Link to="/transaction" className="text-[#653BD7]">
            View All <HiMiniArrowSmallRight className="inline" />
          </Link>
        </div>

        <ul className="mt-3 flex flex-col gap-6">
          {transactions.map((tAction) => (
            <li key={tAction.id} className="flex justify-center border-b pb-3 border-gray-300">
              <AddIcon tAction={tAction.category} />
              <p className="grow-2 ml-2">
                <span className="font-bold text-sm md:text-base">{tAction.description}</span>
                <span className="text-xs flex text-gray">
                  <span className="md:text-sm">{tAction.transactionType}</span> <BsDot className="inline text-xl" />
                  <span className="md:text-sm">{tAction.date}</span>
                </span>
              </p>
              <p className="md:text-xl">${tAction.amount}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
