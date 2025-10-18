import "dotenv/config";
import { Patient, PatientFlags } from "./types";
import {
  ageRiskScore,
  bloodPressureRiskScore,
  temperatureRiskScore,
} from "./helpers";
import { ApiError, fetchPatients, submitAlertList } from "./api";

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function gatherPatientData(): Promise<Patient[]> {
  let allPatients: Patient[] = [];
  let page = 1;
  const limit = 20;
  let hasNext = true;

  while (hasNext) {
    try {
      const response = await fetchPatients(page, limit);
      if (response) {
        if ("data" in response) {
          allPatients = allPatients.concat(response.data);
          hasNext = response.pagination.hasNext;
        } else if (response.patients) {
          allPatients = allPatients.concat(response.patients);
          hasNext = true;
        } else {
          console.log("No data field in response:", JSON.stringify(response));
        }
        page += 1;
      }
    } catch (error) {
      if (error instanceof ApiError && error.status === 429) {
        console.warn("Rate limit exceeded. Retrying after delay...");
        await delay(15000);
        continue;
      }
      await delay(1000);
      console.error("Error during patient data gathering:", error);
    }
  }
  return allPatients;
}

async function main() {
  const patients = await gatherPatientData();
  if (patients.length === 0) {
    console.log("No patient data available.");
    return;
  }
  console.log(`Total Patients Fetched`, patients.length);

  const alertList: PatientFlags = {
    high_risk_patients: [],
    fever_patients: [],
    data_quality_issues: [],
  };

  patients.forEach((patient) => {
    const bpScore = bloodPressureRiskScore(patient.blood_pressure);
    const tempScore = temperatureRiskScore(patient.temperature);
    const ageScore = ageRiskScore(patient.age);

    const totalRiskScore = bpScore.score + tempScore.score + ageScore.score;

    if (
      bpScore.hasInvalidData ||
      tempScore.hasInvalidData ||
      ageScore.hasInvalidData
    ) {
      alertList.data_quality_issues.push(patient.patient_id);
    }

    if (totalRiskScore >= 4) {
      alertList.high_risk_patients.push(patient.patient_id);
    }
    if (
      tempScore.temperatureValue !== undefined &&
      tempScore.temperatureValue >= 99.6
    ) {
      alertList.fever_patients.push(patient.patient_id);
    }
  });

  console.log("Alert List:", alertList);

  try {
    const submissionResponse = await submitAlertList(alertList);
    console.log("Assessment Results:", JSON.stringify(submissionResponse));
  } catch (error) {
    console.error("Failed to submit alert list:", error);
  }
}

main();
