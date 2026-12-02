import type { AddSamplesPayload } from "../types/sample";
import { getMediaResolution } from "../utils/mediaResolution";

const API_URL = "http://localhost:8000";

export async function addSamplesToDataset(payload: AddSamplesPayload): Promise<void> {
  const formData = new FormData();
  formData.append("target_dataset_id", payload.target_dataset_id);
  formData.append("action_label", payload.action_label);
  formData.append("reused_classes", JSON.stringify(payload.reused_classes));

  // Extrai a resolução (ex: "1920x1080") de cada arquivo antes de enviar
  const resolutions = await Promise.all(
    payload.files.map((file) => getMediaResolution(file))
  );

  payload.files.forEach((file, index) => {
    formData.append("files", file);
    formData.append("resolutions", resolutions[index]);
  });

  const response = await fetch(`${API_URL}/dataset-files/samples`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar amostras.");
  }
}
