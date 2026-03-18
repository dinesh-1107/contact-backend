const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let contacts = [
  {
    id: uuidv4(),
    name: 'Arun Kumar',
    phone: '9876543210',
    email: 'arun@example.com',
    address: 'Chennai'
  },
  {
    id: uuidv4(),
    name: 'Divya S',
    phone: '9123456780',
    email: 'divya@example.com',
    address: 'Coimbatore'
  }
];

app.get('/', (req, res) => {
  res.json({ message: 'Contact Book Backend Running ✅' });
});

app.get('/api/contacts', (req, res) => {
  res.json(contacts);
});

app.get('/api/contacts/:id', (req, res) => {
  const contact = contacts.find((item) => item.id === req.params.id);

  if (!contact) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  res.json(contact);
});

app.post('/api/contacts', (req, res) => {
  const { name, phone, email, address } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ message: 'Name and phone are required' });
  }

  const newContact = {
    id: uuidv4(),
    name,
    phone,
    email: email || '',
    address: address || ''
  };

  contacts.unshift(newContact);
  res.status(201).json(newContact);
});

app.put('/api/contacts/:id', (req, res) => {
  const index = contacts.findIndex((item) => item.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  const existing = contacts[index];
  const updatedContact = {
    ...existing,
    name: req.body.name ?? existing.name,
    phone: req.body.phone ?? existing.phone,
    email: req.body.email ?? existing.email,
    address: req.body.address ?? existing.address
  };

  contacts[index] = updatedContact;
  res.json(updatedContact);
});

app.delete('/api/contacts/:id', (req, res) => {
  const index = contacts.findIndex((item) => item.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  contacts.splice(index, 1);
  res.json({ message: 'Contact deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
