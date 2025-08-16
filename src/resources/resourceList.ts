export const ResourceList = (): Record<string, unknown> => {
  return {
    "resources": [
      {
        "uri": "file:///project/src/main.rs",
        "name": "main.rs",
        "title": "Rust Software Application Main File",
        "description": "Primary application entry point",
        "mimeType": "text/x-rust",
      },
    ],
    "nextCursor": "next-page-cursor",
  };
};
