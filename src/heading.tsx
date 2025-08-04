const Heading = () => {
	return <div className="flex justify-between">
	<h1 className="text-2xl font-bold">Todo List</h1>
	<button className="cursor-pointer border rounded px-3 bg-gray-900 text-white ease-in duration-200 active:scale-90">Add todo</button>
	</div>
};

export default Heading;
