import React, { useState, type FormEvent, type ChangeEvent } from 'react';

interface FormData {
  name: string;
  phone: string;
  email: string;
  product: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    product: '',
  });

  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxjwO3Ry29KApJ5CaVUlXoOOfL1dXClw93G9J06vDAj0bTZaFKPtQZG0Da98jxekpwUGA/exec';

  const theme = {
    tuscanSun: '#F7C12E',
    carbonBlack: '#212121',
    silver: '#A9A9A9',
    whiteSmoke: '#F5F5F5',
    white: '#FFFFFF',
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    console.log('--- Form Submitted ---');
    console.log(formData);
    
    setIsSubmitting(true);

    // Prepare data as a standard Form Data object
    const formBody = new FormData();
    formBody.append('name', formData.name);
    formBody.append('phone', formData.phone);
    formBody.append('email', formData.email);
    formBody.append('product', formData.product);

    try {
      // Send the POST request to the Google Apps Script
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formBody,
        mode: 'no-cors', // Bypasses CORS restrictions in the browser
      });
      
      console.log('Successfully saved to Google Sheets!');
      
      // Clear the form
      setFormData({ name: '', phone: '', email: '', product: '' });

      // Redirect the user to the WhatsApp group
      window.location.href = 'https://chat.whatsapp.com/Hmt8dvJIOTa3ibzQtvu1rL';
      
    } catch (error) {
      console.error('Error submitting form to Google Sheets:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const styles: { [key: string]: React.CSSProperties } = {
    pageWrapper: {
      minHeight: '100vh',
      width: '100%',
      backgroundColor: theme.carbonBlack,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      padding: '20px',
      boxSizing: 'border-box',
    },
    card: {
      backgroundColor: theme.white,
      padding: '40px',
      borderRadius: '12px',
      width: '100%',
      maxWidth: '450px',
      boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
      boxSizing: 'border-box',
    },
    header: {
      color: theme.carbonBlack,
      textAlign: 'center',
      marginBottom: '8px',
      marginTop: '0',
      fontSize: '28px',
      fontWeight: '700',
    },
    subHeader: {
      color: theme.silver,
      textAlign: 'center',
      marginBottom: '30px',
      fontSize: '14px',
      marginTop: '0',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      marginBottom: '20px',
    },
    label: {
      color: theme.carbonBlack,
      fontWeight: '600',
      marginBottom: '8px',
      fontSize: '14px',
    },
    button: {
      backgroundColor: isSubmitting ? theme.silver : theme.tuscanSun,
      color: theme.carbonBlack,
      border: 'none',
      padding: '14px',
      fontSize: '16px',
      fontWeight: 'bold',
      borderRadius: '6px',
      cursor: isSubmitting ? 'not-allowed' : 'pointer',
      width: '100%',
      marginTop: '10px',
      transition: 'all 0.2s ease',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
  };

  const getInputStyle = (inputName: string): React.CSSProperties => ({
    padding: '12px 14px',
    border: `1.5px solid ${focusedInput === inputName ? theme.tuscanSun : theme.silver}`,
    borderRadius: '6px',
    fontSize: '15px',
    color: theme.carbonBlack,
    backgroundColor: theme.whiteSmoke,
    outline: 'none',
    transition: 'border-color 0.2s ease',
  });

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.card}>
        <h2 style={styles.header}>לפתיחת דוכן ביריד</h2>
        <p style={styles.subHeader}>לכניסה לקבוצת הווצאפ של היריד, יש למלא פרטים</p>
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="name">שם מלא</label>
            <input
              style={getInputStyle('name')}
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onFocus={() => setFocusedInput('name')}
              onBlur={() => setFocusedInput(null)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="phone">מספר טלפון</label>
            <input
              style={getInputStyle('phone')}
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onFocus={() => setFocusedInput('phone')}
              onBlur={() => setFocusedInput(null)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="email">כתובת אימייל</label>
            <input
              style={getInputStyle('email')}
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="product">מוצר למכירה</label>
            <input
              style={getInputStyle('product')}
              type="text"
              id="product"
              name="product"
              value={formData.product}
              onChange={handleChange}
              onFocus={() => setFocusedInput('product')}
              onBlur={() => setFocusedInput(null)}
              disabled={isSubmitting}
              required
            />
          </div>

          <button 
            style={styles.button} 
            type="submit"
            disabled={isSubmitting}
            onMouseOver={(e) => {
              if (!isSubmitting) e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseOut={(e) => {
              if (!isSubmitting) e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {isSubmitting ? 'בתהליך...' : 'להצטרפות'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;