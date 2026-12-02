import type { AddSamplesPayload } from "../types/sample";

const API_URL = "http://localhost:8000";

export async function addSamplesToDataset(payload: AddSamplesPayload): Promise<void> {
  // Quando conectar ao FastAPI, descomente este bloco:
  /*
  const formData = new FormData();
  formData.append("target_dataset_id", payload.target_dataset_id);
  formData.append("action_label", payload.action_label);
  formData.append("reused_classes", JSON.stringify(payload.reused_classes));

  payload.files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await fetch(`${API_URL}/datasets/${payload.target_dataset_id}/samples`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar amostras.");
  }
  */

  // Simulação temporária antes de ligar a API:
  await new Promise((resolve) => setTimeout(resolve, 400));
}
