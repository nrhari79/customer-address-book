import React from 'react';
import { Contact } from '../types';
import MapPicker from './MapPicker';
import {
  X, Building2, User, Phone, Mail, MapPin,
  FileText, Tag, Calendar, Edit2, ExternalLink
} from 'lucide-react';

interface ContactDetailProps {
  contact: Contact;
  onClose: () => void;
  onEdit: () => void;
}

const ContactDetail: React.FC<ContactDetailProps> = ({ contact, onClose, onEdit }) => {
  const initials = contact.companyName.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const colors = ['#6366f1','#8b5cf6','#ec4899','#f59e0b','#10b981','#3b82f6','#ef4444','#14b8a6'];
  const avatarColor = colors[contact.companyName.charCodeAt(0) % colors.length];

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  return (
    <div className="form-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="detail-modal">
        {/* Header */}
        <div className="detail-header" style={{ background: avatarColor }}>
          <button onClick={onClose} className="close-btn-white"><X size={20} /></button>
          <div className="detail-avatar">{initials}</div>
          <h2 className="detail-company">{contact.companyName}</h2>
          <p className="detail-person"><User size={14} /> {contact.contactName}</p>
          <button onClick={onEdit} className="edit-float-btn"><Edit2 size={15} /> Edit</button>
        </div>

        <div className="detail-body">
          {/* Visiting Card */}
          {contact.visitingCardImage && (
            <div className="detail-section">
              <h4 className="detail-section-title">Visiting Card</h4>
              <div className="visiting-card-display">
                <img src={contact.visitingCardImage} alt="Visiting Card" />
              </div>
            </div>
          )}

          {/* Contact Info */}
          <div className="detail-section">
            <h4 className="detail-section-title">Contact Information</h4>
            <div className="detail-grid">
              <div className="detail-item">
                <Phone size={16} className="detail-icon" />
                <div>
                  <span className="detail-label">Mobile</span>
                  <a href={`tel:${contact.mobileNumber}`} className="detail-value link">
                    {contact.mobileNumber}
                  </a>
                </div>
              </div>
              {contact.alternateNumber && (
                <div className="detail-item">
                  <Phone size={16} className="detail-icon" />
                  <div>
                    <span className="detail-label">Alternate</span>
                    <a href={`tel:${contact.alternateNumber}`} className="detail-value link">
                      {contact.alternateNumber}
                    </a>
                  </div>
                </div>
              )}
              {contact.email && (
                <div className="detail-item">
                  <Mail size={16} className="detail-icon" />
                  <div>
                    <span className="detail-label">Email</span>
                    <a href={`mailto:${contact.email}`} className="detail-value link">
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}
              <div className="detail-item full">
                <MapPin size={16} className="detail-icon" />
                <div>
                  <span className="detail-label">Address</span>
                  <span className="detail-value">{contact.address}</span>
                </div>
              </div>
              {contact.city && (
                <div className="detail-item">
                  <MapPin size={16} className="detail-icon" />
                  <div>
                    <span className="detail-label">City</span>
                    <span className="detail-value">{contact.city}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* GST */}
          {(contact.gstNumber || contact.gstType) && (
            <div className="detail-section">
              <h4 className="detail-section-title">GST Details</h4>
              <div className="detail-grid">
                {contact.gstNumber && (
                  <div className="detail-item">
                    <FileText size={16} className="detail-icon" />
                    <div>
                      <span className="detail-label">GSTIN</span>
                      <span className="detail-value mono">{contact.gstNumber}</span>
                    </div>
                  </div>
                )}
                {contact.gstType && (
                  <div className="detail-item">
                    <FileText size={16} className="detail-icon" />
                    <div>
                      <span className="detail-label">Type</span>
                      <span className={`gst-badge gst-${contact.gstType.toLowerCase()}`}>{contact.gstType}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          {contact.tags && contact.tags.length > 0 && (
            <div className="detail-section">
              <h4 className="detail-section-title">Tags</h4>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {contact.tags.map((t) => (
                  <span key={t} className="tag-badge large"><Tag size={11} />{t}</span>
                ))}
              </div>
            </div>
          )}

          {/* Map */}
          {contact.latitude && contact.longitude && (
            <div className="detail-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 className="detail-section-title" style={{ margin: 0 }}>Location</h4>
                <a
                  href={`https://www.google.com/maps?q=${contact.latitude},${contact.longitude}`}
                  target="_blank" rel="noopener noreferrer"
                  className="open-maps-btn"
                >
                  <ExternalLink size={13} /> Open in Maps
                </a>
              </div>
              <MapPicker lat={contact.latitude} lng={contact.longitude} onChange={() => {}} readonly />
            </div>
          )}

          {/* Meta */}
          <div className="detail-meta">
            <span><Calendar size={12} /> Added {formatDate(contact.createdAt)}</span>
            <span><Calendar size={12} /> Updated {formatDate(contact.updatedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;
