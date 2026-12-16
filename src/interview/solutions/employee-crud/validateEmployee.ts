import type { Employee } from '../../../types';

export interface EmployeeFormValues {
  name: string;
  email: string;
  department: string;
  salary: string;
}

export type EmployeeFormErrors = Partial<Record<keyof EmployeeFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMPTY_EMPLOYEE_FORM: EmployeeFormValues = { name: '', email: '', department: '', salary: '' };

export function toFormValues(employee: Employee): EmployeeFormValues {
  return {
    name: employee.name,
    email: employee.email,
    department: employee.department,
    salary: String(employee.salary),
  };
}

/** Pure function, easy to unit test. `editingId` lets an employee keep their own email. */
export function validateEmployee(
  values: EmployeeFormValues,
  existingEmployees: Employee[],
  editingId?: string,
): EmployeeFormErrors {
  const errors: EmployeeFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim().toLowerCase();
  const salary = Number(values.salary);

  if (!name) errors.name = 'Name is required';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters';

  if (!email) errors.email = 'Email is required';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email';
  else if (existingEmployees.some((employee) => employee.id !== editingId && employee.email.toLowerCase() === email)) {
    errors.email = 'Email already exists';
  }

  if (!values.department.trim()) errors.department = 'Department is required';

  if (!values.salary.trim() || Number.isNaN(salary) || salary <= 0) {
    errors.salary = 'Salary must be a positive number';
  }

  return errors;
}

export function hasErrors(errors: EmployeeFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
