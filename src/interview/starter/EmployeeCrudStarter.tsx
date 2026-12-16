import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Card, Dialog, Divider, HelperText, IconButton, Portal, Searchbar, Text, TextInput } from 'react-native-paper';

import { SAMPLE_EMPLOYEES } from '../../data/employees';
import type { Employee } from '../../types';

type FormValues = { name: string; email: string; department: string; salary: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = { name: '', email: '', department: '', salary: '' };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues, employees: Employee[], editingId: string | null): FormErrors {
  const errors: FormErrors = {};
  const email = values.email.trim().toLowerCase();
  const salary = Number(values.salary);

  if (!values.name.trim()) errors.name = 'Name is required';

  if (!email) errors.email = 'Email is required';
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Enter a valid email';
  else if (employees.some((e) => e.id !== editingId && e.email.toLowerCase() === email)) errors.email = 'Email already exists';

  if (!values.department.trim()) errors.department = 'Department is required';

  if (!values.salary.trim() || Number.isNaN(salary) || salary <= 0) errors.salary = 'Salary must be a positive number';

  return errors;
}

type RowProps = { employee: Employee; onEdit: (e: Employee) => void; onDelete: (e: Employee) => void };

const EmployeeRow = React.memo(function EmployeeRow({ employee, onEdit, onDelete }: RowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.flex}>
        <Text variant="titleMedium">{employee.name}</Text>
        <Text variant="bodySmall">{employee.email}</Text>
        <Text variant="bodySmall">{`${employee.department} · $${employee.salary}`}</Text>
      </View>
      <IconButton icon="pencil" accessibilityLabel={`Edit ${employee.name}`} onPress={() => onEdit(employee)} />
      <IconButton icon="delete" accessibilityLabel={`Delete ${employee.name}`} onPress={() => onDelete(employee)} />
    </View>
  );
});

export default function EmployeeCrudStarter() {
  const [employees, setEmployees] = useState<Employee[]>(SAMPLE_EMPLOYEES);
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [toDelete, setToDelete] = useState<Employee | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? employees.filter((e) => e.name.toLowerCase().includes(q)) : employees;
  }, [employees, search]);

  const updateField = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setErrors({});
  };

  const handleSave = () => {
    const validationErrors = validate(form, employees, editingId);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const data = {
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department.trim(),
      salary: Number(form.salary),
    };
    if (editingId) {
      setEmployees((prev) => prev.map((e) => (e.id === editingId ? { ...e, ...data } : e)));
    } else {
      setEmployees((prev) => [{ id: Date.now().toString(), ...data }, ...prev]);
    }
    closeForm();
  };

  const handleEdit = useCallback((employee: Employee) => {
    setEditingId(employee.id);
    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      salary: String(employee.salary),
    });
    setErrors({});
    setIsFormOpen(true);
  }, []);

  const handleDelete = useCallback((employee: Employee) => setToDelete(employee), []);

  const confirmDelete = () => {
    if (!toDelete) return;
    setEmployees((prev) => prev.filter((e) => e.id !== toDelete.id));
    setToDelete(null);
  };

  return (
    <View style={styles.container}>
      <Searchbar placeholder="Search employees" value={search} onChangeText={setSearch} />

      <View style={styles.toolbar}>
        <Text variant="labelLarge">{`${filtered.length} employees`}</Text>
        <Button mode="contained" onPress={openAdd} disabled={isFormOpen}>
          Add Employee
        </Button>
      </View>

      {isFormOpen && (
        <Card style={styles.form}>
          <Card.Title title={editingId ? 'Edit Employee' : 'New Employee'} />
          <Card.Content>
            <TextInput testID="employee-name-input" mode="outlined" label="Name" value={form.name}
              onChangeText={(t) => updateField('name', t)} error={!!errors.name} />
            {errors.name && <HelperText type="error">{errors.name}</HelperText>}

            <TextInput testID="employee-email-input" mode="outlined" label="Email" value={form.email}
              autoCapitalize="none" keyboardType="email-address"
              onChangeText={(t) => updateField('email', t)} error={!!errors.email} />
            {errors.email && <HelperText type="error">{errors.email}</HelperText>}

            <TextInput testID="employee-department-input" mode="outlined" label="Department" value={form.department}
              onChangeText={(t) => updateField('department', t)} error={!!errors.department} />
            {errors.department && <HelperText type="error">{errors.department}</HelperText>}

            <TextInput testID="employee-salary-input" mode="outlined" label="Salary" value={form.salary}
              keyboardType="numeric" onChangeText={(t) => updateField('salary', t)} error={!!errors.salary} />
            {errors.salary && <HelperText type="error">{errors.salary}</HelperText>}
          </Card.Content>
          <Card.Actions>
            <Button onPress={closeForm}>Cancel</Button>
            <Button mode="contained" onPress={handleSave}>Save</Button>
          </Card.Actions>
        </Card>
      )}

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <EmployeeRow employee={item} onEdit={handleEdit} onDelete={handleDelete} />}
        ItemSeparatorComponent={Divider}
        ListEmptyComponent={<Text style={styles.empty}>No employees found</Text>}
        keyboardShouldPersistTaps="handled"
      />

      <Portal>
        <Dialog visible={!!toDelete} onDismiss={() => setToDelete(null)}>
          <Dialog.Title>Delete employee?</Dialog.Title>
          <Dialog.Content>
            <Text>{`${toDelete?.name ?? ''} will be removed.`}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setToDelete(null)}>Cancel</Button>
            <Button onPress={confirmDelete}>Confirm</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  toolbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  form: { marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  flex: { flex: 1 },
  empty: { textAlign: 'center', marginTop: 32 },
});