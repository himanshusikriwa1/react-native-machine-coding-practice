export interface Contact {
  id: string;
  name: string;
  phone: string;
}

const FIRST_NAMES = [
  'Aarav', 'Ananya', 'Ben', 'Bianca', 'Chen', 'Chloe', 'Diego', 'Divya', 'Ethan', 'Elena',
  'Farah', 'Felix', 'Grace', 'Gabriel', 'Hana', 'Hugo', 'Isha', 'Ivan', 'Jade', 'Jonas',
  'Kabir', 'Kara', 'Liam', 'Lena', 'Maya', 'Marco', 'Nina', 'Noah', 'Omar', 'Olivia',
  'Priya', 'Paolo', 'Quinn', 'Rahul', 'Rosa', 'Sara', 'Sam', 'Tara', 'Theo', 'Uma',
  'Victor', 'Vera', 'Wei', 'Willow', 'Xavier', 'Yara', 'Yusuf', 'Zara', 'Zane', 'Arjun',
];

const LAST_NAMES = ['Shah', 'Lee', 'Garcia', 'Kumar', 'Novak', 'Rossi', 'Kim', 'Silva'];

/** 50 contacts, NOT sorted by name: the drill asks you to sort and group them. */
export const SAMPLE_CONTACTS: Contact[] = FIRST_NAMES.map((firstName, index) => ({
  id: `c${index + 1}`,
  name: `${firstName} ${LAST_NAMES[index % LAST_NAMES.length]}`,
  phone: `+1 555 01${String(index).padStart(2, '0')}`,
}));
