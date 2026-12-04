import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";
import AmountDisplay from "./AmountDisplay";

const BudgetTracker = () => {
  const { state } = useBudget();

  const availableBudget = useMemo(() => {
    return state.budget - state.expenses.reduce((total, expense) => total + expense.expenseAmount, 0);
  }, [state.budget, state.expenses]);

  const spentBudget = useMemo(() => {
    return state.expenses.reduce((total, expense) => total + expense.expenseAmount, 0);
  }, [state.expenses]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <img src="/grafico.jpg" alt="Gráfico de Gastos" />
      </div>
      <div className="flex flex-col justify-center items-center gap-8">
        <button type="button" className="bg-pink-600 w-full p-2 text-white uppercase font-bold cursor-pinter">
          Resetear App
        </button>
        <AmountDisplay label="Presupuesto" amount={state.budget} />
        <AmountDisplay label="Disponible" amount={availableBudget} />
        <AmountDisplay label="Gastado" amount={spentBudget} />
      </div>
    </div>
  );
};

export default BudgetTracker;
