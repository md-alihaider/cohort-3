import { tool } from "langchain";
import * as z from "zod";
import fs from "fs/promises";
/**
 * create/update multiple files at once (create once if not existed)
 */
export const upsertFileTool = tool(
  async function ({ files }) {
    await Promise.all(
      files.map(async (file) => {
        return await fs.writeFile(file.path, file.content);
      }),
    );
    return "file created successfully";
  },
  {
    name: "upsertFileTool",
    description:
      "Create/Update multiple files at once (create once if not existed)",
    schema: z.object({
      files: z.array(
        z.object({
          path: z.string().describe("The path of the file to create/update"),
          content: z
            .string()
            .describe("The content of the file to create/update"),
        }),
      ),
    }),
  },
);
