import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer';
import { Contact, CreateContactDto, ApiResponse } from './types';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Ensure uploads and data dirs exist
const uploadsDir = path.join(__dirname, '../uploads');
const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const DB_FILE = path.join(dataDir, 'contacts.json');

// Multer config
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files allowed'));
  },
});

// DB helpers
function readContacts(): Contact[] {
  if (!fs.existsSync(DB_FILE)) return [];
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

function writeContacts(contacts: Contact[]): void {
  fs.writeFileSync(DB_FILE, JSON.stringify(contacts, null, 2));
}

// ─── Routes ─────────────────────────────────────────────────────────────────

// GET all contacts
app.get('/api/contacts', (req, res) => {
  const { search } = req.query;
  let contacts = readContacts();
  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    contacts = contacts.filter(
      (c) =>
        c.companyName.toLowerCase().includes(q) ||
        c.contactName.toLowerCase().includes(q) ||
        c.mobileNumber.includes(q) ||
        (c.gstNumber && c.gstNumber.toLowerCase().includes(q))
    );
  }
  const response: ApiResponse<Contact[]> = { success: true, data: contacts };
  res.json(response);
});

// GET single contact
app.get('/api/contacts/:id', (req, res) => {
  const contacts = readContacts();
  const contact = contacts.find((c) => c.id === req.params.id);
  if (!contact) {
    return res.status(404).json({ success: false, error: 'Contact not found' });
  }
  res.json({ success: true, data: contact });
});

// POST create contact
app.post('/api/contacts', upload.single('visitingCardImage'), (req, res) => {
  const body: CreateContactDto = req.body;
  if (!body.companyName || !body.contactName || !body.address || !body.mobileNumber) {
    return res.status(400).json({ success: false, error: 'Required fields missing' });
  }
  const contacts = readContacts();
  const now = new Date().toISOString();
  const newContact: Contact = {
    id: uuidv4(),
    companyName: body.companyName,
    contactName: body.contactName,
    address: body.address,
    city: body.city,
    mobileNumber: body.mobileNumber,
    alternateNumber: body.alternateNumber,
    email: body.email,
    gstNumber: body.gstNumber,
    gstType: body.gstType as Contact['gstType'],
    latitude: body.latitude ? Number(body.latitude) : undefined,
    longitude: body.longitude ? Number(body.longitude) : undefined,
    tags: body.tags ? (Array.isArray(body.tags) ? body.tags : [body.tags]) : [],
    visitingCardImage: req.file ? `/uploads/${req.file.filename}` : undefined,
    createdAt: now,
    updatedAt: now,
  };
  contacts.push(newContact);
  writeContacts(contacts);
  res.status(201).json({ success: true, data: newContact, message: 'Contact created' });
});

// PUT update contact
app.put('/api/contacts/:id', upload.single('visitingCardImage'), (req, res) => {
  const contacts = readContacts();
  const index = contacts.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Contact not found' });
  }
  const body: Partial<CreateContactDto> = req.body;
  const existing = contacts[index];

  // Delete old image if new one uploaded
  if (req.file && existing.visitingCardImage) {
    const oldPath = path.join(__dirname, '..', existing.visitingCardImage);
    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
  }

  const updated: Contact = {
    ...existing,
    companyName: body.companyName || existing.companyName,
    contactName: body.contactName || existing.contactName,
    address: body.address || existing.address,
    city: body.city ?? existing.city,
    mobileNumber: body.mobileNumber || existing.mobileNumber,
    alternateNumber: body.alternateNumber ?? existing.alternateNumber,
    email: body.email ?? existing.email,
    gstNumber: body.gstNumber ?? existing.gstNumber,
    gstType: (body.gstType as Contact['gstType']) ?? existing.gstType,
    latitude: body.latitude ? Number(body.latitude) : existing.latitude,
    longitude: body.longitude ? Number(body.longitude) : existing.longitude,
    tags: body.tags ? (Array.isArray(body.tags) ? body.tags : [body.tags]) : existing.tags,
    visitingCardImage: req.file ? `/uploads/${req.file.filename}` : existing.visitingCardImage,
    updatedAt: new Date().toISOString(),
  };
  contacts[index] = updated;
  writeContacts(contacts);
  res.json({ success: true, data: updated, message: 'Contact updated' });
});

// DELETE contact
app.delete('/api/contacts/:id', (req, res) => {
  const contacts = readContacts();
  const index = contacts.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Contact not found' });
  }
  const contact = contacts[index];
  if (contact.visitingCardImage) {
    const imgPath = path.join(__dirname, '..', contact.visitingCardImage);
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
  }
  contacts.splice(index, 1);
  writeContacts(contacts);
  res.json({ success: true, message: 'Contact deleted' });
});

// DELETE visiting card image only
app.delete('/api/contacts/:id/image', (req, res) => {
  const contacts = readContacts();
  const index = contacts.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Contact not found' });
  const contact = contacts[index];
  if (contact.visitingCardImage) {
    const imgPath = path.join(__dirname, '..', contact.visitingCardImage);
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    contacts[index].visitingCardImage = undefined;
    writeContacts(contacts);
  }
  res.json({ success: true, message: 'Image removed' });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
