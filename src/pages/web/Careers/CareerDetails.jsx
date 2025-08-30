import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { WebHeader } from '../../../components/web/Header/WebHeader';
import { Footer } from '../../../components/web/Footer/Footer';
import { Container, Button } from 'react-bootstrap';
import { careers } from './CareerData';

export const CareerDetails = () => {
    const { id } = useParams();
    const career = careers.find(c => c.id === parseInt(id));

    if (!career) {
        return <p>Job not found.</p>;
    }

    return (
        <>
            <WebHeader />
            <section className="web-content-wrapper py-5">
                <Container className="careers-list-section">
                     <div className='web-section-title'>
                    <h2>Job Details</h2>
                   </div>
                    <h2>{career.title}</h2>
                    <p><strong>Department:</strong> {career.department}</p>
                    <p><strong>Location:</strong> {career.location}</p>
                    <p><strong>Status:</strong> {career.status}</p>
                    <p><strong>Positions:</strong> {career.positions}</p>
                    <p><strong>Created At:</strong> {career.createdAt}</p>
                    <p><strong>Job Type:</strong> {career.jobType}</p>
                    <p><strong>Experience:</strong> {career.experience}</p>
                    <p><strong>Skills:</strong> {career.skills.join(', ')}</p>

                    <h5 className="mt-4">Job Description</h5>
                    <p>{career.description}</p>

                    <h5 className="mt-4">Responsibilities</h5>
                    <ul>
                        {career.responsibilities.map((resp, i) => (
                            <li key={i}>{resp}</li>
                        ))}
                    </ul>

                    <div className="mt-4">
                        <Link to={`/career/apply/${career.id}`}>
                            <Button className="apply-button">Apply Now</Button>
                        </Link>
                    </div>
                </Container>
            </section>
            <Footer />
        </>
    );
};
