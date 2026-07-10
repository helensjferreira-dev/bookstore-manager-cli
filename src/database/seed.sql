-- AUTHORS

INSERT INTO authors (
    name,
    nationality,
    biography
)
VALUES
(
    'Machado de Assis',
    'Brasileira',
    'Autor de Dom Casmurro'
),
(
    'George Orwell',
    'Britânica',
    'Autor de 1984'
),
(
    'Robert C. Martin',
    'Estadunidense',
    'Autor de Clean Code'
);



-- PUBLISHERS

INSERT INTO publishers (
    name,
    city,
    email,
    website
)
VALUES
(
    'Companhia das Letras',
    'São Paulo',
    'contato@companhiadasletras.com.br',
    'https://www.companhiadasletras.com.br'
),
(
    'Intrinseca',
    'Rio de Janeiro',
    'contato@intrinseca.com.br',
    'https://www.intrinseca.com.br'
),
(
    'Alta Books',
    'Rio de Janeiro',
    'contato@altabooks.com.br',
    'https://www.altabooks.com.br'
);



-- CATEGORIES

INSERT INTO categories (
    name,
    description
)
VALUES
(
    'Romance',
    'Livros de romance'
),
(
    'Fantasia',
    'Livros de fantasia'
),
(
    'Tecnologia',
    'Livros de tecnologia'
),
(
    'Ficção',
    'Livros de ficção científica'
);



-- CLIENTS

INSERT INTO clients (
    name,
    cpf,
    email,
    phone,
    birth_date
)
VALUES
(
    'Maria Silva',
    '12345678901',
    'maria@email.com',
    '48999999999',
    '1995-05-10'
),
(
    'João Souza',
    '98765432100',
    'joao@email.com',
    '48988888888',
    '1990-03-15'
),
(
    'Ana Oliveira',
    '11122233344',
    'ana@email.com',
    '48977777777',
    '2000-11-20'
);



-- BOOKS

INSERT INTO books (
    title,
    isbn,
    publication_year,
    total_quantity,
    available_quantity,
    author_id,
    publisher_id
)
VALUES
(
    'Dom Casmurro',
    '9781234567891',
    1899,
    5,
    4,
    1,
    1
),
(
    '1984',
    '9781234567892',
    1949,
    3,
    2,
    2,
    2
),
(
    'Clean Code',
    '9781234567893',
    2008,
    4,
    3,
    3,
    3
);



-- BOOK CATEGORIES

INSERT INTO book_categories (
    book_id,
    category_id
)
VALUES
(1, 1),
(2, 4),
(3, 3),
(2, 2);



-- LOANS

INSERT INTO loans (
    book_id,
    client_id,
    due_date,
    return_date,
    status
)
VALUES
(
    1,
    1,
    CURRENT_DATE + 7,
    NULL,
    'ACTIVE'
),
(
    2,
    2,
    CURRENT_DATE - 10,
    CURRENT_DATE - 5,
    'RETURNED'
),
(
    3,
    3,
    CURRENT_DATE - 3,
    NULL,
    'ACTIVE'
);