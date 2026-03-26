# My Crud feito por Miquéias!!

# Biblioteca com base em classes Javascript 

# Modo de uso da API:

 getAll(); -- Pega TODOS os dados e retorna.

 Exemplo: getAll(); // [{ user: "Miquéias", id: 1, email: "abcde@gmail.com"}, { user: "João", id: 2, email: "abcde@gmail.com"}]

 # Observação: Retorna TODOS os dados, geralmente vem em array de objetos.

 getById(id) -- Pega somente por id específico.

 Exemplo: getById(1); -- retorna { user: "Miquéias"}.

 create(data); Cria um dado conforme você passar como argumento

 Exemplo: create({ user: "Miquéias"});

 # Observação: Por estar lidando com dados online, o id não precisa ser criado.

 update(id, data); -- Pega o dado que você vai atualizar usando id como primeiro argumento,
 como segundo argunento você passa o que quer atualizar.

 Exemplo: update(1, { user: "Miquéias Malavazi"});


 delete(id); -- Apaga o dado com base no id passado.

 Exemplo: delete(1) -- { user: "Miquéias"} (excluido).
