import { useContext } from "react";
import { toast } from "react-toastify";
import { todocontext } from "../Wrapper";

const Read = () => {
  const [todos, setTodos] = useContext(todocontext);

  // Delete Todo
  const deleteHandler = (id) => {
    const newTodos = todos.filter((val) => val.id !== id);

    setTodos(newTodos);
    toast.error("Task deleted!");
  };

  // Update Todo
  const updateHandler = (val) => {
    const data = prompt("Update task", val.title);

    if (data === null) return;

    if (data.trim() === "") {
      toast.warning("Task title cannot be empty!");
      return;
    }

    const updatedTodos = todos.map((item) =>
      item.id === val.id ? { ...item, title: data.trim() } : item,
    );

    setTodos(updatedTodos);
    toast.success("Task updated!");
  };

  const todoList = todos.map((val) => {
    return (
      <li
        key={val.id}
        className="flex flex-col gap-4 rounded-xl border border-gray-800 bg-gray-900 p-4 transition hover:border-gray-700 sm:flex-row sm:items-center sm:justify-between"
      >
        <span
          className={`break-words text-sm sm:text-base ${
            val.isCompleted ? "text-gray-500 line-through" : "text-gray-200"
          }`}
        >
          {val.title}
        </span>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-400 transition hover:bg-blue-500/20"
            onClick={() => updateHandler(val)}
          >
            Edit
          </button>

          <button
            type="button"
            className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20"
            onClick={() => deleteHandler(val.id)}
          >
            Delete
          </button>
        </div>
      </li>
    );
  });

  return (
    <section>
      <div className="mb-7">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Pending <span className="text-pink-400">Todos.</span>
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Keep moving forward, one task at a time.
        </p>
      </div>

      {todos.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-700 bg-gray-900/40 px-5 py-16 text-center">
          <div className="mb-4 text-4xl">✦</div>

          <h3 className="text-lg font-medium text-gray-200">No tasks yet</h3>

          <p className="mt-2 text-sm text-gray-500">
            Add your first task and start being productive.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">{todoList}</ul>
      )}
    </section>
  );
};

export default Read;
