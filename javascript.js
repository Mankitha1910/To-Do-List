const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const deleteBtn = document.getElementById('deleteBtn');


function formatTask(text) {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}


addBtn.addEventListener('click', () => {
  let taskText = taskInput.value.trim();
  if (taskText !== '') {
    taskText = formatTask(taskText); // format before adding
    const li = document.createElement('li');
    li.innerHTML = `
      <input type="checkbox" class="task-checkbox">
      <span class="task-text">${taskText}</span>
    `;
    taskList.appendChild(li);
    taskInput.value = '';

    
    li.querySelector('.task-text').addEventListener('click', () => {
      li.classList.toggle('completed');
    });
  } else {
    alert('Please enter a task!');
  }
});


deleteBtn.addEventListener('click', () => {
  const checkboxes = document.querySelectorAll('.task-checkbox:checked');

  if (checkboxes.length === 0) {
    alert("Please select at least one task to delete!");
    return;
  }

  checkboxes.forEach(cb => cb.parentElement.remove());
});


taskInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});
