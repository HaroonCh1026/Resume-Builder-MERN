import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useParams, useHistory } from 'react-router-dom';
import Resume from './Resume';
import styles from './ViewResume.module.css';

function ViewResume() {
  const { id } = useParams();
  const history = useHistory();
  const { currentUser, getResume } = useAuth();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeColor, setActiveColor] = useState('#3b82f6'); // Default blue color

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const resume = await getResume(id);
        if (!resume) {
          throw new Error('Resume not found');
        }
        setResumeData(resume);
        // Set color from resume data if available
        if (resume.color) {
          setActiveColor(resume.color);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id, getResume]);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading resume...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <p>Error: {error}</p>
          <button 
            onClick={() => history.push('/profile')}
            className={styles.button}
          >
            Back to Profile
          </button>
        </div>
      </div>
    );
  }

  if (!resumeData) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <p>No resume data found</p>
          <button 
            onClick={() => history.push('/profile')}
            className={styles.button}
          >
            Back to Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>{resumeData.BasicInfo?.detail?.name || 'My Resume'}</h1>
        <div className={styles.actions}>
          <button
            onClick={() => history.push('/profile')}
            className={styles.button}
          >
            Back to Profile
          </button>
          <button
            onClick={() => window.print()}
            className={`${styles.button} ${styles.printButton}`}
          >
            Print/Download
          </button>
        </div>
      </div>
      
      <div className={styles.resumeContainer}>
        <Resume
          ref={null} // No need for ref here unless you're using it
          information={resumeData}
          sections={{
            workExp: 'workExp',
            project: 'project',
            achievement: 'achievement',
            education: 'education',
            basicInfo: 'basicInfo',
            summary: 'summary',
            other: 'other'
          }}
          activeColor={activeColor}
        />
      </div>
    </div>
  );
}

export default ViewResume;