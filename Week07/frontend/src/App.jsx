import React, { useState } from 'react';

function App() {
  const [inputLanguage, setInputLanguage] = useState('English');
  const [outputLanguage, setOutputLanguage] = useState('German');
  const [inputText, setInputText] = useState('I like programming.');
  const [translation, setTranslation] = useState('Ich programmiere gerne.');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input_language: inputLanguage,
          output_language: outputLanguage,
          input: inputText,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      const data = await response.json();
      setTranslation(data.translation);
    } catch (err) {
      console.error('Translation error:', err);
      setError('Failed to fetch translation. Make sure your Uvicorn backend is running on http://localhost:8000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Text Translator</h1>

        {error && <div style={styles.errorBanner}>{error}</div>}

        {/* Dropdowns Row */}
        <div style={styles.row}>
          <fieldset style={styles.fieldset}>
            <legend style={styles.legend}>Input Language</legend>
            <select
              value={inputLanguage}
              onChange={(e) => setInputLanguage(e.target.value)}
              style={styles.select}
            >
              <option value="English">English</option>
              <option value="Malay">Malay</option>
              <option value="Traditional Chinese">Traditional Chinese</option>
              <option value="Japanese">Japanese</option>
            </select>
          </fieldset>

          <fieldset style={styles.fieldset}>
            <legend style={styles.legend}>Output Language</legend>
            <select
              value={outputLanguage}
              onChange={(e) => setOutputLanguage(e.target.value)}
              style={styles.select}
            >
              <option value="German">German</option>
              <option value="English">English</option>
              <option value="Malay">Malay</option>
              <option value="Traditional Chinese">Traditional Chinese</option>
              <option value="Japanese">Japanese</option>
              <option value="Spanish">Spanish</option>
              <option value="Urdu">Urdu</option>
              <option value="Rungus">Rungus</option>
              <option value="Kadazan">Kadazan</option>
              <option value="Sabahan Malay">Sabahan Malay</option>
            </select>
          </fieldset>
        </div>

        {/* Text Areas Row */}
        <div style={styles.row}>
          <fieldset style={styles.fieldset}>
            <legend style={styles.legend}>Enter text to translate</legend>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={styles.textarea}
              placeholder="Type your message here..."
            />
          </fieldset>

          <fieldset style={styles.fieldset}>
            <legend style={styles.legend}>Translation</legend>
            <textarea
              value={translation}
              readOnly
              style={{ ...styles.textarea, backgroundColor: '#f9f9f9' }}
              placeholder={loading ? 'Translating...' : 'Translation will appear here...'}
            />
          </fieldset>
        </div>

        {/* Submit Button */}
        <div style={styles.buttonContainer}>
          <button
            onClick={handleTranslate}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'TRANSLATING...' : 'TRANSLATE'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Inline CSS matching your screenshot layout
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f4f5f7',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '20px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    padding: '32px 40px',
    maxWidth: '850px',
    width: '100%',
  },
  title: {
    textAlign: 'center',
    fontSize: '28px',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '28px',
  },
  row: {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  fieldset: {
    flex: 1,
    minWidth: '280px',
    border: '1px solid #d0d5dd',
    borderRadius: '6px',
    padding: '8px 12px',
    margin: 0,
  },
  legend: {
    fontSize: '12px',
    color: '#667085',
    padding: '0 4px',
  },
  select: {
    width: '100%',
    border: 'none',
    outline: 'none',
    fontSize: '16px',
    color: '#101828',
    backgroundColor: 'transparent',
    padding: '6px 0',
  },
  textarea: {
    width: '100%',
    height: '140px',
    border: 'none',
    outline: 'none',
    resize: 'vertical',
    fontSize: '15px',
    color: '#101828',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    backgroundColor: 'transparent',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '24px',
  },
  button: {
    backgroundColor: '#1565c0',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    padding: '12px 48px',
    fontSize: '14px',
    fontWeight: '700',
    letterSpacing: '0.5px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },
  errorBanner: {
    backgroundColor: '#fef2f2',
    color: '#991b1b',
    padding: '10px 14px',
    borderRadius: '6px',
    fontSize: '14px',
    marginBottom: '20px',
    border: '1px solid #fecaca',
  },
};

export default App;