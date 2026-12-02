import { Link, useParams } from "react-router";
import { BsDot } from "react-icons/bs";
import { AiTwotoneDelete } from "react-icons/ai";
import AddIcon from "./AddIcon";

export default function Categories({ transactions }) {
  const { category } = useParams();

  const filteredTransactions = category ? transactions.filter((t) => t.category === category) : transactions;

  return (
    <section>
      <div className="flex justify-evenly">
        <Link to="/categories/housing" className="text-xs border p-1 rounded-lg text-center hover:bg-[#5E508F] md:w-30">
          Housing
        </Link>
        <Link to="/categories/food" className="text-xs border p-1 rounded-lg text-center hover:bg-[#5E508F] md:w-30">
          Food
        </Link>
        <Link
          to="/categories/transportation"
          className="text-xs border p-1 rounded-lg text-center hover:bg-[#5E508F] md:w-30"
        >
          Transportation
        </Link>
        <Link
          to="/categories/miscellaneous"
          className="text-xs border p-1 rounded-lg text-center hover:bg-[#5E508F] md:w-30"
        >
          Miscellaneous
        </Link>
        <Link
          to="/categories/paycheck"
          className="text-xs border p-1 rounded-lg text-center hover:bg-[#5E508F] md:w-30"
        >
          Paycheck
        </Link>
      </div>

      <ul className="mt-5">
        {filteredTransactions.map((tAction) => (
          <li key={tAction.id} className="flex justify-center border-b pb-3 border-gray-300">
            <AddIcon tAction={tAction.category} />
            <p className="grow-2 ml-2">
              <span className="font-bold text-sm md:text-base">{tAction.description}</span>
              <span className="text-xs flex text-gray">
                <span className="md:text-sm">{tAction.transactionType}</span> <BsDot className="inline text-xl" />
                <span className="md:text-sm">{tAction.date}</span>
              </span>
            </p>
            <p className="flex flex-col">
              <span className="md:text-xl">${tAction.amount}</span>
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
  );
}
