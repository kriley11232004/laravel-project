import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';

const SubmitForm = () => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        age: ''
    });
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setErrors({});

        try {
            const response = await axios.post('/api/profiles', formData, {
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                }
            });
            
            setMessage(response.data.message);
            // Clear form on success
            setFormData({
                first_name: '',
                last_name: '',
                age: ''
            });
        } catch (error) {
            if (error.response && error.response.status === 422) {
                // Validation errors
                setErrors(error.response.data.errors);
                setMessage('Please fix the errors in the form.');
            } else {
                setMessage('An error occurred while submitting the form.');
                console.error('Error:', error);
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header">
                            <h3 className="text-center">Profile Submission Form</h3>
                        </div>
                        <div className="card-body">
                            {message && (
                                <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-danger'}`}>
                                    {message}
                                </div>
                            )}
                            
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="first_name" className="form-label">First Name</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.first_name ? 'is-invalid' : ''}`}
                                        id="first_name"
                                        name="first_name"
                                        value={formData.first_name}
                                        onChange={handleChange}
                                        required
                                    />
                                    {errors.first_name && (
                                        <div className="invalid-feedback">
                                            {errors.first_name[0]}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="mb-3">
                                    <label htmlFor="last_name" className="form-label">Last Name</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.last_name ? 'is-invalid' : ''}`}
                                        id="last_name"
                                        name="last_name"
                                        value={formData.last_name}
                                        onChange={handleChange}
                                        required
                                    />
                                    {errors.last_name && (
                                        <div className="invalid-feedback">
                                            {errors.last_name[0]}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="mb-3">
                                    <label htmlFor="age" className="form-label">Age</label>
                                    <input
                                        type="number"
                                        className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                                        id="age"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                    />
                                    {errors.age && (
                                        <div className="invalid-feedback">
                                            {errors.age[0]}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary">
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Only run this code if we're in the browser (not during SSR)
if (typeof document !== 'undefined') {
    const container = document.getElementById('app');
    if (container) {
        const root = createRoot(container);
        root.render(<SubmitForm />);
    }
}

export default SubmitForm;
