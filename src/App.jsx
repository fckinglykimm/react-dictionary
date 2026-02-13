import React from 'react'
import './App.css'
import { useState } from 'react'

const App = () => {
  const[word, setWord] = useState('');
  const[result, setResult] = useState(null);
  const[error, setError] = useState(null);
  const[loading, setLoading] = useState(false);

  const searchWord = async () => {
    const trimmed = word.trim();
    if (!trimmed) {
      setError('...Please enter a word');
      setResult(null);
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${trimmed}`);
      if (!response.ok) {
        throw new Error('Word not found');
      }
      const data = await response.json();
      setResult(data[0]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return ( 
    <>
    <div className='header'>
      <h1>141 Dictionary App</h1>
      <div className='header-input'>
        <input type='text' placeholder='Search for a word...'
        value={word}
        onChange={(e)=>setWord(e.target.value)}/>
        <button onClick={searchWord} className='search-button'>
          <img src="search.png" alt="Search" className='search-img'></img>
        </button>
      </div>
      {
        loading&&<p>Loading...</p>
      }{
        error && <p className='error'>{error}</p>
      }{
        result && (
          <>
          <div className='result'>
            <h2>{result.word}</h2>
            <p>
              {result?.meanings?.[0]?.definitions?.[0]?.definition}
            </p>
          </div>
          <div className='meanings'>
            <h3>Meanings:</h3>
                {result.meanings.map((m, i) => (
                  <div key={i}>
                    <b>{m.partOfSpeech}</b>
                    <p>{m.definitions[0].definition}</p>
                    {m.definitions[0].example && (
                      <i>Example: {m.definitions[0].example}</i>
                    )}
                  </div>
                ))}
          </div>
          </>
        )
      }
    </div>
    </> 
  )
}

export default App