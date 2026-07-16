import { NextRequest } from "next/server";
import { analyzeProject } from "@/lib/gemini";
import { projectInputSchema } from "@/lib/schemas";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = projectInputSchema.parse(body);
    const analysis = await analyzeProject(input);
    return Response.json(analysis);
  } catch (error: unknown) {
    console.error("Analysis failed:", error);

    if (error instanceof Error && error.message.includes("parse")) {
      return Response.json(
        { error: "AI returned an invalid response. Please try again." },
        { status: 502 }
      );
    }

    return Response.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}
