import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import React from 'react';

import { describeReference, pickImplementation, renderWithProviders } from '../../test-utils/render';
import EmployeeCrudSolution from '../solutions/employee-crud/EmployeeCrudSolution';
import { validateEmployee } from '../solutions/employee-crud/validateEmployee';
import EmployeeCrudStarter from '../starter/EmployeeCrudStarter';

const EmployeeCrud = pickImplementation(EmployeeCrudSolution, EmployeeCrudStarter);

async function fillForm(values: { name: string; email: string; department: string; salary: string }) {
  await fireEvent.changeText(screen.getByTestId('employee-name-input'), values.name);
  await fireEvent.changeText(screen.getByTestId('employee-email-input'), values.email);
  await fireEvent.changeText(screen.getByTestId('employee-department-input'), values.department);
  await fireEvent.changeText(screen.getByTestId('employee-salary-input'), values.salary);
}

describe('Task 1: Employee CRUD', () => {
  it('renders the sample employees in a list', async () => {
    await renderWithProviders(<EmployeeCrud />);

    expect(screen.getByText('Alice Johnson')).toBeOnTheScreen();
    expect(screen.getByText('Eva Martinez')).toBeOnTheScreen();
    expect(screen.getByText('5 employees')).toBeOnTheScreen();
  });

  it('adds a new employee', async () => {
    await renderWithProviders(<EmployeeCrud />);

    await fireEvent.press(screen.getByText('Add Employee'));
    await fillForm({ name: 'Frank Ocean', email: 'frank@acme.dev', department: 'Design', salary: '70000' });
    await fireEvent.press(screen.getByText('Save'));

    expect(screen.getByText('Frank Ocean')).toBeOnTheScreen();
    expect(screen.getByText('6 employees')).toBeOnTheScreen();
  });

  it('shows validation errors and does not save an invalid employee', async () => {
    await renderWithProviders(<EmployeeCrud />);

    await fireEvent.press(screen.getByText('Add Employee'));
    await fillForm({ name: '', email: 'not-an-email', department: '', salary: '-5' });
    await fireEvent.press(screen.getByText('Save'));

    expect(screen.getByText('Name is required')).toBeOnTheScreen();
    expect(screen.getByText('Enter a valid email')).toBeOnTheScreen();
    expect(screen.getByText('Department is required')).toBeOnTheScreen();
    expect(screen.getByText('Salary must be a positive number')).toBeOnTheScreen();
    expect(screen.getByText('5 employees')).toBeOnTheScreen();
  });

  it('edits an existing employee', async () => {
    await renderWithProviders(<EmployeeCrud />);

    await fireEvent.press(screen.getByLabelText('Edit Bob Smith'));
    expect(screen.getByTestId('employee-name-input')).toHaveDisplayValue('Bob Smith');

    await fireEvent.changeText(screen.getByTestId('employee-name-input'), 'Robert Smith');
    await fireEvent.press(screen.getByText('Save'));

    expect(screen.getByText('Robert Smith')).toBeOnTheScreen();
    expect(screen.queryByText('Bob Smith')).not.toBeOnTheScreen();
  });

  it('deletes an employee after confirmation', async () => {
    await renderWithProviders(<EmployeeCrud />);

    await fireEvent.press(screen.getByLabelText('Delete Carol Williams'));
    await fireEvent.press(screen.getByText('Confirm'));
    // Wait for the confirmation dialog's close animation to finish.
    await waitFor(() => expect(screen.queryByText('Delete employee?')).not.toBeOnTheScreen());

    expect(screen.queryByText('Carol Williams')).not.toBeOnTheScreen();
    expect(screen.getByText('4 employees')).toBeOnTheScreen();
  });

  it('filters by name and shows an empty state', async () => {
    await renderWithProviders(<EmployeeCrud />);

    await fireEvent.changeText(screen.getByPlaceholderText('Search employees'), 'ali');
    expect(screen.getByText('Alice Johnson')).toBeOnTheScreen();
    expect(screen.queryByText('Bob Smith')).not.toBeOnTheScreen();

    await fireEvent.changeText(screen.getByPlaceholderText('Search employees'), 'zzz');
    expect(screen.getByText('No employees found')).toBeOnTheScreen();
  });
});

// Pure-function unit tests: these always run against the reference validator.
describeReference('validateEmployee', () => {
  const existing = [{ id: '1', name: 'Alice', email: 'alice@acme.dev', department: 'HR', salary: 1 }];

  it('rejects a duplicate email but lets the same employee keep theirs', () => {
    const values = { name: 'Alice', email: 'ALICE@acme.dev', department: 'HR', salary: '10' };
    expect(validateEmployee(values, existing).email).toBe('Email already exists');
    expect(validateEmployee(values, existing, '1')).toEqual({});
  });
});
