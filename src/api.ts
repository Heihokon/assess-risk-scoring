import { ApiResponse, PatientFlags, SubmissionResponse } from "./types";

const BASE_URL = "https://assessment.ksensetech.com/api";
const API_KEY = process.env.API_KEY || "";
const X_API_KEY_HEADER = "x-api-key";

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = "ApiError";
  }
}

export async function fetchPatients(
  page = 1,
  limit = 15
): Promise<ApiResponse> {
  try {
    const response = await fetch(
      `${BASE_URL}/patients?limit=${limit}&page=${page}`,
      {
        headers: {
          [X_API_KEY_HEADER]: API_KEY,
        },
      }
    );
    if (!response.ok) {
      throw new ApiError("Failed to fetch patients", response.status);
    }
    const data = await response.json();
    console.log("Fetched Patients:", JSON.stringify(data));

    return data as ApiResponse;
  } catch (error) {
    console.error("Error fetching patients:", error);
    throw error;
  }
}

export async function submitAlertList(
  alertList: PatientFlags
): Promise<SubmissionResponse | undefined> {
  try {
    const response = await fetch(`${BASE_URL}/submit-assessment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [X_API_KEY_HEADER]: API_KEY,
      },
      body: JSON.stringify(alertList),
    });
    if (!response.ok) {
      throw new Error("Failed to submit alert list");
    }
    const data = await response.json();
    return data as SubmissionResponse;
  } catch (error) {
    console.error("Error submitting alert list:", error);
    throw error;
  }
}
