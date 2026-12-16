import React, { memo, useCallback, useMemo, useState } from 'react';
import { SectionList, StyleSheet, View, type SectionListData } from 'react-native';
import { Avatar, Divider, Text, useTheme } from 'react-native-paper';

import { AppSearchbar } from '../../../components/AppSearchbar';
import { EmptyState } from '../../../components/StateViews';
import { SAMPLE_CONTACTS, type Contact } from '../../../data/contacts';
import { spacing } from '../../../theme';

export interface ContactSection {
  title: string;
  data: Contact[];
}

/** Pure helper: sort by name and group by first letter. */
export function groupContacts(contacts: Contact[]): ContactSection[] {
  const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));
  const sections = new Map<string, Contact[]>();
  for (const contact of sorted) {
    const letter = contact.name[0].toUpperCase();
    sections.set(letter, [...(sections.get(letter) ?? []), contact]);
  }
  return Array.from(sections, ([title, data]) => ({ title, data }));
}

const ContactRow = memo(function ContactRow({ contact }: { contact: Contact }) {
  return (
    <View style={styles.row}>
      <Avatar.Text size={36} label={contact.name[0]} />
      <View>
        <Text variant="bodyLarge">{contact.name}</Text>
        <Text variant="bodySmall">{contact.phone}</Text>
      </View>
    </View>
  );
});

export default function ContactsSolution() {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const matches = normalized
      ? SAMPLE_CONTACTS.filter((contact) => contact.name.toLowerCase().includes(normalized))
      : SAMPLE_CONTACTS;
    return groupContacts(matches);
  }, [query]);

  const renderSectionHeader = useCallback(
    ({ section }: { section: SectionListData<Contact, ContactSection> }) => (
      <Text variant="labelLarge" style={[styles.header, { backgroundColor: colors.surfaceVariant }]}>
        {`${section.title} (${section.data.length})`}
      </Text>
    ),
    [colors.surfaceVariant],
  );

  const totalCount = sections.reduce((sum, section) => sum + section.data.length, 0);

  return (
    <View style={styles.container}>
      <AppSearchbar placeholder="Search contacts" value={query} onChangeText={setQuery} style={styles.searchbar} />
      <Text variant="labelMedium" style={styles.count}>{`${totalCount} contacts`}</Text>
      <SectionList
        sections={sections}
        keyExtractor={(contact) => contact.id}
        renderItem={({ item }) => <ContactRow contact={item} />}
        renderSectionHeader={renderSectionHeader}
        ItemSeparatorComponent={Divider}
        stickySectionHeadersEnabled
        ListEmptyComponent={<EmptyState title="No contacts found" />}
        initialNumToRender={20}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchbar: { margin: spacing.lg, marginBottom: spacing.sm },
  count: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  header: { paddingHorizontal: spacing.lg, paddingVertical: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, paddingLeft: spacing.lg },
});
