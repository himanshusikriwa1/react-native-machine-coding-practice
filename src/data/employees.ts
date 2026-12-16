import type { Employee } from '../types';

export const DEPARTMENTS = ['Engineering', 'Design', 'Product', 'HR', 'Finance'] as const;

export const SAMPLE_EMPLOYEES: Employee[] = [
  { id: 'e1', name: 'Alice Johnson', email: 'alice@acme.dev', department: 'Engineering', salary: 95000 },
  { id: 'e2', name: 'Bob Smith', email: 'bob@acme.dev', department: 'Design', salary: 78000 },
  { id: 'e3', name: 'Carol Williams', email: 'carol@acme.dev', department: 'Product', salary: 105000 },
  { id: 'e4', name: 'David Brown', email: 'david@acme.dev', department: 'HR', salary: 64000 },
  { id: 'e5', name: 'Eva Martinez', email: 'eva@acme.dev', department: 'Finance', salary: 88000 },
];
