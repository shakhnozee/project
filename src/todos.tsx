import React, { useEffect, useState } from "react";
import { getTodos, type Todo } from "./http";

type Status = "all" | "pending" | "completed";

const TodoList: React.FC = () => {
  const [status, setStatus] = useState<Status>("all");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const data = await getTodos();
        setTodos(data.slice(0, 10)); 
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        setError("Ошибка при загрузке задач");
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const filteredTodos = todos.filter((todo) => {
    if (status === "all") return true;
    if (status === "pending") return !todo.completed;
    return todo.completed;
  });

  return (
    <div className="p-6  mt-5 bg-white rounded-xl shadow space-y-4">
      <div className="flex justify-center gap-2">
        {["all", "pending", "completed"].map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s as Status)}
            className={`px-4 py-1 rounded-full text-sm font-medium transition ${
              status === s
                ? "bg-gray-900 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : filteredTodos.length === 0 ? (
        <p className="text-center text-gray-400">No tasks</p>
      ) : (
        <ul className="space-y-2">
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={`p-3 rounded border border-gray-300 flex justify-between items-center shadow-lg shadow-gray-100/50`}
            >
              <span>{todo.title}</span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  todo.completed
                    ? "bg-gray-800 text-white"
                    : "bg-gray-500 text-white"
                }`}
              >
                {todo.completed ? "Completed" : "Pending"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
