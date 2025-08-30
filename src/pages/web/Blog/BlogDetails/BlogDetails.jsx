import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import blog1_img from '../../../../assets/images/blog1-img.jfif'
import blog2_img from '../../../../assets/images/blog2-img.jpg'
import blog3_img from '../../../../assets/images/blog3-img.avif'

// Sample Blog Data
const blogData = {
  1: {
    title: 'The Future of Mobility: Electric Revolution',
    content: 'Electric vehicles (EVs) are the future of sustainable transportation. Companies are investing heavily in green energy solutions. The world is witnessing a major transformation in the way we travel, and at the heart of this change is the rise of electric mobility. With concerns over climate change, air pollution, and the depletion of fossil fuels, electric vehicles (EVs) have emerged as a sustainable solution for the future of transportation. Governments, automakers, and technology companies are investing heavily in electric mobility, making EVs more accessible, efficient, and environmentally friendly than ever before. One of the biggest advantages of EVs is their ability to reduce carbon emissions. Unlike traditional fuel-powered vehicles, which release harmful pollutants into the air, electric cars produce zero tailpipe emissions.',
    image: blog1_img,
  },
  2: {
    title: 'How Ride-Sharing is Changing Urban Travel',
    content: 'Ride-sharing platforms are reducing congestion and providing cost-effective travel options for urban commuters. Urban transportation is undergoing a major shift, and ride-sharing has emerged as a game-changer in how people move within cities. With growing populations and increasing traffic congestion, traditional modes of transportation are struggling to keep up with demand. Ride-sharing platforms offer a convenient, cost-effective, and sustainable alternative to private car ownership and traditional taxis. By leveraging mobile technology, these services connect passengers with drivers in real time, making urban travel faster and more efficient. One of the biggest advantages of ride-sharing is its ability to reduce traffic congestion. With multiple people sharing rides, fewer cars are needed on the road, leading to less congestion and shorter commute times.',
    image: blog2_img,
  },
  3: {
    title: 'Safety First: How We Ensure Secure Rides',
    content: 'Passenger safety is our top priority. We have implemented driver background checks, emergency assistance, and more. . With millions of users depending on ride-sharing services daily, advanced safety features and strict driver screening processes have become essential to building trust and providing a secure travel experience. From background checks to real-time tracking, technology plays a crucial role in ensuring that every ride is as safe as possible.',
    image: blog3_img,
  },
};

export const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogData[id];

  if (!blog) return <h2>Blog Not Found</h2>;

  return (
    <Container className="blog-details py-5">
      <h1 className="text-center">{blog.title}</h1>
      <img src={blog.image} alt={blog.title} className="blog-image my-3 w-100" />
      <p>{blog.content}</p>
      <Link to="/">
        <Button variant="secondary">Back to Blogs</Button>
      </Link>
    </Container>
  );
};

