/** Hợp đồng chung: mỗi môn học phải xuất ra một SubjectManifest. */

export type ContentKind = "lesson" | "flashcard" | "quiz";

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
}
