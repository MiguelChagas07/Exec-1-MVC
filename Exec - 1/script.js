let tarefas=[];function adicionarTarefa(t){tarefas.push(t);}function removerTarefa(i){tarefas.splice(i,1);}function listarTarefas(){return tarefas;}
function renderizarTarefas(){const l=document.getElementById("lista");l.innerHTML="";listarTarefas().forEach((t,i)=>{l.innerHTML+=`<li>${t}<button onclick="controllerRemover(${i})">Remover</button></li>`});}
function controllerAdicionar(){const i=document.getElementById("tarefa");adicionarTarefa(i.value);i.value="";renderizarTarefas();}
function controllerRemover(i){removerTarefa(i);renderizarTarefas();}