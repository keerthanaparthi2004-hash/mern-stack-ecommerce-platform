import { useState } from 'react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const submitHandler = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!message.trim()) {
      newErrors.message = 'Message is required';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setSuccess(false);
    }
  };

  return (
    <div className='container'>
      <form className='form' onSubmit={submitHandler} noValidate>
        <h1>Contact Us</h1>

        {success && (
          <div className='alert alert-success' role='alert'>
            Thank you! Your message has been sent.
          </div>
        )}

        <div className='mb-3'>
          <label className='form-label'>Name</label>
          <input
            type='text'
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            placeholder='Enter name'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && (
            <div className='invalid-feedback d-block'>
              {errors.name}
            </div>
          )}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Email</label>
          <input
            type='email'
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            placeholder='Enter email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <div className='invalid-feedback d-block'>
              {errors.email}
            </div>
          )}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Message</label>
          <textarea
            rows='5'
            className={`form-control ${errors.message ? 'is-invalid' : ''}`}
            placeholder='Enter message'
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          {errors.message && (
            <div className='invalid-feedback d-block'>
              {errors.message}
            </div>
          )}
        </div>

        <button className='btn btn-primary w-100'>
          Send Message
        </button>
      </form>
    </div> 
  );
};

export default Contact;