import { useState } from 'react';

const GOOGLE_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSe7Vc6RRAHZ5KJTxCYu44lUC9m7U-D0VFJxxR8SSM-4frC5xA/viewform';

export default function ContactForm({ idPrefix = 'contact' }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    preferredDay: '',
    serviceType: '',
    numberOfBins: '',
    additionalInfo: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'submitted'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');

    const params = new URLSearchParams({
      usp: 'pp_url',
      'entry.95744696': formData.firstName,
      'entry.1907259739': formData.lastName,
      'entry.1215468994': formData.email,
      'entry.1344770491': formData.phone,
      'entry.1628070266': formData.address,
      'entry.1569869705': formData.preferredDay,
      'entry.937845172': formData.serviceType,
      'entry.1853980221': formData.numberOfBins,
      'entry.1075253055': formData.additionalInfo,
    });

    window.location.href = `${GOOGLE_FORM_VIEW_URL}?${params.toString()}`;
  };

  return (
    <form className="contact-form" id={`${idPrefix}Form`} onSubmit={handleSubmit}>
      {status === 'submitted' && (
        <div
          className="alert alert-success"
          role="alert"
          style={{
            backgroundColor: '#ecfdf5',
            color: '#065f46',
            border: '1px solid #10b981',
            borderRadius: '0.5rem',
            padding: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          Thank you! Your wash request has been received. We will contact you shortly.
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${idPrefix}-firstName`}>First Name</label>
          <input
            id={`${idPrefix}-firstName`}
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First Name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}-lastName`}>Last Name</label>
          <input
            id={`${idPrefix}-lastName`}
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${idPrefix}-email`}>Email</label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="mail@example.com"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}-phone`}>Phone</label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(506) 555-0000"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${idPrefix}-address`}>Address</label>
          <input
            id={`${idPrefix}-address`}
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}-preferredDay`}>Preferred Day of Wash</label>
          <input
            id={`${idPrefix}-preferredDay`}
            type="text"
            name="preferredDay"
            value={formData.preferredDay}
            onChange={handleChange}
            placeholder="Preferred Day of Wash"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${idPrefix}-serviceType`}>Service Type</label>
          <select
            id={`${idPrefix}-serviceType`}
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            required
          >
            <option value="">Book your preferred schedule</option>
            <option value="10">One-Time Cleaning</option>
            <option value="20">Monthly Cleaning</option>
            <option value="custom">Not Sure - Need Help</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor={`${idPrefix}-numberOfBins`}>Number of Bins</label>
          <input
            id={`${idPrefix}-numberOfBins`}
            type="number"
            min="1"
            name="numberOfBins"
            value={formData.numberOfBins}
            onChange={handleChange}
            placeholder="Specify the number of bins"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`${idPrefix}-additionalInfo`}>Additional Information</label>
        <textarea
          id={`${idPrefix}-additionalInfo`}
          name="additionalInfo"
          value={formData.additionalInfo}
          onChange={handleChange}
          placeholder="Tell us about your needs..."
          rows="5"
          required
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-lg btn-full"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Redirecting to Google Form...' : 'Request Wash'}
      </button>
    </form>
  );
}
