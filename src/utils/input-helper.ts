import { rl } from './readline-util.js'

// Create error
export class OperationCancelledError extends Error {
    constructor() {
        super('Operação cancelada.');
        this.name = 'OperationCancelledError';
    }

}

// Helper function
export async function askInput(
    message: string
): Promise<string> {
    const value = await rl.question(message);
    if (
        value.trim().toLowerCase() === 'cancelar'
    ) {
        throw new OperationCancelledError();
    }
    return value;
}