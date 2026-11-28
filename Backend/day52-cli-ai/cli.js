#!/usr/bin/env node
import "dotenv/config";
import os from "os"
import path from "path"

// upsertFiles => create file, update if exists
// readFiles => read the content of FileSystem
// deleteFiles => delete the specified files

const homeDir = os.homedir()
console.log(homeDir)