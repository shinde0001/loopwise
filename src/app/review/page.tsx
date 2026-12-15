import type { Metadata } from "next";
import Link from "next/link";
import { ReviewSet } from "@/components/ReviewSet";
import { Sign } from "@/components/Tiles";
import { requireUser } from "@/lib/auth";
import { readLesson } from "@/lib/content/load";
import { publicQuestion } from "@/lib/content/public";
import { pickQuestions, reviews } from "@/lib/mastery/review";

export const metadata: Metadata = { title: "Review" };
export const dynamic = "force-dynamic";

export default async function Review() {
  const user = await requireUser();
  const { due, next, kept, all } = reviews(user.id);
  const first = due[0];
  const [language, level, id] = first?.lessonId.split("/") ?? [];
  const lesson = first ? readLesson(language, level, id) : null;
  const days = next ? Math.max(1, Math.ceil((next.dueAt!.getTime() - Date.now()) / 86_400_000)) : 0;
  return (
    <main id="main">
      <section className="cover"><Sign title="Review" lines={["Review"]} />
        <div className="wrap"><p className="big">What you have learned fades unless you use it. Each finished lesson comes back after 1, 3, 7, 16 and 35 days, with four short questions.</p></div>
      </section>
      <div className="wrap section"><div className="measure">
        {lesson ? (
          <>
            <p><b>{due.length} {due.length === 1 ? "lesson is" : "lessons are"} due today.</b> It takes about two minutes each.</p>
            <ReviewSet key={first.lessonId} refTo={{ language, level, lesson: id }} title={lesson.title} href={`/learn/${language}/${level}/${id}`}
              questions={pickQuestions(user.id, first.lessonId).map(publicQuestion)} />
          </>
        ) : (
          <div className="result good"><b>{all.length ? "Nothing to review today." : "No reviews yet."}</b>
            <p>{all.length ? `${next ? `The next review is in ${days} ${days === 1 ? "day" : "days"}. ` : ""}${kept ? `${kept} ${kept === 1 ? "lesson is" : "lessons are"} yours for good.` : ""}` : "When you complete a lesson, it comes back here the next day."}</p>
            <Link className="btn" href="/learn/c/beginner">Go to the course</Link>
          </div>
        )}
      </div></div>
    </main>
  );
}
