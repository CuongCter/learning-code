/** Hợp đồng chung: mỗi môn học phải xuất ra một SubjectManifest. */

export type ContentKind = "lesson" | "flashcard" | "quiz" | "exercise";

export interface LessonMeta {
  id: string;
  title: string;
  /** Tên file MDX (không đuôi) trong subjects/<môn>/content */
  slug: string;
  /** Ước lượng số phút đọc */
  minutes?: number;
}

export interface RoadmapStage {
  id: string;
  title: string;
  lessonIds: string[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
}

/** Bài tập code chạy trong trình duyệt (TypeScript hoặc JavaScript). */
export interface CodeExercise {
  id: string;
  title: string;
  prompt: string;
  /** Code khởi đầu hiển thị trong ô soạn thảo */
  starter: string;
  /**
   * Đoạn test JavaScript, chạy chung phạm vi với code của người học.
   * Có sẵn `test(tên, () => {...})` và `assert(điều_kiện, thông_báo)`.
   */
  tests: string;
  hint?: string;
}

export interface SubjectManifest {
  /** Duy nhất, dùng trong URL: /learn/<id> */
  id: string;
  title: string;
  description: string;
  /** Ký hiệu ngắn (2 chữ) hiện trên gáy sách */
  icon?: string;
  /** Màu riêng của môn (hex), dùng cho gáy sách và điểm nhấn */
  color?: string;
  supports: ContentKind[];
  roadmap: RoadmapStage[];
  lessons: LessonMeta[];
  cards: Flashcard[];
  quizzes: QuizQuestion[];
  exercises?: CodeExercise[];
}
