import fs from "fs/promises";
import { CONFIG_DIR, HOME_DIR } from "./costants.js";
import path from "path";
import axios from "axios";
import { error } from "console";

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

/**
 * Save apikey to the setting file
 */

export async function saveApiKey(apiKey) {
  const settingFilePath = path.join(CONFIG_DIR, "settings.json");

  const settingsContent = await getSettingsFile();

  await fs.writeFile(
    settingFilePath,
    JSON.stringify({
      ...settingsContent,
      apiKey,
    }),
  );
}

/**
 * Get Api from setting file
 */
export async function getApiKey() {
  const settings = await getSettingsFile();
  const apiKey = settings.apiKey || null;
  if (!apiKey) {
    return {
      error: "API key not found in setting file",
    };
  }
  try {
    const response = await axios.get("https://api.groq.com/openai/v1/models", {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });
    return {
      apiKey,
    };
  } catch (err) {
    return {
      error: "Invalid API key",
    };
  }
}
