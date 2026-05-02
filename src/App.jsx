import Header from "./components/Header"
import List from "./components/List"
import Navbar from "./components/Navbar"


function App() {
  const names=['Lucia','Enrico','Giovanni'];

  return (
    <>
      <Navbar/>
      <Header/>
      {/* il primo "names" è l'attrubuto del componente List  */}
      <List names={names}/> 
    </>
  )
}

export default App
