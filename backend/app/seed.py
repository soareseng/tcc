from flask import Flask

from .extensions import db
from .models import Card, Deck, Review, User
from .services import SpacedRepetitionService

SEED_USER = {
    "name": "Aluno Teste",
    "email": "aluno@lexiflow.com",
    "password": "senha123",
}

TECH_DECK = {
    "name": "Vocabulário de Tecnologia",
    "description": "Termos essenciais de inglês para engenharia de software.",
    "cards": [
        ("deploy", "implantar", "Publicar uma aplicação em um ambiente de execução.", ["release", "ship"], ["rollback"], ["We deploy the app every Friday."]),
        ("bug", "defeito", "Erro ou falha em um programa de computador.", ["defect", "glitch"], ["feature"], ["This bug crashes the login page."]),
        ("framework", "arcabouço", "Conjunto de ferramentas e padrões para construir software.", ["toolkit"], [], ["Flask is a lightweight web framework."]),
        ("database", "banco de dados", "Sistema que armazena dados de forma organizada.", ["datastore"], [], ["The data is stored in a PostgreSQL database."]),
        ("query", "consulta", "Pedido de dados feito a um banco de dados.", ["request"], [], ["This query returns all active users."]),
        ("repository", "repositório", "Local onde o código-fonte é versionado e armazenado.", ["repo"], [], ["Clone the repository to get started."]),
        ("branch", "ramificação", "Linha paralela de desenvolvimento no controle de versão.", [], ["main"], ["Create a new branch for each feature."]),
        ("commit", "registrar alteração", "Salvar um conjunto de mudanças no histórico do projeto.", [], [], ["Write a clear commit message."]),
        ("server", "servidor", "Computador que fornece serviços a outros na rede.", ["host"], ["client"], ["The server handles all requests."]),
        ("client", "cliente", "Programa que solicita serviços de um servidor.", [], ["server"], ["The browser is the client here."]),
        ("request", "requisição", "Mensagem enviada pelo cliente pedindo um recurso.", [], ["response"], ["The request timed out."]),
        ("response", "resposta", "Mensagem que o servidor envia de volta ao cliente.", ["reply"], ["request"], ["The response was a 200 OK."]),
        ("cache", "cache", "Armazenamento temporário para acelerar o acesso a dados.", [], [], ["Clear the cache if it looks stale."]),
        ("scope", "escopo", "Região do código onde uma variável é válida.", ["context"], [], ["This variable is out of scope."]),
        ("array", "vetor", "Estrutura que armazena uma coleção ordenada de itens.", ["list"], [], ["Loop through the array of users."]),
        ("loop", "laço", "Estrutura que repete um bloco de código.", ["iteration"], [], ["Avoid infinite loops."]),
        ("function", "função", "Bloco de código reutilizável que executa uma tarefa.", ["method"], [], ["This function returns a total."]),
        ("variable", "variável", "Nome que referencia um valor armazenado na memória.", [], ["constant"], ["Declare the variable before using it."]),
        ("dependency", "dependência", "Biblioteca externa exigida por um projeto.", ["package"], [], ["Install the project dependencies first."]),
        ("runtime", "tempo de execução", "Período em que o programa está sendo executado.", [], ["compile time"], ["The error happened at runtime."]),
    ],
}

