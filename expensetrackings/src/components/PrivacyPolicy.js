
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  Database,
  FileText
} from 'lucide-react';

const PrivacyPolicy = ({ onBack }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const sections = [
    {
      icon: <Database size={24} />,
      title: "1. Information We Collect",
      content:
        "We collect minimal information required to provide our services. This includes your name, email address (for account recovery), and the financial transaction data you explicitly enter into the system. We do not track your location or device metadata."
    },
    {
      icon: <FileText size={24} />,
      title: "2. How We Use Your Data",
      content:
        "Your data is used solely for the purpose of generating your personal financial analytics. We do not sell, trade, or rent your personal identification information to others. Your financial habits remain private to you."
    },
    {
      icon: <Lock size={24} />,
      title: "3. Data Security",
      content:
        "We implement industry-standard security measures. Your passwords are hashed using Bcrypt before being stored in our database. We use JSON Web Tokens (JWT) to ensure your session remains secure."
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "4. Your Rights",
      content:
        "You own your data. You have the right to export your transaction history or request the permanent deletion of your account and all associated data at any time via the dashboard settings."
    }
  ];

  return (
    <div className="container">
      <header className="app-header">
        <div className="flex-row">
          <button
            onClick={handleBack}
            className="btn-icon"
            type="button"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>

          <span className="title-md">Privacy Policy</span>
        </div>
      </header>

      <div
        className="dashboard-content"
        style={{
          marginTop: '30px',
          maxWidth: '800px',
          marginInline: 'auto'
        }}
      >
        {/* Header Card */}
        <div
          className="card"
          style={{
            padding: '40px',
            textAlign: 'center',
            marginBottom: '30px',
            borderBottom: '4px solid var(--primary)'
          }}
        >
          <ShieldCheck
            size={48}
            color="var(--primary)"
            style={{ marginBottom: '20px' }}
          />

          <h1
            className="title-lg"
            style={{ fontSize: '2rem', marginBottom: '10px' }}
          >
            Your Privacy Matters
          </h1>

          <p className="text-muted">
            Last Updated: {new Date().toLocaleDateString()}
          </p>

          <p
            className="text-muted"
            style={{
              marginTop: '15px',
              maxWidth: '600px',
              marginInline: 'auto'
            }}
          >
            Transparency is our core value. This policy outlines exactly how
            we handle your financial data.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="card" style={{ padding: '0' }}>
          {sections.map((section, index) => (
            <div
              key={index}
              style={{
                padding: '30px',
                borderBottom:
                  index !== sections.length - 1
                    ? '1px solid var(--border-color)'
                    : 'none',
                display: 'flex',
                gap: '20px',
                alignItems: 'flex-start'
              }}
            >
              <div
                style={{
                  minWidth: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--input-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)'
                }}
              >
                {section.icon}
              </div>

              <div>
                <h3
                  className="title-md"
                  style={{ marginBottom: '10px', fontSize: '1.2rem' }}
                >
                  {section.title}
                </h3>

                <p
                  className="text-muted"
                  style={{ lineHeight: '1.6' }}
                >
                  {section.content}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            textAlign: 'center',
            marginTop: '40px',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem'
          }}
        >
          Questions? Contact us at privacy@expensetracker.com
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
