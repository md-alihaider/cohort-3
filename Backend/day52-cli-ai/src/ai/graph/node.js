import { ChatGroq } from "@langchain/groq";
import { getApiKey } from "../../utils/file.utils.js";
import { AIMessage } from "langchain";
import { upsertFileTool } from "../tools/file.tool.js";
/**
 * Handles the LLM node logic in the graph.
 * @params {Object} state - The current state of the graph.
 * @returns {Promise<Object>} - The updated state after processing the LLM node.
 */
export async function LLMNode(state, config) {
  //console.log(config); // when we want to only read data we put it in config
  const model = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: (await getApiKey()).apiKey,
  });

  const modelWithTool = model.bindTools([upsertFileTool]);

  const stream = await modelWithTool.stream(state.messages);

  process.stdout.write("[AI]: ");

  let aiMessage = "";
  for await (const chunk of stream) {
    process.stdout.write(chunk.text);
    console.log(chunk);
    aiMessage += chunk.text;
  }

  process.stdout.write("\n");

  return {
    messages: [...state.messages, new AIMessage(aiMessage)],
  };
}
