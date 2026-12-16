import type { Exercise } from '../types';

export const employeeCrudQuestion: Exercise = {
  id: 'employee-crud',
  kind: 'task',
  title: 'Employee CRUD',
  screenName: 'Employee Management',
  summary: 'List, search, add, edit and delete employees with a validated form.',
  difficulty: 'Medium',
  timeLimitMinutes: 45,
  concepts: ['useState', 'useMemo', 'useCallback', 'FlatList', 'React.memo', 'Form validation'],
  problemStatement:
    'HR needs a simple employee management screen. Show all employees in a list, let the user search ' +
    'by name, and support adding, editing and deleting employees. The form must be validated before saving. ' +
    'Data lives in local state only (no API).',
  requirements: [
    'Render the employees with a FlatList (stable keys, separator, empty state "No employees found").',
    'Show the visible count as "<n> employees".',
    'Search by name, case-insensitive, as the user types (placeholder "Search employees").',
    '"Add Employee" opens a form with Name, Email, Department and Salary, plus "Save" and "Cancel".',
    'Validation: name required, valid and unique email, department required, salary > 0. Show the message under each field.',
    'Edit pre-fills the form with the employee and updates it on save.',
    'Delete asks for confirmation before removing the employee.',
    'Rows should not re-render while typing in the form (memoised row + stable callbacks).',
  ],
  expectedOutput: [
    'Initial screen: search bar, "5 employees", "Add Employee" button and 5 rows (name, email, department · salary).',
    'Typing "ali" leaves only Alice Johnson; typing "zzz" shows "No employees found".',
    'Saving an empty form shows: Name is required / Email is required / Department is required / Salary must be a positive number.',
    'After adding "Frank Ocean" the list shows him first and the count becomes "6 employees".',
  ],
  sampleData: `// src/data/employees.ts
[
  { id: 'e1', name: 'Alice Johnson', email: 'alice@acme.dev', department: 'Engineering', salary: 95000 },
  { id: 'e2', name: 'Bob Smith',     email: 'bob@acme.dev',   department: 'Design',      salary: 78000 },
  ... 3 more
]`,
  testContract: [
    'Search placeholder: "Search employees"',
    'Count text: "<n> employees"',
    'Buttons: "Add Employee", "Save", "Cancel", dialog button "Confirm"',
    'Inputs testID: employee-name-input, employee-email-input, employee-department-input, employee-salary-input',
    'Row actions accessibilityLabel: "Edit <name>", "Delete <name>"',
    'Errors: "Name is required", "Enter a valid email", "Email already exists", "Department is required", "Salary must be a positive number"',
  ],
  hints: [
    'Keep the form values as strings; convert salary with Number() only when saving.',
    'Derive the filtered list with useMemo instead of storing it in state.',
    'Give the form a `key` so its state resets when you switch from "add" to "edit".',
  ],
  starterFile: 'src/interview/starter/EmployeeCrudStarter.tsx',
  testFile: 'src/interview/tests/employeeCrud.test.tsx',
};
