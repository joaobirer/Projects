let BotaoAdd = document.getElementById('button');
let Input = document.getElementById('input-tarefa');
let Tarefas = document.getElementById('tarefas');

BotaoAdd.addEventListener('click', function () {
  if (Input.value !== '') {
    let tarefa = document.createElement('p');
    tarefa.innerText = '- ' + Input.value;

    Tarefas.appendChild(tarefa);
    Input.value = '';

    tarefa.addEventListener('click', function () {
      if (tarefa.style.textDecoration === 'line-through') {
        tarefa.style.textDecoration = '';
      } else {
        tarefa.style.textDecoration = 'line-through';
      }
    });
  }
});
