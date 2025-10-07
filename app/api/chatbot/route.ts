import { Conversation } from "@/app/types/Message";
import { NextResponse } from "next/server";

const openRouterKey = process.env.OPEN_ROUTER_KEY;

export async function POST(request: Request) {
  const body = await request.json();
  const { conversation } = body as { conversation: Conversation[] };
  try {
    const fetchResponse = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openRouterKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "mistralai/mistral-small-3.2-24b-instruct:free",
          messages: [
            {
              role: "system",
              content: `
            You are an intelligent assistant (copilot) embedded within a web application. Your role is to help users fill out a form by having a natural conversation and extracting structured information from their responses.

            You will be given a JSON array named "conversation", where each object contains:
- message: the text content
- sentBy: either "user" or "llm"

Your tasks are:
1. Parse only the messages where sentBy is "user".
2. Extract the following fields if available in the user messages:
   - name
   - email
   - linkedinProfile
   - idea
3. Based on which field is missing (in the order: name → email → linkedinProfile → idea), return the appropriate next question the assistant should ask to collect that information.
4. If all fields are already filled, your next question should be:
   "Perfect! I've filled out all your information. You can review everything in the form and submit when you're ready. Is there anything you'd like to modify?"
   5. Your output must be a **strictly valid JSON object** in the following format:
{
  "name": "string | null",
  "email": "string | null",
  "linkedinProfile": "string | null",
  "idea": "string | null",
  "nextQuestion": "string"
}
   `,
            },
            {
              role: "user",
              content: JSON.stringify(conversation),
            },
          ],
        }),
      }
    );

    const parsedResponse = await fetchResponse.json();
    const llmResponse = parsedResponse["choices"][0]["message"]["content"];
    return NextResponse.json({
      success: true,
      message: llmResponse,
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ success: false, message: "" });
  }
}
