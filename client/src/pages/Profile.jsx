import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  MapPin,
  Clock,
  Wrench,
  Camera,
  Edit3,
  Save,
  CheckCircle2,
  X
} from 'lucide-react';

export default function Profile() {
  const { user, updateCurrentUser } = useAuth();
  const { addToast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user?.firstName || 'Shreya',
    lastName: user?.lastName || 'Antony',
    email: user?.email || 'shreya@example.com',
    phone: '+91 98765 43210',
    location: 'Mumbai',
    headline: 'AI & Full-Stack Developer',
    skills: 'Python, React, Node.js, Machine Learning, SQL',
    experienceLevel: '1–3 years'
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await authService.getProfile();
        if (res.success && res.data) {
          const d = res.data;
          setFormData({
            firstName: d.firstName || user?.firstName || 'Shreya',
            lastName: d.lastName || user?.lastName || 'Antony',
            email: d.email || user?.email || '',
            phone: d.phone || '+91 98765 43210',
            location: d.location || 'Mumbai',
            headline: d.headline || 'AI & Full-Stack Developer',
            skills: Array.isArray(d.skills) ? d.skills.join(', ') : (d.skills || 'Python, React, SQL'),
            experienceLevel: d.experienceLevel || '1–3 years'
          });
        }
      } catch (err) {
        console.warn('Profile load error:', err);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        phone: formData.phone.trim(),
        location: formData.location.trim(),
        headline: formData.headline.trim(),
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
        experienceLevel: formData.experienceLevel
      };

      const res = await authService.updateProfile(payload);
      if (res.success) {
        addToast('Profile saved successfully!', 'success');
        setIsEditing(false);
        if (user) {
          updateCurrentUser({
            ...user,
            firstName: formData.firstName,
            lastName: formData.lastName,
            name: `${formData.firstName} ${formData.lastName}`.trim()
          });
        }
      }
    } catch {
      addToast('Failed to save profile changes.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const initials = `${formData.firstName?.[0] || 'S'}${formData.lastName?.[0] || 'A'}`.toUpperCase();

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem', maxWidth: '840px' }}>
          {/* Header Card */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '1px solid var(--slate-200)',
              padding: '2rem',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              {/* Profile Photo Placeholder */}
              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    width: '5.5rem',
                    height: '5.5rem',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary-600), var(--accent-cyan))',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    fontWeight: 800,
                    boxShadow: 'var(--shadow-md)',
                  }}
                  title="Profile Photo Placeholder"
                >
                  {initials}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '1.8rem',
                    height: '1.8rem',
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    border: '1px solid var(--slate-300)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--slate-600)'
                  }}
                  title="Photo Placeholder"
                >
                  <Camera size={12} />
                </div>
              </div>

              <div>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.2rem' }}>
                  {formData.firstName} {formData.lastName}
                </h1>
                <p style={{ color: 'var(--primary-600)', fontSize: '1rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                  {formData.headline}
                </p>
                <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem' }}>
                  {formData.location} • {formData.email}
                </p>
              </div>
            </div>

            {/* Buttons: Edit Profile / Save Changes */}
            <div>
              {isEditing ? (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn btn-secondary btn-sm"
                  >
                    <X size={15} />
                    <span>Cancel</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="btn btn-primary btn-sm"
                  >
                    <Save size={15} />
                    <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="btn btn-primary"
                >
                  <Edit3 size={16} />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>

          {/* Profile Form Card */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '1px solid var(--slate-200)',
              padding: '2.25rem',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--slate-100)' }}>
              Profile Details
            </h2>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Row 1: First Name & Last Name */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                    First Name
                  </label>
                  <div className="search-field">
                    <User className="search-field-icon" size={18} />
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="search-field-input"
                      style={{ backgroundColor: !isEditing ? 'var(--slate-50)' : 'white' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                    Last Name
                  </label>
                  <div className="search-field">
                    <User className="search-field-icon" size={18} />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="search-field-input"
                      style={{ backgroundColor: !isEditing ? 'var(--slate-50)' : 'white' }}
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                    Email
                  </label>
                  <div className="search-field">
                    <Mail className="search-field-icon" size={18} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      disabled={true}
                      className="search-field-input"
                      style={{ backgroundColor: 'var(--slate-100)', color: 'var(--slate-500)', cursor: 'not-allowed' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                    Phone
                  </label>
                  <div className="search-field">
                    <Phone className="search-field-icon" size={18} />
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="search-field-input"
                      placeholder="+91 98765 43210"
                      style={{ backgroundColor: !isEditing ? 'var(--slate-50)' : 'white' }}
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Location & Experience Level */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                    Location
                  </label>
                  <div className="search-field">
                    <MapPin className="search-field-icon" size={18} />
                    <select
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="search-field-input"
                      style={{ backgroundColor: !isEditing ? 'var(--slate-50)' : 'white', cursor: isEditing ? 'pointer' : 'default' }}
                    >
                      <option value="Mumbai">Mumbai</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Delhi">Delhi</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                    Experience Level
                  </label>
                  <div className="search-field">
                    <Clock className="search-field-icon" size={18} />
                    <select
                      name="experienceLevel"
                      value={formData.experienceLevel}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="search-field-input"
                      style={{ backgroundColor: !isEditing ? 'var(--slate-50)' : 'white', cursor: isEditing ? 'pointer' : 'default' }}
                    >
                      <option value="Freshers / 0–1 years">Freshers / 0–1 years</option>
                      <option value="1–3 years">1–3 years</option>
                      <option value="3–5 years">3–5 years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Professional Headline */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Professional Headline
                </label>
                <div className="search-field">
                  <Briefcase className="search-field-icon" size={18} />
                  <input
                    type="text"
                    name="headline"
                    value={formData.headline}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="e.g. Senior AI Engineer | Machine Learning Specialist"
                    className="search-field-input"
                    style={{ backgroundColor: !isEditing ? 'var(--slate-50)' : 'white' }}
                  />
                </div>
              </div>

              {/* Skills */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Skills (Comma separated)
                </label>
                <div className="search-field">
                  <Wrench className="search-field-icon" size={18} />
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="e.g. Python, Machine Learning, SQL, React, Node.js"
                    className="search-field-input"
                    style={{ backgroundColor: !isEditing ? 'var(--slate-50)' : 'white' }}
                  />
                </div>
              </div>

              {/* Action Buttons if Editing */}
              {isEditing && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn btn-secondary btn-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn btn-primary btn-lg"
                  >
                    <Save size={18} />
                    <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
