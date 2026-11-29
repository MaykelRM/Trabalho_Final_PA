import { Routes, Route } from "react-router";
import Layout from "./components/layout";
import HomePage from "./pages/HomePage";
import DatasetsPage from "./pages/DatasetsPage"
import NewDatasetPage from "./pages/NewDatasetPage";
import NewSamplesPage from "./pages/NewSamplesPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {

  return (
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route index element={<HomePage />}/>

          <Route path="/datasets" element={<DatasetsPage />}/>
          <Route path="/cadastrar/dataset" element={<NewDatasetPage />}/>
          <Route path="/cadastrar/amostras" element={<NewSamplesPage />}/>

          <Route path="*" element={<NotFoundPage />}/>

        </Route>
      </Routes>
  )
}

export default App
