import { NextResponse } from "next/server";
import { IdeaFilter, IdeaMood, IdeaCategory, IdeaMedium, pickRandomIdea } from "@/lib/ideas";

const isMood = (value: string | null): value is IdeaMood =>
  value !== null &&
  ["serene", "playful", "futuristic", "dramatic", "nostalgic"].includes(value);

const isCategory = (value: string | null): value is IdeaCategory =>
  value !== null && ["experience", "product", "story", "campaign"].includes(value);

const isMedium = (value: string | null): value is IdeaMedium =>
  value !== null && ["web", "installation", "mobile", "print", "mixed"].includes(value);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const filter: IdeaFilter = {};

  const mood = searchParams.get("mood");
  if (isMood(mood)) {
    filter.mood = mood;
  }

  const category = searchParams.get("category");
  if (isCategory(category)) {
    filter.category = category;
  }

  const medium = searchParams.get("medium");
  if (isMedium(medium)) {
    filter.medium = medium;
  }

  const idea = pickRandomIdea(filter);

  if (!idea) {
    return NextResponse.json(
      {
        error: "No ideas matched the requested filters.",
      },
      { status: 404 },
    );
  }

  return NextResponse.json(idea);
}

