import { getSubjects } from "@/core/registry";
import { ReviewSession, type ReviewCard } from "@/core/ui/ReviewSession";

export default function ReviewPage() {
  const cards: ReviewCard[] = getSubjects().flatMap((s) =>
    s.cards.map((c) => ({
      subjectId: s.id,
      subjectTitle: s.title,
      color: s.color,
      cardId: c.id,
      front: c.front,
      back: c.back,
    })),
  );

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 md:px-10 md:py-14">
      <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl">Ôn tập hôm nay</h1>
      <ReviewSession cards={cards} />
    </main>
  );
}
