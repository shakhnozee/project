import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Heading from './heading';
import TodoList from './todos';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<div className='w-[80%] mx-auto my-3'>
			<Heading />
			<TodoList />
		</div>


	</StrictMode>
);
