import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Dialog, Divider, Portal, Text } from 'react-native-paper';

import { AppSearchbar } from '../../../components/AppSearchbar';
import { EmptyState } from '../../../components/StateViews';
import { SAMPLE_EMPLOYEES } from '../../../data/employees';
import { spacing } from '../../../theme';
import type { Employee } from '../../../types';
import { createId } from '../../../utils/format';
import { EmployeeForm } from './EmployeeForm';
import { EmployeeRow } from './EmployeeRow';
import {
  EMPTY_EMPLOYEE_FORM,
  toFormValues,
  validateEmployee,
  type EmployeeFormValues,
} from './validateEmployee';

type FormState = { mode: 'add' } | { mode: 'edit'; employee: Employee } | null;

export default function EmployeeCrudSolution() {
  const [employees, setEmployees] = useState<Employee[]>(SAMPLE_EMPLOYEES);
  const [searchQuery, setSearchQuery] = useState('');
  const [formState, setFormState] = useState<FormState>(null);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return employees;
    return employees.filter((employee) => employee.name.toLowerCase().includes(query));
  }, [employees, searchQuery]);

  const editingId = formState?.mode === 'edit' ? formState.employee.id : undefined;

  const validate = useCallback(
    (values: EmployeeFormValues) => validateEmployee(values, employees, editingId),
    [employees, editingId],
  );

  const handleSubmit = (values: EmployeeFormValues) => {
    const employeeData = {
      name: values.name.trim(),
      email: values.email.trim(),
      department: values.department.trim(),
      salary: Number(values.salary),
    };

    if (formState?.mode === 'edit') {
      const { id } = formState.employee;
      setEmployees((previous) =>
        previous.map((employee) => (employee.id === id ? { ...employee, ...employeeData } : employee)),
      );
    } else {
      setEmployees((previous) => [{ id: createId(), ...employeeData }, ...previous]);
    }
    setFormState(null);
  };

  // Stable callbacks so memoised rows don't re-render on every keystroke.
  const handleEdit = useCallback((employee: Employee) => setFormState({ mode: 'edit', employee }), []);
  const handleDelete = useCallback((employee: Employee) => setEmployeeToDelete(employee), []);

  const confirmDelete = () => {
    if (!employeeToDelete) return;
    setEmployees((previous) => previous.filter((employee) => employee.id !== employeeToDelete.id));
    setEmployeeToDelete(null);
  };

  return (
    <View style={styles.container}>
      <AppSearchbar
        placeholder="Search employees"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchbar}
      />

      <View style={styles.toolbar}>
        <Text variant="labelLarge">{`${filteredEmployees.length} employees`}</Text>
        <Button mode="contained" icon="plus" onPress={() => setFormState({ mode: 'add' })} disabled={formState !== null}>
          Add Employee
        </Button>
      </View>

      {formState ? (
        <EmployeeForm
          // key resets the form's internal state when switching between employees.
          key={editingId ?? 'new'}
          title={formState.mode === 'edit' ? 'Edit Employee' : 'New Employee'}
          initialValues={formState.mode === 'edit' ? toFormValues(formState.employee) : EMPTY_EMPLOYEE_FORM}
          validate={validate}
          onSubmit={handleSubmit}
          onCancel={() => setFormState(null)}
        />
      ) : null}

      <FlatList
        data={filteredEmployees}
        keyExtractor={(employee) => employee.id}
        renderItem={({ item }) => <EmployeeRow employee={item} onEdit={handleEdit} onDelete={handleDelete} />}
        ItemSeparatorComponent={Divider}
        ListEmptyComponent={<EmptyState title="No employees found" message="Try another name or add an employee." />}
        contentContainerStyle={filteredEmployees.length === 0 ? styles.emptyList : undefined}
        keyboardShouldPersistTaps="handled"
      />

      <Portal>
        <Dialog visible={employeeToDelete !== null} onDismiss={() => setEmployeeToDelete(null)}>
          <Dialog.Title>Delete employee?</Dialog.Title>
          <Dialog.Content>
            <Text>{`${employeeToDelete?.name ?? ''} will be removed permanently.`}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setEmployeeToDelete(null)}>Cancel</Button>
            <Button onPress={confirmDelete}>Confirm</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchbar: { margin: spacing.lg, marginBottom: spacing.sm },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  emptyList: { flexGrow: 1 },
});
