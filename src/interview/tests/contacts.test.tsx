import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import ContactsSolution, { groupContacts as groupSolution } from '../solutions/contacts-sectionlist/ContactsSolution';
import ContactsStarter, { groupContacts as groupStarter } from '../starter/ContactsStarter';

const Contacts = pickImplementation(ContactsSolution, ContactsStarter);
const groupContacts = pickImplementation(groupSolution, groupStarter);

describe('Drill: SectionList contacts', () => {
  it('groupContacts sorts and groups by first letter', () => {
    const sections = groupContacts([
      { id: '1', name: 'Bob', phone: '' },
      { id: '2', name: 'alice', phone: '' },
      { id: '3', name: 'Bea', phone: '' },
    ]);

    expect(sections.map((section) => section.title)).toEqual(['A', 'B']);
    expect(sections[1].data.map((contact) => contact.name)).toEqual(['Bea', 'Bob']);
  });

  it('renders section headers with counts', async () => {
    await renderWithProviders(<Contacts />);

    expect(screen.getByText('A (3)')).toBeOnTheScreen(); // Aarav, Ananya, Arjun
    expect(screen.getByText('50 contacts')).toBeOnTheScreen();
  });

  it('filters contacts and shows an empty state', async () => {
    await renderWithProviders(<Contacts />);

    await fireEvent.changeText(screen.getByPlaceholderText('Search contacts'), 'zar');
    expect(screen.getByText('Z (1)')).toBeOnTheScreen();
    expect(screen.getByText('Zara Silva')).toBeOnTheScreen();

    await fireEvent.changeText(screen.getByPlaceholderText('Search contacts'), 'nobody');
    expect(screen.getByText('No contacts found')).toBeOnTheScreen();
  });
});
