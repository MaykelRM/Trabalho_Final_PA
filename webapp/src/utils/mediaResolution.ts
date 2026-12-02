const VIDEO_EXTS = ["mp4", "avi", "mov"];

export function getMediaResolution(file: File): Promise<string> {
  return new Promise((resolve) => {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const objectUrl = URL.createObjectURL(file);

    if (VIDEO_EXTS.includes(ext)) {
      const video = document.createElement("video");
      video.preload = "metadata";

      video.onloadedmetadata = () => {
        const res =
          video.videoWidth && video.videoHeight
            ? `${video.videoWidth}x${video.videoHeight}`
            : "Desconhecida";
        URL.revokeObjectURL(objectUrl);
        resolve(res);
      };

      video.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve("Desconhecida");
      };

      video.src = objectUrl;
    } else {
      const img = new Image();

      img.onload = () => {
        const res =
          img.naturalWidth && img.naturalHeight
            ? `${img.naturalWidth}x${img.naturalHeight}`
            : "Desconhecida";
        URL.revokeObjectURL(objectUrl);
        resolve(res);
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve("Desconhecida");
      };

      img.src = objectUrl;
    }
  });
}
