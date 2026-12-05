import { getSettingsFile } from "./utils/file.utils.js";
import rl from "./utils/readline.js";

async function main() {
  const setting = await getSettingsFile();
  if (!setting.apiKey) {
    const apiKey = await rl.question("Please enter your API key: ");
  }
}

export default main;
