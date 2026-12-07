import { Routes, Route } from "react-router";
import Layout from "./components/layout";
import HomePage from "./pages/HomePage/HomePage";
import DatasetsPage from "./pages/DatasetsPage/DatasetsPage";
import DatasetDetailPage from "./pages/DatasetDetailPage/DatasetDetailPage";
import SampleDetailPage from "./pages/SampleDetailPage/SampleDetailPage";
import NewDatasetPage from "./pages/NewDatasetPage/NewDatasetPage";
import NewSamplesPage from "./pages/NewSamplesPage/NewSamplesPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";
import EditDatasetPage from "./pages/EditDatasetPage/EditDatasetPage";
import EditDatasetSamplesPage from "./pages/EditDatasetSamples/EditDatasetSamples";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route path="/datasets" element={<DatasetsPage />} />
        <Route path="/datasets/:datasetId" element={<DatasetDetailPage />} />
        <Route path="/cadastrar/dataset" element={<NewDatasetPage />} />
        <Route path="/datasets/:datasetId/amostras/:fileId" element={<SampleDetailPage />} />
        <Route path="/cadastrar/amostras" element={<NewSamplesPage />} />
        <Route path="/datasets/:datasetId/editar" element={<EditDatasetPage />} />
        <Route path="/datasets/:datasetId/amostras/editar" element={<EditDatasetSamplesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
