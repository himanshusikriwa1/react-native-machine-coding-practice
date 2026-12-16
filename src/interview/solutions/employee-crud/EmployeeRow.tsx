import { Pencil, Trash2 } from 'lucide-react-native';
import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, IconButton, Text, useTheme } from 'react-native-paper';

import { spacing } from '../../../theme';
import type { Employee } from '../../../types';

interface EmployeeRowProps {
  employee: Employee;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/** memo: rows only re-render when their own employee or the (stable) callbacks change. */
export const EmployeeRow = memo(function EmployeeRow({ employee, onEdit, onDelete }: EmployeeRowProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.row, { backgroundColor: colors.surface }]}>
      <Avatar.Text size={40} label={getInitials(employee.name)} />
      <View style={styles.details}>
        <Text variant="titleMedium">{employee.name}</Text>
        <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
          {employee.email}
        </Text>
        <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
          {employee.department} · ${employee.salary.toLocaleString('en-US')}
        </Text>
      </View>
      <IconButton
        accessibilityLabel={`Edit ${employee.name}`}
        icon={({ size, color }) => <Pencil size={size} color={color} />}
        onPress={() => onEdit(employee)}
      />
      <IconButton
        accessibilityLabel={`Delete ${employee.name}`}
        icon={({ size }) => <Trash2 size={size} color={colors.error} />}
        onPress={() => onDelete(employee)}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingLeft: spacing.lg,
    gap: spacing.md,
  },
  details: { flex: 1 },
});
