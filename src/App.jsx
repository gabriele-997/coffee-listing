import './App.css'
import CoffeeList from './components/CoffeeList/CoffeeList'
import Hero from './components/Hero/Hero'

function App() {

  return (
    <>
    <Hero />
    <main className="container">
      <section className="our-collection">
          <h1 className="title">Our Collection</h1>
          <p className="description">Introducing our Coffee Collection, a selection of unique coffees from different roast types and origins, expertly roasted in small batches and shipped fresh weekly.</p>
          <CoffeeList/>
      </section>
    </main>
   
    </>
  )
}

export default App
