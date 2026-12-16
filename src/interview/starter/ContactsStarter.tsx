/**
 * DRILL: Contacts with SectionList   (Easy · 25 min)
 * Grade it with:  npm run test:starter -- contacts
 *
 * TODO 1: Export a pure function groupContacts(contacts) -> [{ title: 'A', data: Contact[] }, ...]
 *         sorted alphabetically (sections AND contacts inside them).
 * TODO 2: Render with SectionList; section header text "<letter> (<count>)", e.g. "A (3)". Sticky headers.
 * TODO 3: Search (placeholder "Search contacts"), case-insensitive; "<n> contacts" counter;
 *         "No contacts found" when empty.
 * TODO 4: Optimise: keyExtractor, memoised row, initialNumToRender.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { SAMPLE_CONTACTS, type Contact } from '../../data/contacts';

export interface ContactSection {
  title: string;
  data: Contact[];
}

export function groupContacts(_contacts: Contact[]): ContactSection[] {
  return []; // TODO
}

export default function ContactsStarter() {
  return (
    <View style={styles.container}>
      <Text variant="titleMedium">{`Contacts: ${SAMPLE_CONTACTS.length} unsorted contacts to group`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
