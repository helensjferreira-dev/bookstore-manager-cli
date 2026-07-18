import { rl } from './readline-util.js';

// Custom error
export class OperationCancelledError extends Error {
  constructor() {
    super('Operation cancelled.');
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
      'Value is required.'
    );
  }

  const value = Number(input);

  if (Number.isNaN(value)) {
    throw new Error(
      'Please enter a valid number.'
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
      'Please enter a valid integer.'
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
      'Value must be greater than zero.'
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
      'Date is required.'
    );
  }

  const date = new Date(input);

  if (isNaN(date.getTime())) {
    throw new Error(
      'Invalid date.'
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
      'Invalid publication year.'
    );
  }

  return year;
}