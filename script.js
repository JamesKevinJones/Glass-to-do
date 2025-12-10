// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');

// Load todos from localStorage
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Initialize app
function init() {
    renderTodos();
    todoForm.addEventListener('submit', handleAddTodo);
}

// Render all todos
function renderTodos() {
    todoList.innerHTML = '';
    
    if (todos.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        todos.forEach((todo, index) => {
            createTodoElement(todo, index);
        });
    }
}

// Create a single todo element
function createTodoElement(todo, index) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (todo.completed) {
        li.classList.add('completed');
    }
    
    // Checkbox
    const checkbox = document.createElement('div');
    checkbox.className = 'todo-checkbox';
    if (todo.completed) {
        checkbox.classList.add('checked');
    }
    checkbox.addEventListener('click', () => toggleTodo(index));
    
    // Text
    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;
    
    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTodo(index));
    
    // Append elements
    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

// Add new todo
function handleAddTodo(e) {
    e.preventDefault();
    
    const text = todoInput.value.trim();
    if (text === '') return;
    
    const newTodo = {
        text: text,
        completed: false,
        id: Date.now()
    };
    
    todos.unshift(newTodo); // Add to beginning for better UX
    saveTodos();
    renderTodos();
    
    // Clear input with animation
    todoInput.value = '';
    todoInput.blur();
    
    // Add focus animation to new item
    setTimeout(() => {
        const firstItem = todoList.querySelector('.todo-item');
        if (firstItem) {
            firstItem.style.transform = 'scale(1.02)';
            setTimeout(() => {
                firstItem.style.transform = '';
            }, 200);
        }
    }, 100);
}

// Toggle todo completion
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

// Delete todo with animation
function deleteTodo(index) {
    const todoItems = todoList.querySelectorAll('.todo-item');
    const itemToRemove = todoItems[index];
    
    if (itemToRemove) {
        itemToRemove.classList.add('removing');
        
        // Wait for animation to complete
        setTimeout(() => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        }, 300);
    }
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Clear all completed todos with Ctrl/Cmd + Shift + C
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
    }
});

// Add subtle parallax effect to background
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
    
    requestAnimationFrame(() => {
        const gradient = document.querySelector('.background-gradient');
        if (gradient) {
            gradient.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        }
    });
});

// Initialize the app when DOM is ready
init();
