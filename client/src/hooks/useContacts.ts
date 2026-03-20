import { useState, useCallback } from 'react';
import { Contact } from '../types';
import { contactsApi } from '../utils/api';
import toast from 'react-hot-toast';

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchContacts = useCallback(async (search?: string) => {
    setLoading(true);
    try {
      const data = await contactsApi.getAll(search);
      setContacts(data);
    } catch {
      toast.error('Failed to fetch contacts');
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteContact = async (id: string) => {
    try {
      await contactsApi.delete(id);
      setContacts((prev) => prev.filter((c) => c.id !== id));
      toast.success('Contact deleted');
    } catch {
      toast.error('Failed to delete contact');
    }
  };

  return { contacts, loading, searchQuery, setSearchQuery, fetchContacts, deleteContact };
}
