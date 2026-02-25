import Contact from './assets/Contact.jsx';
import Counter from './assets/Counter.jsx';
import Hello from './assets/Hello.jsx';

function App() {
  const helloData = [
    { name: 'Anirach', message: 'Hi there' },
    { name: 'Tom', message: 'Hello..' }
  ];

  return (
    <div className='App'>
      <Counter />
      {helloData.map((data, index) => (
        <Hello key={index} name={data.name} message={data.message} />
      ))}

      <Contact email="Anirach@gmail.com" phone ="0817320731" />
    </div>
  );
}

export default App;