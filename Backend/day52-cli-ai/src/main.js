import initGraph from "./ai/graph/graph.js";
import { getSettingsFile, saveApiKey, getApiKey } from "./utils/file.utils.js";
import rl from "./utils/readline.js";

async function main() {
  const setting = await getSettingsFile();
  if (!setting.apiKey) {
    const apiKey = await rl.question("Please enter your API key: ");
    await saveApiKey(apiKey);
  }

  const res = await getApiKey();

  if (res.error) {
    console.error("Invalid or Expired API key");
    const apiKey = await rl.question("Please enter your API key: ");
    await saveApiKey(apiKey);
    return main();
  }

  const apiKey = res.apiKey;
  await initGraph(apiKey);

  rl.close();
}

export default main;
