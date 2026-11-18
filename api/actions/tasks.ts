"use server";

import { ServerActionFormState } from "@/types/actions";

export async function createTask(previousState: ServerActionFormState, formData: FormData): Promise<ServerActionFormState> {
  // Simulate a slow database request
  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log(formData.get("url"));
  return {
    message: "Success",
    submissionId: 1,
    success: true
  };
}
