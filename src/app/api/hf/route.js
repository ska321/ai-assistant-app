import { HfInference } from "@huggingface/inference";
import { NextResponse } from "next/server";

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (!messages || !messages.length) {
      return NextResponse.json(
        { message: "Messages array is required" },
        { status: 400 }
      );
    }

    const lastMessage = messages[messages.length - 1]?.content?.toLowerCase();

    // 🔹 Custom Rule: If user asks about "who made you" or build-related
    const customTriggers = [
      "who made you",
      "who created you",
      "who build you",
      "who built you",
      "who developed you",
      "who is your maker",
      "who is your creator",
    ];

    if (customTriggers.some((phrase) => lastMessage.includes(phrase))) {
      return NextResponse.json(
        { response: "I was created by the Akash Bhowmik team. I am a large language model trained on a variety of text data with the ability to generate human-like text based on prompts or instructions given to me. I don't have the ability to physically exist or have emotions, sensations, or a personality. I'm here to help answer questions, generate ideas, and assist with various tasks to the best of my ability. Is there something specific you'd like me to help you with?" },
        { status: 200 }
      );
    }

    // Default: forward to Hugging Face
    const model = "mistralai/Mistral-7B-Instruct-v0.2";
    const result = await hf.chatCompletion({
      model,
      messages,
    });

    const generatedText =
      result?.choices?.[0]?.message?.content || "No response from model.";

    return NextResponse.json({ response: generatedText }, { status: 200 });
  } catch (error) {
    console.error("HF API Error:", error);
    return NextResponse.json(
      { message: "Error connecting to Hugging Face." },
      { status: 500 }
    );
  }
}
