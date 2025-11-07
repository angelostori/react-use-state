import { useState } from 'react'
import languages from '../public/languages'

function App() {

  const [language, setLanguage] = useState(languages[0])

  return (
    <>

      <h1>Learn Web development</h1>
      <div id='buttons'>
        {
          languages.map(lang => (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang)}>{lang.title}</button>
          ))
        }
      </div>

      <div className='window'>
        <strong>{language.title}</strong>
        <p>{language.description}</p>
      </div>

    </>
  )
}

export default App
