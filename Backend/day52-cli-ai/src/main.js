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
    console.error(res.error);
    return;
  }

  const apiKey = res.apiKey;

  rl.close();
}

export default main;
