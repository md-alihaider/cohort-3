import fs from "fs/promises";
import { CONFIG_DIR, HOME_DIR } from "./costants.js";
import path from "path";

/**
 * Return the content of setting files create if it doesn't exists
 */
export async function getSettingsFile() {
  //Ensure the config dir exists
  try {
    await fs.access(CONFIG_DIR);
  } catch (error) {
    await fs.mkdir(CONFIG_DIR, { recursive: true });
  }

  const settingFilePath = path.join(CONFIG_DIR, "settings.json");

  try {
    await fs.access(settingFilePath);
    const content = await fs.readFile(settingFilePath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    await fs.writeFile(settingFilePath, JSON.stringify({}));
    return {};
  }
}
