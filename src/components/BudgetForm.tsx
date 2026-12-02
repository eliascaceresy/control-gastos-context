import { useMemo, useState, type SubmitEvent } from "react";
import { useBudget } from "../hooks/useBudget";

const BudgetForm = () => {
  const [budget, setBudget] = useState(0);
  const { dispatch } = useBudget();

  const isValidBudget = useMemo(() => {
    return budget <= 0 || isNaN(budget);
  }, [budget]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    dispatch({ type: "SET_BUDGET", payload: { budget } });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="flex flex-col space-y-5">
        <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
          Definir Presupuesto
        </label>
        <input
          type="number"
          id="budget"
          className="w-full bg-gray-50 border border-gray-200 p-2"
          name="budget"
          onChange={e => setBudget(Number(e.target.value))}
          value={budget}
        />
      </div>
      <input
        type="submit"
        value="Definir Presupuesto"
        className="bg-blue-600 text-white cursor-pointer p-2 font-bold uppercase hover:bg-blue-700 w-full disabled:bg-gray-400"
        disabled={isValidBudget}
      />
    </form>
  );
};

export default BudgetForm;
