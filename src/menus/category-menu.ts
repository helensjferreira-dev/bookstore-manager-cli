import { bookController, categoryController } from "../config/dependencies.js";
import type { Category } from "../models/category.js";
import { rl } from "../utils/readline-util.js";
import { askInput, OperationCancelledError } from "../utils/input-helper.js";

export async function showCategoryMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  CATEGORIAS
==================================

1 - Cadastrar Categoria
2 - Listar Categorias
3 - Buscar Categoria por ID
4 - Atualizar Categoria
5 - Remover Categoria

6 - Associar Categoria a Livro
7 - Remover Categoria de Livro
8 - Listar Categorias de um Livro

0 - Voltar ao Menu Principal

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
                console.log('\nCategoria cadastrada com sucesso.')
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const categories = await categoryController.listCategories();
                console.table(categories);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const id = Number(
                    await askInput(
                        'Informe o ID da categoria: '
                    )
                );

                const category = await categoryController.findCategoryById(id);
                if (!category) {
                    console.log(
                        '\nCategoria não encontrada.');
                        break;
                }
                console.log(`
ID: ${category.id}
Nome: ${category.name}
Descrição: ${category.description}
`)
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '4':
            try {

                const id = Number(
                    await askInput(
                        'Informe o ID da categoria: '
                    )
                );

                const category = await categoryController.findCategoryById(id);
                if (!category) {
                    console.log(
                        '\nCategoria não encontrada.');
                        break;
                }

                const name = await askInput('Novo nome: ');
                const description = await askInput(
                    'Nova descrição: '
                );

                await categoryController.updateCategory({
                    id, name, description} as Category);
                console.log('\nCategoria atualizada com sucesso.')
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '5':
            try {

                const id = Number(
                    await askInput(
                        'Informe o ID da categoria: '
                    )
                );

                const category = await categoryController.findCategoryById(id);
                if (!category) {
                    console.log(
                        '\nCategoria não encontrada.');
                        break;
                }
                await categoryController.deleteCategory(id);
                console.log('\nCategoria removida com sucesso.')

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '6':
            try {

                const categories = await categoryController.listCategories();
                console.log('Categorias disponíveis');                
                console.table(categories);

                const categoryId = Number(await askInput(
                    'Informe o ID da categoria: '
                ));
                const books = await bookController.listBooks();
                console.log('Livros cadastrados');
                console.table(books);                
                const bookId = Number(await askInput(
                    'Informe o ID do livro: '
                ));             

                await categoryController.assignCategoryToBook(bookId, categoryId)

                console.log('\nCategoria associada ao livro com sucesso.');

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '7':
            try {

                const categories = await categoryController.listCategories();
                console.log('Categorias disponíveis');                
                console.table(categories);

                const categoryId = Number(await askInput(
                    'Informe o ID da categoria: '
                ));
                const books = await bookController.listBooks();
                console.log('Livros cadastrados');
                console.table(books);                
                const bookId = Number(await askInput(
                    'Informe o ID do livro: '
                ));             

                await categoryController.removeCategoryFromBook(bookId, categoryId)

                console.log('\nCategoria removida do livro com sucesso.');

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '8':
            try {

                const books = await bookController.listBooks();
                console.log('Livros cadastrados');
                console.table(books);  

                const bookId = Number(await askInput(
                    'Informe o ID do livro: '
                ));             

                const categories = await categoryController.listCategoriesByBook(bookId);

                if (!categories.length) {
                    console.log(
                        '\nNenhuma categoria encontrada.'
                    );
                    break;
                }
                console.table(categories);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '0':
            return;

        default:
            console.log('Opção inválida.');
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}