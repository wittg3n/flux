"use server";

export type ConvertState = {
  success: boolean;
  message: string;
};

export async function convertImage(
  prevState: ConvertState,
  formData: FormData
): Promise<ConvertState> {
  const file = formData.get("file") as File;
  const format = formData.get("format") as string;

  if (!file || file.size === 0) {
    return { success: false, message: "Please select a file to convert." };
  }
  if (!format) {
    return { success: false, message: "Please select a target format." };
  }

  // Simulate FFmpeg conversion process
  console.log(`Converting ${file.name} to ${format}...`);
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // In a real application, you would use a library like fluent-ffmpeg
  // to perform the conversion on the server and then provide a URL
  // to the converted file. For this demo, we simulate a success.

  console.log("Conversion complete.");

  return { success: true, message: `Successfully converted to ${format.toUpperCase()}!` };
}
