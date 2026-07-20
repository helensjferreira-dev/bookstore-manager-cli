# 📚 Bookstore Manager CLI

![Version](https://img.shields.io/badge/version-1.0.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?logo=typescript&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-22.20.0-339933?logo=node.jso/badge/PostgreSQL-18.4-4169E1?logo=postgresql&logoColor=white) ![Status](https://img.shields.io/badge/status-complete-success) ![License](https://img.shields.io/badge/license-ISC-lightgrey)

---

## 🎯 Objetivo

Desenvolver uma aplicação de gerenciamento de biblioteca em TypeScript utilizando arquitetura em camadas, persistência em banco de dados PostgreSQL e interface de linha de comando (CLI).

O projeto tem como foco a prática de:

- Node.js;
- TypeScript;
- Programação Orientada a Objetos (POO);
- Arquitetura em Camadas;
- PostgreSQL;
- SQL;
- Relacionamentos entre entidades;
- Regras de Negócio;
- Tratamento de Erros;
- Git e GitFlow;
- Kanban;
- Desenvolvimento incremental em fases.

---

## 📌 Sobre o Projeto

O Bookstore Manager CLI é um sistema de gerenciamento de biblioteca executado via terminal.

A aplicação permite gerenciar autores, editoras, categorias, clientes, livros e empréstimos, além de disponibilizar relatórios gerenciais para acompanhamento do acervo e da movimentação da biblioteca.

O sistema utiliza PostgreSQL como mecanismo de persistência e segue o padrão de separação de responsabilidades através das camadas:

- Repository;
- Service;
- Controller;
- Menu;
- Model;
- Utils.

---

## 🚀 Funcionalidades

### 📚 Livros

- ✅ Cadastrar livros
- ✅ Listar livros
- ✅ Buscar livro por ID
- ✅ Atualizar livro
- ✅ Remover livro
- ✅ Associar múltiplas categorias
- ✅ Validação de ISBN
- ✅ Controle de quantidade disponível

### 👤 Autores

- ✅ Cadastrar autores
- ✅ Listar autores
- ✅ Buscar autor por ID
- ✅ Atualizar autores
- ✅ Remover autores
- ✅ Cadastro de biografia

### 🏢 Editoras

- ✅ Cadastrar editoras
- ✅ Listar editoras
- ✅ Buscar editora por ID
- ✅ Atualizar editoras
- ✅ Remover editoras
- ✅ Validação de e-mail
- ✅ Validação de website

### 🏷️ Categorias

- ✅ Cadastrar categorias
- ✅ Listar categorias
- ✅ Buscar categoria por ID
- ✅ Atualizar categorias
- ✅ Remover categorias
- ✅ Associar categoria a livro
- ✅ Remover categoria de livro
- ✅ Listar categorias por livro

### 👥 Clientes

- ✅ Cadastrar clientes
- ✅ Listar clientes
- ✅ Buscar cliente por ID
- ✅ Buscar cliente por CPF
- ✅ Atualizar clientes
- ✅ Remover clientes
- ✅ Validação de CPF
- ✅ Validação de telefone
- ✅ Controle de data de nascimento

### 📖 Empréstimos

- ✅ Registrar empréstimos
- ✅ Listar empréstimos
- ✅ Buscar empréstimo por ID
- ✅ Buscar empréstimos por cliente
- ✅ Buscar empréstimos ativos
- ✅ Registrar devoluções

### 📊 Relatórios

- ✅ Inventário da biblioteca
- ✅ Livros disponíveis
- ✅ Livros atualmente emprestados
- ✅ Livros mais emprestados
- ✅ Empréstimos ativos
- ✅ Empréstimos em atraso
- ✅ Livros por autor
- ✅ Livros por categoria
- ✅ Livros por editora
- ✅ Clientes com empréstimos ativos

---

## 📋 Regras de Negócio

O sistema implementa diversas regras de negócio para garantir a integridade dos dados.

### Livros

- Um ISBN deve ser único.
- O ISBN deve possuir 10 ou 13 dígitos.
- A quantidade total deve ser maior que zero.
- A quantidade disponível não pode ser maior que a quantidade total.
- O ano de publicação deve estar entre 1400 e o ano atual.
- Todo livro deve possuir pelo menos uma categoria.

### Categorias

- Uma categoria não pode ser associada duas vezes ao mesmo livro.
- Não é permitido remover a última categoria associada a um livro.

### Clientes

- CPF deve ser único.
- E-mail deve ser único.
- Data de nascimento não pode ser futura.
- Data de nascimento deve ser posterior a 01/01/1900.

### Empréstimos

- Um cliente pode possuir no máximo 3 empréstimos ativos.
- Um cliente não pode emprestar o mesmo livro duas vezes simultaneamente.
- Clientes com empréstimos em atraso não podem realizar novos empréstimos.
- Livros sem exemplares disponíveis não podem ser emprestados.
- Um empréstimo devolvido não pode ser devolvido novamente.

---

## 🛠️ Tecnologias Utilizadas

- Node.js
- TypeScript
- PostgreSQL
- SQL
- pg
- dotenv
- TSX
- Git
- GitHub
- GitHub Projects (Kanban)

---

## 📦 Dependências Principais

As principais dependências utilizadas no desenvolvimento da aplicação foram:

### Produção

| Dependência | Finalidade |
|------------|------------|
| pg | Integração com PostgreSQL |
| dotenv | Gerenciamento de variáveis de ambiente |

### Desenvolvimento

| Dependência | Finalidade |
|------------|------------|
| typescript | Tipagem estática e compilação |
| tsx | Execução da aplicação em ambiente de desenvolvimento |
| @types/pg | Tipagens para a biblioteca PostgreSQL |

> Todas as dependências do projeto podem ser consultadas no arquivo `package.json`.

---

## 📂 Estrutura do Projeto

```text
bookstore-manager-cli/
│
├── src/
│   │
│   ├── config/
│   │   └── dependencies.ts          # Injeção de dependências
│   │
│   ├── controllers/
│   │   ├── author-controller.ts
│   │   ├── book-controller.ts
│   │   ├── category-controller.ts
│   │   ├── client-controller.ts
│   │   ├── loan-controller.ts
│   │   ├── publisher-controller.ts
│   │   └── report-controller.ts
│   │
│   ├── database/
│   │   ├── connection.ts            # Conexão com PostgreSQL
│   │   ├── schema.sql               # Estrutura do banco
│   │   └── seed.sql                 # Dados iniciais para testes
│   │
│   ├── menus/
│   │   ├── author-menu.ts
│   │   ├── book-menu.ts
│   │   ├── category-menu.ts
│   │   ├── client-menu.ts
│   │   ├── loan-menu.ts
│   │   ├── publisher-menu.ts
│   │   ├── report-menu.ts
│   │   └── main-menu.ts
│   │
│   ├── models/
│   │   ├── author.ts
│   │   ├── book.ts
│   │   ├── category.ts
│   │   ├── client.ts
│   │   ├── loan.ts
│   │   └── publisher.ts
│   │
│   ├── repositories/
│   │   ├── author-repository.ts
│   │   ├── book-repository.ts
│   │   ├── category-repository.ts
│   │   ├── client-repository.ts
│   │   ├── loan-repository.ts
│   │   ├── publisher-repository.ts
│   │   └── report-repository.ts
│   │
│   ├── services/
│   │   ├── author-service.ts
│   │   ├── book-service.ts
│   │   ├── category-service.ts
│   │   ├── client-service.ts
│   │   ├── loan-service.ts
│   │   ├── publisher-service.ts
│   │   └── report-service.ts
│   │
│   ├── utils/
│   │   ├── format-helper.ts         # Formatação de dados
│   │   ├── input-helper.ts          # Entrada e validações
│   │   └── readline-util.ts         # Interface CLI
│   │
│   └── main.ts                      # Ponto de entrada da aplicação
│
├── assets/
│   ├── diagrams/
│   │   └──database-diagram.png
│   └── images/
│       ├── associar-categorias.png
│       ├── associar-categorias-2.png
│       ├── cadastro-cliente.png
│       ├── cadastro-emprestimo.png
│       ├── cadastro-emprestimo-2.png
│       ├── cadastro-livro.png
│       ├── cadastro-livro-2.png
│       ├── categorias-do-livro.png
│       ├── categorias-do-livro-2.png
│       ├── devolucao-emprestimo.png
│       ├── relatorio-inventario.png
│       ├── relatorio-emprestimos-ativos.png
│       ├── relatorio-livros-mais-emprestados.png
│       ├── tratamento-de-erros.png
│       └── tratamento-de-erros-2.png
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

### 🏗️ Arquitetura

A aplicação segue uma arquitetura em camadas, separando responsabilidades para facilitar a manutenção e a escalabilidade do sistema:

- **Menus** → interação com o usuário via terminal;
- **Controllers** → intermediação entre menus e regras de negócio;
- **Services** → validações e regras de negócio;
- **Repositories** → acesso e manipulação dos dados no banco PostgreSQL;
- **Models** → representação das entidades do sistema;
- **Utils** → funções auxiliares de entrada, validação e formatação;
- **Database** → conexão e configuração da persistência de dados.

---

## 🗄️ Banco de Dados

O sistema utiliza o PostgreSQL como mecanismo de persistência de dados.

A modelagem foi construída para representar os principais elementos de uma biblioteca, permitindo o gerenciamento completo do acervo, dos clientes e dos empréstimos.

### Entidades

- **Authors** → autores cadastrados no sistema;
- **Publishers** → editoras responsáveis pelas publicações;
- **Categories** → categorias literárias dos livros;
- **Clients** → clientes da biblioteca;
- **Books** → livros disponíveis no acervo;
- **Loans** → empréstimos realizados;
- **Book_Categories** → tabela de associação entre livros e categorias.

### Recursos implementados

- Chaves primárias (Primary Keys);
- Chaves estrangeiras (Foreign Keys);
- Restrições de integridade referencial;
- Restrições de unicidade (Unique);
- Validação de dados através de CHECK Constraints;
- Relacionamentos 1:N e N:N;
- Controle de disponibilidade dos livros;
- Controle de empréstimos ativos e devolvidos.

## 🔗 Relacionamentos

A estrutura do banco de dados utiliza diferentes tipos de relacionamentos para garantir a consistência das informações.

### Author → Book (1:N)

Um autor pode possuir vários livros cadastrados.

```text
Author (1) ──────── (N) Book
```

### Publisher → Book (1:N)

Uma editora pode publicar vários livros.

```text
Publisher (1) ──────── (N) Book
```

### Client → Loan (1:N)

Um cliente pode possuir diversos empréstimos ao longo do tempo.

```text
Client (1) ──────── (N) Loan
```

### Book → Loan (1:N)

Um livro pode participar de diversos empréstimos durante sua existência.

```text
Book (1) ──────── (N) Loan
```

### Book ↔ Category (N:N)

Um livro pode possuir várias categorias e uma categoria pode estar associada a vários livros.

```text
Book (N) ──────── (N) Category
            │
            ▼
    Book_Categories
```

## ⚙️ Pré-requisitos

Antes de executar o projeto é necessário possuir instalado:

- Node.js;
- npm;
- PostgreSQL;
- Git;
- VS Code (opcional).

### Versões utilizadas durante o desenvolvimento

| Tecnologia | Versão |
|------------|---------|
| Node.js | 22.20.0 |
| npm | 10.9.3 |
| TypeScript | 6.0.3 |
| PostgreSQL | 18.4 |
| TSX | 4.23.0 |
| pg | 8.22.0 |
| dotenv | 17.4.2 |
| Git | 2.51.2 |

### Verificando as instalações

```bash
node -v
```

```bash
npm -v
```

```bash
psql --version
```

```bash
git --version
```

## ▶️ Como Executar


### 1. Clone o repositório

```bash
git clone https://github.com/helensjferreira-dev/bookstore-manager-cli.git
```

### 2. Acesse a pasta do projeto

```bash
cd bookstore-manager-cli
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Crie o banco de dados PostgreSQL

Crie um banco de dados PostgreSQL de sua preferência.

Exemplo:

```sql
CREATE DATABASE bookstore_manager;
```

### 5. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto a partir do arquivo `.env.example` e preencha os valores necessários.

Exemplo:

```env
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=sua_senha
PGDATABASE=bookstore_manager
```
> O valor `5432` corresponde à porta padrão do PostgreSQL. Ajuste-o caso sua instalação utilize outra porta.

### 6. Execute o script de criação das tabelas

Abra o PostgreSQL e execute o script localizado em:

```text
src/database/schema.sql
```

Esse script criará todas as tabelas necessárias para o funcionamento da aplicação.

### 7. Execute o script de carga inicial (opcional)

Execute o script utilizando o Query Tool do pgAdmin ou outro cliente PostgreSQL de sua preferência, para inserir dados iniciais de teste no banco de dados:

```text
src/database/seed.sql
```

### 8. Execute a aplicação

```bash
npm run dev
```

Após a inicialização, será exibido o menu principal da aplicação.

### Scripts Disponíveis

| Script | Descrição |
|----------|----------|
| `npm run dev` | Executa a aplicação em ambiente de desenvolvimento utilizando TSX. |
| `npm run build` | Compila o projeto TypeScript para JavaScript na pasta `dist`. |
| `npm start` | Executa a versão compilada da aplicação. |

> A pasta `dist` é gerada automaticamente após a execução do comando `npm run build`.


### 9. Utilize o sistema

Após a inicialização, será exibido o menu principal com acesso aos módulos:

```text
📚 Livros
👤 Autores
🏢 Editoras
🏷️ Categorias
👥 Clientes
📖 Empréstimos
📊 Relatórios
```

> 💡 Durante operações de cadastro e atualização, é possível digitar **"cancelar"** para interromper a operação atual e retornar ao menu anterior.


## 📸 Exemplos de Execução

A seguir são apresentados alguns exemplos de utilização das principais funcionalidades do sistema.

### 📚 Cadastro de Livro

Demonstração do cadastro de um novo livro, incluindo seleção de autor, editora e associação de categorias.

**Principais validações:**

- ISBN único;
- ISBN válido;
- Autor existente;
- Editora existente;
- Associação de categorias.

<br>
<p align= "center">
  <img src="./assets/images/cadastro-livro.png">
  <br>
  <em>Preenchimento das informações do livro e seleção do autor cadastrado.</em>
</p>

<p align= "center">
  <img src="./assets/images/cadastro-livro-2.png">
  <br>
  <em>Seleção da editora, associação de categorias e confirmação do cadastro do livro</em>
</p>

---

### 👤 Cadastro de Cliente

Exemplo do cadastro de um cliente com validações de CPF, e-mail, telefone e data de nascimento.

**Principais validações:**

- CPF único;
- E-mail único;
- Data de nascimento válida;
- Formato correto dos campos.

<br>
<p align="center">
  <img src="./assets/images/cadastro-cliente.png">
  <br>
  <em>Cadastro de cliente com preenchimento dos dados pessoais e validações de CPF, e-mail, telefone e data de nascimento.</em>
</p>

---

### 📖 Registro de Empréstimo

Demonstração da criação de um empréstimo com seleção de livro e cliente.

**Principais validações:**

- Livro disponível;
- Cliente existente;
- Limite máximo de empréstimos;
- Empréstimos em atraso;
- Empréstimo duplicado do mesmo livro.

<br>
<p align="center">
  <img src="./assets/images/cadastro-emprestimo.png" width="700">
  <br>
  <em>Seleção do livro disponível para realização do empréstimo.</em>
</p>

<p align="center">
  <img src="./assets/images/cadastro-emprestimo-2.png">
  <br>
  <em>Seleção do cliente e confirmação do registro do empréstimo.</em>
</p>

---

### ✅ Devolução de Empréstimo

Exemplo do processo de devolução de um empréstimo ativo.

Durante a devolução o sistema:

- atualiza o status do empréstimo;
- registra a data de devolução;
- incrementa a quantidade disponível do livro.

<br>
<p align="center">
  <img src="./assets/images/devolucao-emprestimo.png">
  <br>
  <em>Localização do empréstimo ativo e confirmação da devolução do livro.</em>
</p>

---

### 🏷️ Associação de Categorias

Exemplo da associação de categorias a um livro previamente cadastrado.

O sistema impede:

- categorias duplicadas;
- categorias inexistentes;
- associações inválidas.

<br>
<p align="center">
  <img src="./assets/images/associar-categorias.png">
  <br>
  <em>Seleção da categoria e do livro para criação da associação.</em>
</p>

<p align="center">
  <img src="./assets/images/associar-categorias-2.png">
  <br>
  <em>Confirmação da associação da categoria ao livro e aplicação das validações de integridade.</em>
</p>

---

### 📊 Relatórios

Exemplo de utilização dos relatórios disponíveis no sistema.

#### 📚 Inventário da Biblioteca

**Exibe**:

- quantidade total;
- quantidade disponível;
- quantidade emprestada.

<br>
<p align="center">
  <img src="./assets/images/relatorio-inventario.png">
  <br>
  <em>Relatório contendo o acervo da biblioteca com quantidades totais, disponíveis e emprestadas.</em>
</p>

#### 📖 Empréstimos Ativos

**Lista**:

- cliente;
- livro;
- data de vencimento;
- status.

<br>
<p align="center">
  <img src="./assets/images/relatorio-emprestimos-ativos.png">
  <br>
  <em>Relatório com os empréstimos ativos, incluindo livro, cliente e data de vencimento.</em>
</p>

#### 🏆 Livros Mais Emprestados

**Apresenta:**  

- livros ordenados pela quantidade de empréstimos realizados.

<br>
<p align="center">
  <img src="./assets/images/relatorio-livros-mais-emprestados.png">
  <br>
  <em>Relatório dos livros ordenados pela quantidade de empréstimos realizados.</em>
</p>

---

### ❌ Tratamento de Erros

Exemplo das mensagens amigáveis exibidas quando uma regra de negócio é violada.

**Casos tratados:**

- ISBN duplicado;
- ISBN inválido;
- CPF duplicado;
- CPF inválido;
- E-mail de cliente duplicado;
- Editora já cadastrada;
- Categoria já cadastrada;
- Categoria já associada ao livro;
- Categoria não associada ao livro;
- Livro inexistente;
- Autor inexistente;
- Editora inexistente;
- Cliente inexistente;
- Empréstimo acima do limite permitido;
- Empréstimos em atraso;
- Empréstimo duplicado do mesmo livro;
- Livro indisponível para empréstimo;
- Tentativa de devolução de empréstimo já devolvido;
- Exclusão de registros com vínculos ativos;
- Associação de categorias inválida;
- Datas inválidas ou fora do intervalo permitido.

<br>
<p align="center">
  <img src="./assets/images/tratamento-de-erros.png" width="700">
  <br>
  <em>Início do processo de empréstimo utilizado para demonstrar a validação das regras de negócio.</em>
</p>
<p align="center">
  <img src="./assets/images/tratamento-de-erros-2.png">
  <br>
  <em>Exemplo de mensagem amigável exibida quando uma regra de negócio é violada.</em>
</p>

---

## 📚 Conceitos Aplicados

Durante o desenvolvimento deste projeto foram aplicados os seguintes conceitos:

### ECMAScript Modules (ESM)

Configuração do projeto utilizando módulos ES (`"type": "module"`), permitindo o uso de imports e exports modernos do JavaScript.

### Variáveis de Ambiente

Utilização da biblioteca dotenv para carregamento seguro das configurações de conexão com o banco de dados.

### Programação Orientada a Objetos (POO)

Utilização de classes para encapsular responsabilidades e representar o comportamento das entidades do sistema.

### Tipagem Estática com TypeScript

Uso de interfaces, enums e tipos para garantir segurança e previsibilidade durante o desenvolvimento.

### Arquitetura em Camadas

Separação das responsabilidades em diferentes camadas:

- Menu;
- Controller;
- Service;
- Repository;
- Model;
- Utils.

### Padrão Repository

Implementação de uma camada dedicada para acesso ao banco de dados, isolando as consultas SQL das regras de negócio.

### Injeção de Dependência

Utilização de composição entre classes para reduzir o acoplamento e facilitar a manutenção do sistema.

### Persistência de Dados com PostgreSQL

Armazenamento permanente das informações da biblioteca utilizando banco de dados relacional.

### Modelagem Relacional

Aplicação de relacionamentos:

- 1:N (um para muitos);
- N:N (muitos para muitos).

### Integridade Referencial

Utilização de mecanismos do banco de dados para garantir a consistência dos relacionamentos entre entidades, incluindo:

- Primary Keys;
- Foreign Keys;
- Constraints;
- Validações de integridade.

### Programação Assíncrona

Utilização de funções assíncronas por meio de `async/await` para executar operações de acesso ao banco de dados sem bloquear a execução da aplicação.

### Tratamento de Erros

Implementação de validações e mensagens amigáveis para evitar falhas de operação e melhorar a experiência do usuário.

### Manipulação de Datas

Controle de:

- datas de nascimento;
- datas de empréstimo;
- datas de devolução;
- vencimento de empréstimos.

### Normalização e Formatação de Dados

Padronização automática de informações para garantir consistência e melhor apresentação dos dados ao usuário, incluindo:

- formatação de datas;
- normalização de nomes;
- conversão de e-mails para minúsculas;
- padronização de mensagens e relatórios.

### Regras de Negócio

Implementação de validações como:

- limite de empréstimos ativos;
- controle de disponibilidade dos livros;
- prevenção de duplicidades;
- validações de categorias associadas;
- controle de empréstimos em atraso.

### Interface de Linha de Comando (CLI)

Desenvolvimento de menus interativos para navegação e gerenciamento das operações da biblioteca.

### Git e GitFlow

Controle de versão utilizando branches organizadas por funcionalidades, documentação e correções.

### Kanban

Organização e acompanhamento das atividades através do GitHub Projects, permitindo o controle do fluxo de desenvolvimento e das entregas do projeto.

---

## 📋 Organização do Kanban

O desenvolvimento do projeto foi acompanhado através do GitHub Projects utilizando a metodologia Kanban.

As tarefas foram planejadas e executadas de forma incremental, permitindo a evolução do sistema em etapas bem definidas.

### Principais Fases do Projeto

- Configuração inicial do ambiente e estrutura do projeto;
- Configuração do banco de dados PostgreSQL;
- Modelagem das entidades e relacionamentos;
- Implementação da camada de persistência (Repositories);
- Implementação das regras de negócio (Services);
- Implementação dos Controllers;
- Desenvolvimento dos menus CLI;
- Implementação do módulo de Autores;
- Implementação do módulo de Editoras;
- Implementação do módulo de Categorias;
- Implementação do módulo de Livros;
- Implementação do módulo de Clientes;
- Implementação do módulo de Empréstimos;
- Implementação dos Relatórios Gerenciais;
- Implementação de validações e tratamento de erros;
- Implementação de regras de exclusão e integridade referencial;
- Testes integrados e refinamentos;
- Documentação do projeto.

O uso do Kanban possibilitou o controle, a organização das etapas de desenvolvimento e o acompanhamento da evolução do sistema durante todo o projeto.

🔗 Link do Kanban:

[Visualizar quadro GitHub Projects](https://github.com/users/helensjferreira-dev/projects/6)

## 🌿 Branches Utilizadas

Durante o desenvolvimento foram utilizadas branches específicas para separar funcionalidades, correções e documentação.

### Principais Branches

- main
- develop

### Branches de Funcionalidades

- feat/project-setup
- feat/database-setup
- feat/models
- feat/database-modeling
- feat/authors
- feat/publishers
- feat/categories
- feat/books
- feat/clients
- feat/loans
- feat/reports
- feat/cli-menus
- feat/validation
- feat/delete-validations


### Branch de Testes e Refinamentos

- feat/testing

### Branch de Documentação

- docs/readme


## 🚀 Melhorias Futuras

Algumas possíveis evoluções para o sistema incluem:

### Funcionalidades

- Implementação de autenticação de usuários;
- Controle de perfis e permissões;
- Sistema de multas para empréstimos em atraso;
- Reserva de livros;
- Pesquisa avançada por filtros;
- Notificações automáticas de vencimento.

### Relatórios e Gestão

- Dashboard administrativo;
- Exportação de relatórios em PDF;
- Exportação de relatórios em Excel.

### Evolução Arquitetural

- Desenvolvimento de uma interface web para consumo das funcionalidades já implementadas no backend;
- Testes automatizados com Jest;
- Containerização utilizando Docker;
- Deploy em nuvem.

Essas melhorias ampliariam a escalabilidade e aproximariam o projeto de um sistema utilizado em ambientes reais.


## 👤 Autora

### Hélen dos Santos Jorge Ferreira

Desenvolvedora Back-end.

🔗 GitHub:  
https://github.com/helensjferreira-dev

🔗 LinkedIn:  
https://www.linkedin.com/in/helensjferreira-dev/

---

Projeto desenvolvido para fins educacionais, com foco na prática de TypeScript, PostgreSQL, Arquitetura em Camadas, Regras de Negócio e Desenvolvimento Back-end.