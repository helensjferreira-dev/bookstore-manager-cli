import { rl } from './readline-util.js';

// Custom error
export class OperationCancelledError extends Error {
  constructor() {
    super('Operação cancelada.');
    this.name = 'OperationCancelledError';
  }
}

// Base input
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

// Number
export async function askNumber(
  question: string
): Promise<number> {

  const input = await askInput(question);

  if (!input.trim()) {
    throw new Error(
      'O valor é obrigatório.'
    );
  }

  const value = Number(input);

  if (Number.isNaN(value)) {
    throw new Error(
      'Informe um número válido.'
    );
  }

  return value;
}

// Integer
export async function askInteger(
  question: string
): Promise<number> {

  const value = await askNumber(question);

  if (!Number.isInteger(value)) {
    throw new Error(
      'Informe um número inteiro válido.'
    );
  }

  return value;
}

// Positive Integer
export async function askPositiveInteger(
  question: string
): Promise<number> {

  const value = await askInteger(question);

  if (value <= 0) {
    throw new Error(
      'O valor deve ser maior que zero.'
    );
  }

  return value;
}

// Date
export async function askDate(
  question: string
): Promise<Date> {

  const input = await askInput(question);

  if (!input.trim()) {
    throw new Error(
      'Data é obrigatória.'
    );
  }

  const parts = input.split('/');

  if (parts.length !== 3) {
      throw new Error(
          'Data inválida.'
      );
  }

  const [day, month, year] = parts;

  const date = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
  );

  if (isNaN(date.getTime())) {
      throw new Error(
          'Data inválida.'
      );
  }

  return date;
}

// Publication Year
export async function askYear(
  question: string
): Promise<number> {

  const year = await askInteger(question);

  const currentYear =
    new Date().getFullYear();

  if (
    year < 1400 ||
    year > currentYear
  ) {
    throw new Error(
      'Ano de publicação inválido.'
    );
  }

  return year;
}
// ISBN

export async function askISBN(
    question: string
): Promise<string> {

    const isbn =
        await askInput(question);

    const formattedIsbn =
        isbn.trim();

    const isbnRegex =
        /^(?:\d{10}|\d{13})$/;

    if (!isbnRegex.test(formattedIsbn)) {
        throw new Error(
            'Formato de ISBN inválido.'
        );
    }

    if (/^(\d)\1+$/.test(formattedIsbn)) {
        throw new Error(
            'ISBN inválido.'
        );
    }

    return formattedIsbn;
}

// CPF
export async function askCpf(
  question: string
): Promise<string> {

  const input = await askInput(question);

  const cpf = input.replace(/\D/g, '');

  if (cpf.length !== 11) {
      throw new Error(
          'CPF deve conter exatamente 11 dígitos.'
      );
  }

  if (/^(\d)\1{10}$/.test(cpf)) {
      throw new Error(
          'CPF inválido.'
      );
  }

  return cpf;
}