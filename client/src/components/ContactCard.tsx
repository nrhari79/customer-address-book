import React, { useState } from 'react';
import { Contact } from '../types';
import {
  Building2, Phone, MapPin, FileText, Edit2, Trash2,
  Eye, Mail, Tag, ExternalLink
} from 'lucide-react';

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
  onView: (contact: Contact) => void;
}

const ContactCard: React.FC<ContactCardProps> = ({ contact, onEdit, onDelete, onView }) => {
  const [imgError, setImgError] = useState(false);

  const initials = contact.companyName
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981',
    '#3b82f6', '#ef4444', '#14b8a6', '#f97316', '#84cc16',
  ];
  const colorIndex = contact.companyName.charCodeAt(0) % colors.length;
  const avatarColor = colors[colorIndex];

  return (
    <div className="contact-card" onClick={() => onView(contact)}>
      <div className="card-top">
        <div className="avatar-wrap">
          <div className="avatar" style={{ background: avatarColor }}>
            {initials}
          </div>
          {contact.visitingCardImage && !imgError && (
            <div className="card-thumb">
              <img src={contact.visitingCardImage} alt="card"
                onError={() => setImgError(true)} />
            </div>
          )}
        </div>
        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <button className="action-btn view" onClick={() => onView(contact)} title="View"><Eye size={15} /></button>
          <button className="action-btn edit" onClick={() => onEdit(contact)} title="Edit"><Edit2 size={15} /></button>
          <button className="action-btn delete" onClick={() => {
            if (window.confirm(`Delete ${contact.companyName}?`)) onDelete(contact.id);
          }} title="Delete"><Trash2 size={15} /></button>
        </div>
      </div>

      <div className="card-body">
        <h3 className="company-name">{contact.companyName}</h3>
        <p className="contact-name"><User size={12} />{contact.contactName}</p>

        <div className="card-details">
          <div className="detail-row">
            <Phone size={13} />
            <span>{contact.mobileNumber}</span>
          </div>
          {contact.email && (
            <div className="detail-row">
              <Mail size={13} />
              <span className="truncate">{contact.email}</span>
            </div>
          )}
          <div className="detail-row">
            <MapPin size={13} />
            <span className="truncate">{contact.address}{contact.city ? `, ${contact.city}` : ''}</span>
          </div>
          {contact.gstNumber && (
            <div className="detail-row">
              <FileText size={13} />
              <span style={{ fontFamily: 'monospace', fontSize: '11px' }}>{contact.gstNumber}</span>
            </div>
          )}
        </div>

        <div className="card-footer">
          {contact.gstType && (
            <span className={`gst-badge gst-${contact.gstType.toLowerCase()}`}>{contact.gstType}</span>
          )}
          {contact.latitude && contact.longitude && (
            <span className="location-badge"><MapPin size={10} /> Mapped</span>
          )}
          {contact.tags?.map((tag) => (
            <span key={tag} className="tag-badge">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

// Need to declare User component used above
const User: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default ContactCard;