DAILY_DECK = {
    "name": "Inglês para o Dia a Dia",
    "description": "Palavras e expressões comuns do cotidiano em inglês.",
    "cards": [
        ("serendipity", "acaso feliz", "Encontrar algo bom por acaso.", ["luck", "chance"], ["misfortune"], ["Finding this café was pure serendipity."]),
        ("breakfast", "café da manhã", "Primeira refeição do dia.", ["morning meal"], [], ["I had eggs for breakfast."]),
        ("neighbor", "vizinho", "Pessoa que mora ao lado ou perto.", [], [], ["My neighbor is very friendly."]),
        ("schedule", "agenda", "Plano de horários para atividades.", ["timetable", "agenda"], [], ["Check your schedule for tomorrow."]),
        ("weather", "clima", "Condição da atmosfera em um lugar e momento.", [], [], ["The weather is nice today."]),
        ("grocery", "mercearia", "Loja de alimentos e itens domésticos.", ["market"], [], ["I need to buy groceries."]),
        ("commute", "deslocamento", "Trajeto regular entre casa e trabalho.", [], [], ["My commute takes an hour."]),
        ("appointment", "compromisso", "Encontro marcado em horário definido.", ["meeting"], [], ["I have a doctor's appointment."]),
        ("laundry", "roupa para lavar", "Roupas a serem lavadas ou já lavadas.", ["washing"], [], ["I need to do the laundry."]),
        ("errand", "tarefa rápida", "Pequena tarefa fora de casa.", ["task"], [], ["I have a few errands to run."]),
        ("wallet", "carteira", "Objeto para guardar dinheiro e documentos.", ["purse"], [], ["I left my wallet at home."]),
        ("umbrella", "guarda-chuva", "Objeto que protege da chuva.", [], [], ["Take an umbrella, it might rain."]),
        ("ceiling", "teto", "Superfície superior interna de um cômodo.", [], ["floor"], ["The lamp hangs from the ceiling."]),
        ("sidewalk", "calçada", "Caminho para pedestres ao lado da rua.", ["pavement"], [], ["Walk on the sidewalk, not the road."]),
        ("deadline", "prazo final", "Data limite para concluir algo.", ["due date"], [], ["The deadline is next Monday."]),
        ("gathering", "reunião", "Encontro de pessoas.", ["meeting", "get-together"], [], ["We had a family gathering."]),
        ("leftover", "sobra", "Comida que sobrou de uma refeição.", ["remains"], [], ["I ate the leftovers for lunch."]),
        ("chore", "tarefa doméstica", "Trabalho rotineiro da casa.", ["task"], [], ["Washing dishes is my least favorite chore."]),
        ("acquaintance", "conhecido", "Pessoa que se conhece, mas não de perto.", [], ["stranger"], ["He is just an acquaintance."]),
        ("hangout", "lugar de encontro", "Lugar onde se passa o tempo com amigos.", ["spot"], [], ["This café is our usual hangout."]),
    ],
}


def _create_deck(user: User, data: dict) -> Deck:
    deck = Deck(
        user_id=user.id,
        name=data["name"],
        description=data["description"],
    )
    db.session.add(deck)
    db.session.flush()

    for term, translation, definition, synonyms, antonyms, examples in data["cards"]:
        db.session.add(
            Card(
                deck_id=deck.id,
                term=term,
                translation=translation,
                definition=definition,
                synonyms=synonyms,
                antonyms=antonyms,
                examples=examples,
            )
        )
    return deck


def _seed_some_reviews(user: User, deck: Deck) -> None:
    sr = SpacedRepetitionService()
    cards = Card.query.filter_by(deck_id=deck.id).limit(5).all()
    for index, card in enumerate(cards):
        review = Review(user_id=user.id, card_id=card.id)
        sr.schedule(review, quality=5 if index % 2 == 0 else 3)
        db.session.add(review)


def run_seed(app: Flask) -> None:
    with app.app_context():
        if User.query.filter_by(email=SEED_USER["email"]).first():
            print(f"Seed: usuário {SEED_USER['email']} já existe — nada a fazer.")
            return

        print("Seed: criando usuário de demonstração e baralhos...")
        user = User(name=SEED_USER["name"], email=SEED_USER["email"])
        user.set_password(SEED_USER["password"])
        db.session.add(user)
        db.session.flush()

        tech_deck = _create_deck(user, TECH_DECK)
        _create_deck(user, DAILY_DECK)
        db.session.flush()

        _seed_some_reviews(user, tech_deck)

        db.session.commit()
        print(
            f"Seed concluído: {SEED_USER['email']} com 2 baralhos e 40 cards."
        )
