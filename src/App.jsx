import Header from "./layouts/Header/Header.jsx";
import TableSection from "./layouts/TableSection/TableSection.jsx";
import Main from "./layouts/Main/Main.jsx";
import SectionFeature from "./layouts/SectionFeature/SectionFeature.jsx";
import SectionApp from "./layouts/SectionApp/SectionApp.jsx";
import SectionNews from "./layouts/SectionNews/SectionNews.jsx";
import SectionCTA from "./layouts/SectionCTA/SectionCTA.jsx";
import Footer from "./layouts/Footer/Footer.jsx";


function App() {

  return (
    <>
      <Header />
      <Main>
          <TableSection/>
          <SectionFeature/>
          <SectionApp/>
          <SectionNews/>
          <SectionCTA/>
      </Main>
          <Footer/>
    </>
  )
}

export default App
