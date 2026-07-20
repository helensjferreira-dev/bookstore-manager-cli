import { bookController, categoryController } from "../config/dependencies.js";
import type { Category } from "../models/category.js";
import { rl } from "../utils/readline-util.js";
import { askInput, askPositiveInteger, OperationCancelledError } from "../utils/input-helper.js";

export async function showCategoryMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
         MENU DE CATEGORIAS
========================================

💡 Digite "cancelar" a qualquer momento 
para interromper a operação atual.

1 - Cadastrar Categoria
2 - Listar Categorias
3 - Buscar Categoria por ID
4 - Atualizar Categoria
5 - Remover Categoria

6 - Associar Categoria a Livro
7 - Remover Categoria de Livro
8 - Listar Categorias de um Livro

0 - Voltar ao Menu Principal

========================================

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {
                
                const name = await askInput(
                'Nome da categoria: '
                );
                const description = await askInput(
                    'Descrição: '
                );

                await categoryController.createCategory({
                    name, description
                } as Category);
                console.log('\n✅ Categoria cadastrada com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const categories =
            await categoryController.listCategories();

                if (categories.length === 0) {
                    console.log(
                        '\n⚠️ Nenhuma categoria cadastrada.'
                    );
                    break;
                }

                const formattedCategories = categories.map(
                    (category) => ({
                        ID: category.id,
                        Nome: category.name,
                        Descrição: category.description ?? ''
                    })
                );

                console.table(formattedCategories);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID da categoria: '
                );

                const category = await categoryController.findCategoryById(id);
                if (!category) {
                    console.log(
                        '\n⚠️ Categoria não encontrada.');
                        break;
                }
                console.log(`
========================================
          DADOS DA CATEGORIA
========================================

ID: ${category.id}
Nome: ${category.name}
Descrição: ${category.description ?? '-'}

========================================
`)
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '4':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID da categoria: '
                );

                const category = await categoryController.findCategoryById(id);
                if (!category) {
                    console.log(
                        '\n⚠️ Categoria não encontrada.');
                        break;
                }

                const name = await askInput('Novo nome: ');
                const description = await askInput(
                    'Nova descrição: '
                );

                await categoryController.updateCategory({
                    id, name, description} as Category);
                console.log('\n✅ Categoria atualizada com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '5':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID da categoria: '
                );

                const category = await categoryController.findCategoryById(id);
                if (!category) {
                    console.log(
                        '\n⚠️ Categoria não encontrada.');
                        break;
                }
                await categoryController.deleteCategory(id);
                console.log('\n✅ Categoria removida com sucesso.');

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '6':
            try {
                const books = await bookController.listBooks();
                if (books.length === 0) {
                    console.log('\n⚠️ Nenhum livro cadastrado.');
                    break;
                }
                console.log('\n📚 Livros disponíveis:');
                const formattedBooks = books.map(
                    (book) => ({
                        ID: book.id,
                        Título: book.title,
                        ISBN: book.isbn,
                        Ano: book.publicationYear,
                        'ID Autor': book.authorId,
                        'ID Editora': book.publisherId
                    })
                );

                console.table(formattedBooks);              
                const bookId =  await askPositiveInteger(
                    'Informe o ID do livro: '
                );             

                const categories = await categoryController.listCategories();
                if (categories.length === 0) {
                    console.log('\n⚠️ Nenhuma categoria cadastrada.');
                    break;
                }
                console.log('\n🏷️ Categorias disponíveis:');                
                const formattedCategories = categories.map(
                    category => ({
                        ID: category.id,
                        Nome: category.name
                    })
                );

                console.table(formattedCategories);

                const categoryId = await askPositiveInteger(
                    'Informe o ID da categoria: '
                );

                await categoryController.assignCategoryToBook(bookId, categoryId)

                console.log('\n✅ Categoria associada ao livro com sucesso.');

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '7':
            try {

                const books = await bookController.listBooks();
                if (books.length === 0) {
                    console.log('\n⚠️ Nenhum livro cadastrado.');
                    break;
                }
                console.log('\n📚 Livros disponíveis:');
                const formattedBooks = books.map(
                    (book) => ({
                        ID: book.id,
                        Título: book.title,
                        ISBN: book.isbn,
                        Ano: book.publicationYear,
                        'ID Autor': book.authorId,
                        'ID Editora': book.publisherId
                    })
                );

                console.table(formattedBooks);               
                const bookId = await askPositiveInteger(
                    'Informe o ID do livro: '
                );
                const book =
                    await bookController.findBookById(bookId);

                if (!book) {
                    console.log(
                        '\n⚠️ Livro não encontrado.'
                    );
                    break;
                }           

                const categories = await categoryController.listCategoriesByBook(bookId);
                if (categories.length === 0) {
                    console.log('⚠️ Este livro não possui categorias associadas.');
                    break;
                }
                console.log('\n🏷️  Categorias associadas ao livro:');                
                const formattedCategories = categories.map(
                    category => ({
                        ID: category.id,
                        Nome: category.name
                    })
                );

                console.table(formattedCategories);

                const categoryId = await askPositiveInteger(
                    'Informe o ID da categoria: '
                );

                await categoryController.removeCategoryFromBook(bookId, categoryId)

                console.log('\n✅ Categoria removida do livro com sucesso.');

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '8':
            try {

                const books = await bookController.listBooks();
                if (books.length === 0) {
                    console.log('\n⚠️ Nenhum livro cadastrado.');
                    break;
                }
                console.log('\n📚 Livros disponíveis:');
                const formattedBooks = books.map(
                    (book) => ({
                        ID: book.id,
                        Título: book.title,
                        ISBN: book.isbn,
                        Ano: book.publicationYear,
                        'ID Autor': book.authorId,
                        'ID Editora': book.publisherId
                    })
                );

                console.table(formattedBooks);   

                const bookId = await askPositiveInteger(
                    'Informe o ID do livro: '
                );
                const book =
                    await bookController.findBookById(bookId);

                if (!book) {
                    console.log(
                        '\n⚠️ Livro não encontrado.'
                    );
                    break;
                }          

                const categories = await categoryController.listCategoriesByBook(bookId);

                if (!categories.length) {
                    console.log(
                        '\n⚠️ Nenhuma categoria encontrada.'
                    );
                    break;
                }
                console.log('\n🏷️  Categorias do livro:');
                const formattedCategories = categories.map(
                    (category) => ({
                        ID: category.id,
                        Nome: category.name,
                        Descrição: category.description ?? ''
                    })
                );

                console.table(formattedCategories);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '0':
            return;

        default:
            console.log(
                '\n⚠️ Opção inválida. Tente novamente.'
);
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}