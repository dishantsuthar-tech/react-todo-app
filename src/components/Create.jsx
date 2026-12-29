import { nanoid } from "nanoid";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { todocontext } from "../Wrapper";

const Create = () => {
  const [todos, setTodos] = useContext(todocontext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Delete All Todos
  const deleteAll = () => {
    if (todos.length === 0) {
      toast.info("No tasks to delete!");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete all tasks?",
    );

    if (!confirmDelete) return;

    setTodos([]);
    toast.success("All tasks deleted!");
  };

  // Create Todo
  const SubmitHandler = (data) => {
    const newTodo = {
      ...data,
      title: data.title.trim(),
      isCompleted: false,
      id: nanoid(),
    };

    setTodos([...todos, newTodo]);

    toast.success("Task created successfully!");
    reset();
  };

  return (
    <section className="h-fit rounded-2xl border border-gray-800 bg-gray-900/60 p-6 sm:p-8">
      <div className="mb-8">
        <p className="mb-3 text-sm font-medium text-pink-400">
          YOUR PERSONAL TASK MANAGER
        </p>

        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
          Plan your day.
          <br />
          <span className="text-gray-500">Get things done.</span>
        </h2>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          Add your tasks, stay organized and keep track of your daily progress.
        </p>
      </div>

      <form onSubmit={handleSubmit(SubmitHandler)}>
        <label
          htmlFor="title"
          className="mb-3 block text-sm font-medium text-gray-300"
        >
          Task title
        </label>

        <input
          id="title"
          {...register("title", {
            required: "Please enter a task title.",
            validate: (value) =>
              value.trim().length > 0 || "Task cannot be empty.",
          })}
          type="text"
          maxLength={100}
          placeholder="What needs to be done?"
          className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-pink-400"
        />

        {errors.title && (
          <small className="mt-2 block text-sm text-red-400">
            {errors.title.message}
          </small>
        )}

        <button
          type="submit"
          className="mt-5 w-full rounded-xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-pink-600 active:scale-[0.98]"
        >
          + Add Task
        </button>
      </form>

      <div className="my-8 border-t border-gray-800" />

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-300">Manage your tasks</p>

          <p className="mt-1 text-xs text-gray-500">
            {todos.length} {todos.length === 1 ? "task" : "tasks"} in total
          </p>
        </div>

        <button
          type="button"
          onClick={deleteAll}
          className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/10"
        >
          Delete All
        </button>
      </div>
    </section>
  );
};

export default Create;
