import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import blog1_img from '../../../../assets/images/blog1-img.jfif'
import blog2_img from '../../../../assets/images/blog2-img.jpg'
import blog3_img from '../../../../assets/images/blog3-img.avif'

// Sample Blog Data
const blogs = [
  {
    id: 1,
    title: 'The Future of Mobility: Electric Revolution',
    excerpt: 'Discover how electric vehicles are shaping the future of transportation...',
    image: blog1_img,
  },
  {
    id: 2,
    title: 'How Ride-Sharing is Changing Urban Travel',
    excerpt: 'Ride-sharing is making city commutes easier, faster, and more affordable...',
    image: blog2_img,
  },
  {
    id: 3,
    title: 'Safety First: How We Ensure Secure Rides',
    excerpt: 'Learn about the latest safety measures and policies implemented...',
    image: blog3_img,
  },
];

export const BlogList = () => {
  return (
    <section className='web-content-wrapper'>
    <Container className="blog-list-section">
    <div className='web-section-title'>
                <h2>LATEST BLOGS</h2>
            </div>
      <Row>
        {blogs.map((blog) => (
          <Col md={4} key={blog.id} className="mb-4">
            <Card className="blog-card">
              <Card.Img variant="top" src={blog.image} alt={blog.title} />
              <Card.Body>
                <Card.Title>{blog.title}</Card.Title>
                <Card.Text>{blog.excerpt}</Card.Text>
                <Link to={`/blog/${blog.id}`}>
                  <Button className='view-more-button'>Read More</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
    </section>
  );
};

