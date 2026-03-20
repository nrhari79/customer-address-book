import React, { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import { Contact } from './types';
import { useContacts } from './hooks/useContacts';
import ContactCard from './components/ContactCard';
import ContactForm from './components/ContactForm';
import ContactDetail from './components/ContactDetail';
import {
  BookUser, Plus, Search, RefreshCw, Users, Grid3X3, List, SlidersHorizontal
} from 'lucide-react';

type ViewMode = 'grid' | 'list';
type SortBy = 'name' | 'company' | 'recent';

const App: React.FC = () => {
  const { contacts, loading, fetchContacts, deleteContact } = useContacts();
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | undefined>();
  const [viewingContact, setViewingContact] = useState<Contact | undefined>();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortBy>('recent');

  useEffect(() => { fetchContacts(); }, [fetchContacts]);

  const handleSearch = useCallback(() => { fetchContacts(search); }, [search, fetchContacts]);

  useEffect(() => {
    const t = setTimeout(handleSearch, 400);
    return () => clearTimeout(t);
  }, [search, handleSearch]);

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingContact(undefined);
    fetchContacts(search);
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setViewingContact(undefined);
    setShowForm(true);
  };

  const sorted = [...contacts].sort((a, b) => {
    if (sortBy === 'name') return a.contactName.localeCompare(b.contactName);
    if (sortBy === 'company') return a.companyName.localeCompare(b.companyName);
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="app">
      <Toaster position="top-right" toastOptions={{ style: { borderRadius: '12px', fontFamily: 'inherit' } }} />

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon"><BookUser size={22} /></div>
          <div>
            <h1 className="brand-name">AddressBook</h1>
            <p className="brand-sub">Customer Directory</p>
          </div>
        </div>
        <div className="sidebar-stats">
          <div className="stat-box">
            <Users size={18} />
            <div>
              <span className="stat-num">{contacts.length}</span>
              <span className="stat-label">Contacts</span>
            </div>
          </div>
        </div>
        <button className="new-contact-btn" onClick={() => { setEditingContact(undefined); setShowForm(true); }}>
          <Plus size={18} /> Add Contact
        </button>
        <nav className="sidebar-nav">
          <span className="nav-label">Sort By</span>
          {(['recent', 'company', 'name'] as SortBy[]).map((s) => (
            <button key={s} className={`nav-item ${sortBy === s ? 'active' : ''}`} onClick={() => setSortBy(s)}>
              {s === 'recent' ? '🕒 Recent' : s === 'company' ? '🏢 Company' : '👤 Name'}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="main">
        {/* Top Bar */}
        <div className="topbar">
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contacts, companies, GST..."
              className="search-input"
            />
          </div>
          <div className="topbar-actions">
            <button onClick={() => fetchContacts(search)} className="icon-btn" title="Refresh">
              <RefreshCw size={16} className={loading ? 'spin' : ''} />
            </button>
            <button onClick={() => setViewMode('grid')} className={`icon-btn ${viewMode === 'grid' ? 'active' : ''}`}>
              <Grid3X3 size={16} />
            </button>
            <button onClick={() => setViewMode('list')} className={`icon-btn ${viewMode === 'list' ? 'active' : ''}`}>
              <List size={16} />
            </button>
            <button className="add-btn-top" onClick={() => { setEditingContact(undefined); setShowForm(true); }}>
              <Plus size={16} /> New
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {loading ? (
            <div className="empty-state">
              <div className="loading-spinner" />
              <p>Loading contacts...</p>
            </div>
          ) : sorted.length === 0 ? (
            <div className="empty-state">
              <BookUser size={56} strokeWidth={1} />
              <h3>{search ? 'No results found' : 'No contacts yet'}</h3>
              <p>{search ? 'Try a different search term' : 'Add your first customer contact'}</p>
              {!search && (
                <button className="new-contact-btn inline" onClick={() => setShowForm(true)}>
                  <Plus size={16} /> Add First Contact
                </button>
              )}
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'contacts-grid' : 'contacts-list'}>
              {sorted.map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onEdit={handleEdit}
                  onDelete={deleteContact}
                  onView={setViewingContact}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {showForm && (
        <ContactForm
          contact={editingContact}
          onSuccess={handleFormSuccess}
          onCancel={() => { setShowForm(false); setEditingContact(undefined); }}
        />
      )}

      {viewingContact && (
        <ContactDetail
          contact={viewingContact}
          onClose={() => setViewingContact(undefined)}
          onEdit={() => handleEdit(viewingContact)}
        />
      )}
    </div>
  );
};

export default App;
