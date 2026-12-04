import { useEffect, useState } from "react";
import DatePicker from "react-date-picker";
import { toast } from "react-toastify";
import { categories } from "../data/expenseCategories";
import { useBudget } from "../hooks/useBudget";
import type { ExpenseDraft, Value } from "../types";

const ExpenseForm = () => {
  const { state, dispatch, availableBudget } = useBudget();

  const [expense, setExpense] = useState<ExpenseDraft>({
    expenseName: "",
    expenseAmount: 0,
    expenseCategory: "",
    expenseDate: new Date(),
  });
  const [previousAmount, setPreviousAmount] = useState<number>(0);

  useEffect(() => {
    if (state.expenseEditing) {
      setExpense(state.expenseEditing);
      setPreviousAmount(state.expenseEditing.expenseAmount);
    }
  }, [state.expenseEditing]);

  const handleReset = () => {
    setExpense({
      expenseName: "",
      expenseAmount: 0,
      expenseCategory: "",
      expenseDate: new Date(),
    });
    setPreviousAmount(0);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setExpense({
      ...expense,
      [name]: name === "expenseAmount" ? Number(value) : value,
    });
  };

  const handleDateChange = (value: Value) => {
    if (value instanceof Date) {
      setExpense({
        ...expense,
        expenseDate: value,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (Object.values(expense).includes("") || expense.expenseAmount <= 0) {
      toast.error("Todos los campos son obligatorios y la cantidad debe ser mayor a 0");
      return;
    }

    if (expense.expenseAmount - previousAmount > availableBudget) {
      toast.error("No tienes suficiente presupuesto disponible para este gasto");
      return;
    }

    if (state.expenseEditing) {
      dispatch({ type: "UPDATE_EXPENSE", payload: { expense: { ...expense, id: state.expenseEditing.id } } });
    } else {
      dispatch({ type: "ADD_EXPENSE", payload: { expense } });
    }
    handleReset();
    dispatch({ type: "HIDE_MODAL" });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <legend className="uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2">
        {state.expenseEditing ? "Editar Gasto" : "Nuevo Gasto"}
      </legend>
      <div className="flex flex-col gap-2">
        <label htmlFor="expenseName" className="text-xl">
          Nombre Gasto:
        </label>
        <input
          type="text"
          id="expenseName"
          className="bg-slate-100 p-2"
          name="expenseName"
          value={expense.expenseName}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="expenseAmount" className="text-xl">
          Cantidad:
        </label>
        <input
          type="number"
          id="expenseAmount"
          className="bg-slate-100 p-2"
          name="expenseAmount"
          value={expense.expenseAmount}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="expenseCategory" className="text-xl">
          Categoría:
        </label>
        <select
          id="expenseCategory"
          className="bg-slate-100 p-2"
          name="expenseCategory"
          value={expense.expenseCategory}
          onChange={handleChange}
        >
          <option value="">Selecciona una categoría</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="expenseDate" className="text-xl">
          Fecha:
        </label>
        <DatePicker
          id="expenseDate"
          className="bg-slate-100 p-2 border-0"
          value={expense.expenseDate}
          onChange={handleDateChange}
        />
      </div>
      <input
        type="submit"
        value={state.expenseEditing ? "Guardar Cambios" : "Añadir Gasto"}
        className="bg-blue-600 w-full p-2 text-white uppercase font-bold cursor-pointer rounded-lg mt-5"
      />
    </form>
  );
};

export default ExpenseForm;
