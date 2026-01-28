'use client';

import { useState, useEffect } from 'react';
import styles from './admin.module.css';

interface Service {
    id: number;
    title: string;
    description: string;
    icon: string | null;
}

export default function AdminPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [formData, setFormData] = useState({ title: '', description: '', icon: 'repair' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        const res = await fetch('/api/services');
        const data = await res.json();
        setServices(data);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await fetch('/api/services', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });
        setFormData({ title: '', description: '', icon: 'repair' });
        fetchServices();
        setLoading(false);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure?')) return;
        await fetch(`/api/services/${id}`, { method: 'DELETE' });
        fetchServices();
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Admin Dashboard</h1>

            <div className={styles.grid}>
                <div className={styles.card}>
                    <h2>Add New Service</h2>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label>Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Description</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Icon</label>
                            <select
                                value={formData.icon || 'repair'}
                                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                            >
                                <option value="repair">Repair (Wrench)</option>
                                <option value="install">Install (Tools)</option>
                                <option value="drain">Drain (Drop)</option>
                                <option value="shower">Shower</option>
                            </select>
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary">
                            {loading ? 'Adding...' : 'Add Service'}
                        </button>
                    </form>
                </div>

                <div className={styles.card}>
                    <h2>Existing Services</h2>
                    <ul className={styles.list}>
                        {services.map((service) => (
                            <li key={service.id} className={styles.listItem}>
                                <div>
                                    <strong>{service.title}</strong>
                                    <p>{service.description}</p>
                                </div>
                                <button onClick={() => handleDelete(service.id)} className={styles.deleteBtn}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
