import { rl } from "../utils/readline-util.js";

export async function showClientMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  CLIENTES
==================================

1 - Cadastrar Cliente
2 - Listar Cliente
3 - Buscar Cliente por ID
4 - Buscar Cliente por CPF
5 - Atualizar Cliente
6 - Remover Cliente

0 - Voltar ao Menu Principal

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            console.log('Cadastrar');
            break;
        case '2':
            console.log('Listar');
            break;
        case '3':
            console.log('Buscar');
            break;
        case '4':
            console.log('Buscar CPF');
            break;
        case '5':
            console.log('Atualizar');
            break;
        case '6':
            console.log('Remover');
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