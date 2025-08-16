import { JsonRpcRequest } from "@/types/jsonRpc.ts";

export const mainRsResourceHandler = (
  _request: JsonRpcRequest,
  uri: string,
): Record<string, unknown> => {
  return {
    "contents": [
      {
        "uri": uri,
        "name": "main.rs",
        "title": "Rust Software Application Main File",
        "mimeType": "text/x-rust",
        "text": 'fn main() {\n    println!("Hello world!");\n}',
      },
    ],
  };
};
