import React, { useState, useEffect, useRef } from 'react';
import { Contact, ContactFormData } from '../types';
import { contactsApi } from '../utils/api';
import toast from 'react-hot-toast';
import MapPicker from './MapPicker';
import {
  Building2, User, MapPin, Phone, Mail, FileText,
  Upload, X, Tag, ChevronDown, Loader2, Save, Plus
} from 'lucide-react';

interface ContactFormProps {
  contact?: Contact;
  onSuccess: () => void;
  onCancel: () => void;
}

const INITIAL_FORM: ContactFormData = {
  companyName: '', contactName: '', address: '', city: '', mobileNumber: '',
  alternateNumber: '', email: '', gstNumber: '', gstType: '', latitude: '', longitude: '', tags: '',
};

const ContactForm: React.FC<ContactFormProps> = ({ contact, onSuccess, onCancel }) => {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (contact) {
      setForm({
        companyName: contact.companyName,
        contactName: contact.contactName,
        address: contact.address,
        city: contact.city || '',
        mobileNumber: contact.mobileNumber,
        alternateNumber: contact.alternateNumber || '',
        email: contact.email || '',
        gstNumber: contact.gstNumber || '',
        gstType: contact.gstType || '',
        latitude: contact.latitude?.toString() || '',
        longitude: contact.longitude?.toString() || '',
        tags: contact.tags?.join(', ') || '',
      });
      if (contact.visitingCardImage) setImagePreview(contact.visitingCardImage);
    }
  }, [contact]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleMapChange = (lat: number, lng: number) => {
    setForm((prev) => ({ ...prev, latitude: lat.toFixed(6), longitude: lng.toFixed(6) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName || !form.contactName || !form.address || !form.mobileNumber) {
      toast.error('Please fill all required fields');
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
      if (imageFile) fd.append('visitingCardImage', imageFile);
      if (contact) await contactsApi.update(contact.id, fd);
      else await contactsApi.create(fd);
      toast.success(contact ? 'Contact updated!' : 'Contact created!');
      onSuccess();
    } catch {
      toast.error('Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = `
    w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800
    focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
    placeholder-slate-400 transition-all duration-200 text-sm
  `;

  const labelClass = 'flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2';

  return (
    <div className="form-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="form-modal">
        {/* Header */}
        <div className="form-header">
          <div className="flex items-center gap-3">
            <div className="header-icon">
              {contact ? <User size={20} /> : <Plus size={20} />}
            </div>
            <div>
              <h2 className="form-title">{contact ? 'Edit Contact' : 'New Contact'}</h2>
              <p className="form-subtitle">Fill in the customer details below</p>
            </div>
          </div>
          <button onClick={onCancel} className="close-btn"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="form-body">
          <div className="form-grid">
            {/* Company Info */}
            <div className="form-section">
              <h3 className="section-title"><Building2 size={16} /> Company Information</h3>
              <div className="field-group">
                <div>
                  <label className={labelClass}>Company Name *</label>
                  <input name="companyName" value={form.companyName} onChange={handleChange}
                    placeholder="ABC Enterprises" className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>Contact Name *</label>
                  <input name="contactName" value={form.contactName} onChange={handleChange}
                    placeholder="Rajesh Kumar" className={inputClass} required />
                </div>
              </div>
              <div>
                <label className={labelClass}>Address *</label>
                <textarea name="address" value={form.address} onChange={handleChange}
                  placeholder="No.12, Anna Salai, Trichy - 620001" className={inputClass}
                  rows={3} style={{ resize: 'none' }} required />
              </div>
              <div>
                <label className={labelClass}>City</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={14} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input name="city" value={form.city} onChange={handleChange}
                    placeholder="Chennai" className={inputClass} style={{ paddingLeft: '36px' }} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Tags</label>
                <div style={{ position: 'relative' }}>
                  <Tag size={14} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input name="tags" value={form.tags} onChange={handleChange}
                    placeholder="customer, vip, wholesale (comma separated)" className={inputClass}
                    style={{ paddingLeft: '36px' }} />
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="form-section">
              <h3 className="section-title"><Phone size={16} /> Contact Details</h3>
              <div className="field-group">
                <div>
                  <label className={labelClass}>Mobile Number *</label>
                  <div style={{ position: 'relative' }}>
                    <Phone size={14} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input name="mobileNumber" value={form.mobileNumber} onChange={handleChange}
                      placeholder="+91 98765 43210" className={inputClass} style={{ paddingLeft: '36px' }} required />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Alternate Number</label>
                  <div style={{ position: 'relative' }}>
                    <Phone size={14} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input name="alternateNumber" value={form.alternateNumber} onChange={handleChange}
                      placeholder="+91 98765 00000" className={inputClass} style={{ paddingLeft: '36px' }} />
                  </div>
                </div>
              </div>
              <div>
                <label className={labelClass}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={14} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="rajesh@example.com" className={inputClass} style={{ paddingLeft: '36px' }} />
                </div>
              </div>

              {/* GST */}
              <h3 className="section-title" style={{ marginTop: '20px' }}><FileText size={16} /> GST Details</h3>
              <div className="field-group">
                <div>
                  <label className={labelClass}>GST Number</label>
                  <input name="gstNumber" value={form.gstNumber} onChange={handleChange}
                    placeholder="33AADCK3323J1ZX" className={inputClass}
                    style={{ fontFamily: 'monospace', letterSpacing: '1px', textTransform: 'uppercase' }} />
                </div>
                <div>
                  <label className={labelClass}>GST Type</label>
                  <div style={{ position: 'relative' }}>
                    <select name="gstType" value={form.gstType} onChange={handleChange} className={inputClass}
                      style={{ appearance: 'none', cursor: 'pointer' }}>
                      <option value="">Select Type</option>
                      <option value="Regular">Regular</option>
                      <option value="Composition">Composition</option>
                      <option value="Unregistered">Unregistered</option>
                      <option value="Consumer">Consumer</option>
                    </select>
                    <ChevronDown size={14} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visiting Card */}
          <div className="form-section full-width">
            <h3 className="section-title"><Upload size={16} /> Visiting Card</h3>
            <div className="card-upload-area" onClick={() => fileInputRef.current?.click()}>
              {imagePreview ? (
                <div className="image-preview-wrap">
                  <img src={imagePreview} alt="Visiting card" className="card-preview-img" />
                  <button type="button" className="remove-image-btn"
                    onClick={(e) => { e.stopPropagation(); setImagePreview(null); setImageFile(null); }}>
                    <X size={14} /> Remove
                  </button>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <Upload size={28} strokeWidth={1.5} />
                  <p>Click to upload visiting card</p>
                  <span>PNG, JPG, JPEG up to 5MB</span>
                </div>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
          </div>

          {/* Map */}
          <div className="form-section full-width">
            <h3 className="section-title"><MapPin size={16} /> Location on Map</h3>
            <div className="field-group" style={{ marginBottom: '12px' }}>
              <div>
                <label className={labelClass}>Latitude</label>
                <input name="latitude" value={form.latitude} onChange={handleChange}
                  placeholder="10.790500" className={inputClass} style={{ fontFamily: 'monospace' }} />
              </div>
              <div>
                <label className={labelClass}>Longitude</label>
                <input name="longitude" value={form.longitude} onChange={handleChange}
                  placeholder="78.704700" className={inputClass} style={{ fontFamily: 'monospace' }} />
              </div>
            </div>
            <MapPicker
              lat={form.latitude ? parseFloat(form.latitude) : undefined}
              lng={form.longitude ? parseFloat(form.longitude) : undefined}
              onChange={handleMapChange}
            />
          </div>

          {/* Footer */}
          <div className="form-footer">
            <button type="button" onClick={onCancel} className="btn-cancel">Cancel</button>
            <button type="submit" disabled={submitting} className="btn-submit">
              {submitting ? <Loader2 size={16} className="spin" /> : <Save size={16} />}
              {submitting ? 'Saving...' : (contact ? 'Update Contact' : 'Create Contact')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
