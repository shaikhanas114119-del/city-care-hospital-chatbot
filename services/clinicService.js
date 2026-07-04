import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const clinicFilePath = path.join(
  __dirname,
  "../data/clinic.json"
);

export function getClinicData() {
  const rawClinicData = fs.readFileSync(
    clinicFilePath,
    "utf-8"
  );

  return JSON.parse(rawClinicData);
}