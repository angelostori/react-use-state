import languages from '../public/languages'

function App() {

  return (
    <>
      <h1>Learn Web development</h1>
      {
        languages.map(lang => (
          <button>{lang.title}</button>
        ))
      }
    </>
  )
}

export default App
