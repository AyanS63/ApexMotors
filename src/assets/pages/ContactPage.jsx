import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log('Form Submitted:', formData);
        alert('Thank you for your inquiry! We will respond shortly.');

        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page">
            <header className="page-header">
                <h1>Contact the Superbike Team</h1>
                <p className="subtitle">
                    Ready for your next machine? Get in touch with our specialists.
                </p>
            </header>

            <div className="contact-layout">


                <div className="contact-form-container">
                    <h2>Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-submit">
                            Submit Inquiry
                        </button>
                    </form>
                </div>


                <div className="contact-details">
                    <h2>Our Showroom</h2>

                    <div className="detail-item">
                        <h3>Address</h3>
                        <p>123 Adrenaline Alley</p>
                        <p>Superbike City, CA 90210</p>
                    </div>

                    <div className="detail-item">
                        <h3>Phone & Email</h3>
                        <p>Sales: <a href="tel:+15551000"> (555) 100-0000</a></p>
                        <p>Service: <a href="tel:+15552000"> (555) 200-0000</a></p>
                        <p>Email: <a href="mailto:sales@apexmotors.com">sales@apexmotors.com</a></p>
                    </div>

                    <div className="detail-item">
                        <h3>Hours</h3>
                        <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                        <p>Sat: 10:00 AM - 4:00 PM</p>
                        <p>Sun: Closed</p>
                    </div>

                    <a
                        href="https://maps.google.com/?q=Superbike+City"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-map"
                    >
                        View on Map
                    </a>
                </div>
            </div>
        </div>
    );
};


export default ContactPage
