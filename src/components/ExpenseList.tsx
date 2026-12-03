import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";
import ExpenseItem from "./ExpenseItem";

const ExpenseList = () => {
  const { state } = useBudget();

  const isEmpty = useMemo(() => {
    return state.expenses.length === 0;
  }, [state.expenses]);

  return (
    <div className="mt-10">
      {isEmpty ? (
        <p className="text-center text-gray-500 text-2xl font-bold">No hay gastos registrados.</p>
      ) : (
        <>
          <p className="text-center text-gray-500 text-2xl font-bold mb-5">Gastos registrados:</p>
          {state.expenses.map(expense => (
            <ExpenseItem key={expense.id} expense={expense} />
          ))}
        </>
      )}
    </div>
  );
};

export default ExpenseList;
