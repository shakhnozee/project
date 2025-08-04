import axios from "axios";

export const http = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

interface CreateTodo {
  title: string;
}

export const getTodos = async (): Promise<Todo[]> => {
  const response = await http.get("/todos");
  return response.data;
};

export const createTodo = async (data: CreateTodo): Promise<Todo> => {
  const response = await http.post("/todos", data);
  return response.data;
};

export const updateTodo = async (
  id: string,
  data: Partial<Todo>
): Promise<Todo> => {
  const response = await http.put(`/todos/${id}`, data);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await http.delete(`/todos/${id}`);
  console.log(`deleteTodo id ${id} completed`);
};
