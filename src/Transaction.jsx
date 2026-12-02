import { SlBriefcase } from "react-icons/sl";
import { BsDot } from "react-icons/bs";
import { AiTwotoneDelete } from "react-icons/ai";
import { Link } from "react-router";
import AddIcon from "./AddIcon";

export default function About({ transactions, setTransactions, setBalance }) {
  return (
    <div>
      <div>
        <Link to="/addTransaction">
          <button className="border p-1 rounded-lg">Add Transaction</button>
        </Link>
      </div>

      <section className="bg-[#FAF9FC] p-3 rounded-lg mt-4">
        <div className="flex justify-between">
          <h3 className="text-xl font-medium">Recent Transaction</h3>
        </div>
        <ul className="mt-3 flex flex-col gap-6">
          {transactions.map((tAction) => (
            <li key={tAction.id} className="flex justify-center border-b pb-3 border-gray-300">
              <AddIcon tAction={tAction.category} />
              <p className="grow-2 ml-2">
                <span className="font-bold text-sm">{tAction.description}</span>
                <span className="text-xs flex text-gray">
                  <span>{tAction.transactionType}</span> <BsDot className="inline text-xl" />
                  <span>{tAction.date}</span>
                </span>
              </p>
              <p className="flex flex-col">
                <span>${tAction.amount}</span>
                <span className="self-end">
                  <AiTwotoneDelete
                    onClick={() => {
                      setBalance((balance) => balance - Number(tAction.amount));
                      setTransactions(transactions.filter((a) => a.id !== tAction.id));
                    }}
                    className="text-xl mt-2 cursor-pointer"
                  />
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
