export default function AddTransaction({ action }) {
  return (
    <div className="flex flex-col bg-[#E5DFF5] rounded-xl p-3">
      <h4 className="mb-3 text-xl font-bold">Add A Transaction</h4>
      <form action={action} className="flex flex-col gap-5 rounded-xl  min-h-100">
        <div className="flex flex-col">
          <label className="text-md font-medium mb-2" htmlFor="transactionType">
            Transaction Type:
          </label>
          <select className="bg-[#FAF9FC] rounded-lg h-10 p-2" name="transactionType" id="transactionType">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-md font-medium mb-2" htmlFor="category">
            Category:
          </label>
          <select className="bg-[#FAF9FC] rounded-lg h-10 p-2" name="category" id="category">
            <option value="housing">Housing</option>
            <option value="food">Food</option>
            <option value="transportation">Transportation</option>
            <option value="miscellaneous">Miscellaneous</option>
            <option value="paycheck">Paycheck</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-md font-medium mb-2" htmlFor="description">
            Transaction Description
          </label>
          <input
            className="bg-[#FAF9FC] rounded-lg h-10 p-2"
            placeholder="Car Payment"
            type="text"
            id="description"
            name="description"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-md font-medium mb-2" htmlFor="amount">
            Amount:
          </label>
          <input
            className="bg-[#FAF9FC] rounded-lg h-10 p-2"
            name="amount"
            placeholder="$0.00"
            type="number"
            id="amount"
          />
        </div>
        <div className="flex flex-col">
          <label className="mb-2 text-md font-medium" htmlFor="date">
            Date:
          </label>
          <input className="bg-[#FAF9FC] rounded-lg h-10 p-2" type="date" name="date" id="date" />
        </div>
        <button className="bg-[#653BD7] w-25 h-10 text-white rounded-xl self-center">Add</button>
      </form>
    </div>
  );
}
