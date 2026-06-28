# LexiFlow

Plataforma web para aprendizado de inglês com **flash cards** e **repetição espaçada**
(algoritmo SM-2). Organize o vocabulário em baralhos, estude na hora certa e fixe
cada palavra na memória de longo prazo.

Projeto de TCC — Engenharia de Software.

## Descrição

O LexiFlow permite que o usuário crie baralhos temáticos e, dentro deles, flash cards
com termo, tradução, definição, sinônimos, antônimos e exemplos. A cada revisão, o
usuário avalia o quanto lembrou do cartão e o algoritmo de repetição espaçada (SM-2)
agenda automaticamente a próxima revisão no momento mais eficiente para a retenção.

**Principais funcionalidades:**

- Cadastro e login de usuários (autenticação via JWT)
- Criação, edição e exclusão de baralhos (a exclusão remove os cards em cascata)
- Criação e exclusão de flash cards com conteúdo estruturado
- Listagem de cards com **paginação** e **ordenação** (nome, data, última/próxima revisão)
- Sessão de **revisão** com repetição espaçada (SM-2) e barra de progresso
- Indicadores por baralho e por card (quantos há para revisar, próxima revisão, etc.)
- Interface responsiva (desktop e mobile)

## Tecnologias

- **Frontend:** TypeScript, React, Next.js, Tailwind CSS
- **Backend:** Python, Flask, SQLAlchemy (arquitetura em camadas: controllers, services, repositories, DTOs)
- **Banco de dados:** PostgreSQL
- **Infraestrutura:** Docker e Docker Compose

## Como instalar e executar

**Pré-requisitos:** [Docker](https://www.docker.com/) e Docker Compose instalados.

```bash
# 1. Clone o repositório
git clone https://github.com/soareseng/tcc
cd tcc

# 2. Suba toda a stack (banco, backend e frontend)
docker compose up --build
```

Pronto. Na primeira execução, o banco é criado e **populado automaticamente** com um
usuário de demonstração (veja abaixo).

Acesse:

- **Aplicação (frontend):** http://localhost:3000
- **API (backend):** http://localhost:5001

> **Nota (macOS):** a API usa a porta **5001** porque a porta 5000 é ocupada pelo
> serviço AirPlay Receiver do macOS.

Para parar a aplicação:

```bash
docker compose down          # mantém os dados do banco
docker compose down -v       # apaga também o banco (recria o seed na próxima subida)
```

## Usuário pré-criado para teste

A cada banco novo, um usuário de demonstração é criado automaticamente, já com
**2 baralhos** e **20 cards em cada**:

| Campo | Valor                  |
|-------|------------------------|
| E-mail| `aluno@lexiflow.com`   |
| Senha | `senha123`             |

Basta acessar http://localhost:3000, entrar com essas credenciais e começar a usar.

> O seed é **idempotente**: ele só popula um banco vazio. Em bancos já populados, não
> faz nada e não duplica dados. Para recriar o seed do zero, use `docker compose down -v`.
