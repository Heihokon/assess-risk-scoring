export function bloodPressureRiskScore(bp: string | null | undefined): {
  score: number;
  hasInvalidData: boolean;
} {
  if (!bp || typeof bp !== "string") {
    return { score: 0, hasInvalidData: true };
  }

  const parts = bp.split("/").map((part) => part.trim());

  if (parts.length !== 2) {
    return { score: 0, hasInvalidData: true };
  }

  const [systolicStr, diastolicStr] = parts;

  if (systolicStr === "" || diastolicStr === "") {
    return { score: 0, hasInvalidData: true };
  }

  if (isNaN(Number(systolicStr)) || isNaN(Number(diastolicStr))) {
    return { score: 0, hasInvalidData: true };
  }

  const systolic = parseInt(systolicStr, 10);
  const diastolic = parseInt(diastolicStr, 10);

  if (systolic < 120 && diastolic < 80) {
    return { score: 0, hasInvalidData: false };
  }
  if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
    return { score: 1, hasInvalidData: false };
  }
  if (
    (systolic >= 130 && systolic <= 139) ||
    (diastolic >= 80 && diastolic <= 89)
  ) {
    return { score: 2, hasInvalidData: false };
  }
  if (systolic >= 140 || diastolic >= 90) {
    return { score: 3, hasInvalidData: false };
  }
  return { score: 0, hasInvalidData: false };
}

export function temperatureRiskScore(
  temp: string | undefined | number | null
): {
  score: number;
  hasInvalidData: boolean;
  temperatureValue?: number;
} {
  if (
    temp === undefined ||
    temp === null ||
    isNaN(Number(temp)) ||
    (typeof temp === "string" && temp.trim() === "")
  ) {
    return { score: 0, hasInvalidData: true };
  }

  const temperature = typeof temp === "string" ? parseFloat(temp) : temp;

  if (temperature <= 99.5) {
    return { score: 0, hasInvalidData: false, temperatureValue: temperature };
  }
  if (temperature > 99.5 && temperature <= 100.9) {
    return { score: 1, hasInvalidData: false, temperatureValue: temperature };
  }

  return { score: 2, hasInvalidData: false, temperatureValue: temperature };
}

export function ageRiskScore(age: string | undefined | number | null): {
  score: number;
  hasInvalidData: boolean;
} {
  if (
    age === undefined ||
    age === null ||
    isNaN(Number(age)) ||
    (typeof age === "string" && age.trim() === "")
  ) {
    return { score: 0, hasInvalidData: true };
  }

  const ageNum = typeof age === "string" ? parseInt(age, 10) : age;

  if (ageNum < 40) {
    return { score: 0, hasInvalidData: false };
  }
  if (ageNum >= 40 && ageNum <= 65) {
    return { score: 1, hasInvalidData: false };
  }
  return { score: 2, hasInvalidData: false };
}
