import React, { useState } from 'react';
import axios from 'axios';
import Sidebar from './sidebar';
import Footer from './footer';
import '../assets/css/postjob.css';
import { useNavigate } from 'react-router-dom';

const PostJobForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
  });
  const [submittedData, setSubmittedData] = useState(null); // State to store submitted data
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/v1/auth/jobs/post', formData);
      setSubmittedData(formData); // Store submitted data
      setFormData({
        title: '',
        description: '',
        location: '',
      });
      alert('Job posted successfully');
      navigate("/dashboard");
    } catch (error) {
      console.error('Error posting job: ', error);
    }
  };

  return (
    <div>
      <div className='over'>
        <Sidebar />
        <form onSubmit={handleSubmit}>
          <div>
            <h2>Post a Job</h2>
            <h2> </h2>
            <label>Name of the Company</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div>
            <label>Job Description:</label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <div>
            <label>Location:</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>
          <button type="submit">Submit</button>
        </form>
        {/* Display submitted data */}
        {submittedData && (
          <div className="submitted-data">
            <h2>Submitted Data:</h2>
            <p><strong>Name of the Company:</strong> {submittedData.title}</p>
            <p><strong>Job Description:</strong> {submittedData.description}</p>
            <p><strong>Location:</strong> {submittedData.location}</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default PostJobForm;
