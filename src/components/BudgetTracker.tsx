import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { useBudget } from "../hooks/useBudget";
import AmountDisplay from "./AmountDisplay";

import "react-circular-progressbar/dist/styles.css";

const BudgetTracker = () => {
  const { state, availableBudget, spentBudget, dispatch } = useBudget();

  const percentageSpent = ((spentBudget / state.budget) * 100).toFixed(0);

  const handleRestApp = () => {
    if (confirm("¿Estás seguro de que deseas reiniciar la aplicación?")) {
      dispatch({ type: "RESET_APP" });
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <CircularProgressbar
          value={Number(percentageSpent)}
          text={`${percentageSpent}%`}
          styles={buildStyles({
            pathColor: "#3b82f6",
            trailColor: "#F5F5F5",
            textSize: "16px",
            textColor: "#3b82f6",
          })}
        />
      </div>
      <div className="flex flex-col justify-center items-center gap-8">
        <button
          type="button"
          className="bg-pink-600 w-full p-2 text-white uppercase font-bold cursor-pointer"
          onClick={handleRestApp}
        >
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
