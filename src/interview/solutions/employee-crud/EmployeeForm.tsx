import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Card, HelperText, TextInput } from 'react-native-paper';

import { spacing } from '../../../theme';
import { hasErrors, type EmployeeFormErrors, type EmployeeFormValues } from './validateEmployee';

interface EmployeeFormProps {
  title: string;
  initialValues: EmployeeFormValues;
  validate: (values: EmployeeFormValues) => EmployeeFormErrors;
  onSubmit: (values: EmployeeFormValues) => void;
  onCancel: () => void;
}

export function EmployeeForm({ title, initialValues, validate, onSubmit, onCancel }: EmployeeFormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<EmployeeFormErrors>({});

  const updateField = (field: keyof EmployeeFormValues, text: string) => {
    setValues((previous) => ({ ...previous, [field]: text }));
    // Clear a field's error as soon as the user edits it.
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (!hasErrors(validationErrors)) onSubmit(values);
  };

  return (
    <Card style={styles.card} mode="contained">
      <Card.Title title={title} />
      <Card.Content style={styles.content}>
        <View>
          <TextInput
            testID="employee-name-input"
            mode="outlined"
            label="Name"
            value={values.name}
            onChangeText={(text) => updateField('name', text)}
            error={Boolean(errors.name)}
          />
          {errors.name ? <HelperText type="error">{errors.name}</HelperText> : null}
        </View>
        <View>
          <TextInput
            testID="employee-email-input"
            mode="outlined"
            label="Email"
            value={values.email}
            onChangeText={(text) => updateField('email', text)}
            autoCapitalize="none"
            keyboardType="email-address"
            error={Boolean(errors.email)}
          />
          {errors.email ? <HelperText type="error">{errors.email}</HelperText> : null}
        </View>
        <View>
          <TextInput
            testID="employee-department-input"
            mode="outlined"
            label="Department"
            value={values.department}
            onChangeText={(text) => updateField('department', text)}
            error={Boolean(errors.department)}
          />
          {errors.department ? <HelperText type="error">{errors.department}</HelperText> : null}
        </View>
        <View>
          <TextInput
            testID="employee-salary-input"
            mode="outlined"
            label="Salary"
            value={values.salary}
            onChangeText={(text) => updateField('salary', text)}
            keyboardType="numeric"
            error={Boolean(errors.salary)}
          />
          {errors.salary ? <HelperText type="error">{errors.salary}</HelperText> : null}
        </View>
      </Card.Content>
      <Card.Actions>
        <Button onPress={onCancel}>Cancel</Button>
        <Button mode="contained" onPress={handleSubmit}>
          Save
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: spacing.lg, marginBottom: spacing.md },
  content: { gap: spacing.xs },
});
