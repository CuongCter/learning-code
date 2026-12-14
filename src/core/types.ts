/** Hợp đồng chung: mỗi môn học phải xuất ra một SubjectManifest. */

export type ContentKind = "lesson" | "flashcard" | "quiz" | "exercise";

export interface LessonMeta {
  id: string;
  title: string;
  /** Tên file MDX (không đuôi) trong subjects/<môn>/content */
  slug: string;
  /** Ước lượng số phút đọc */
  minutes?: number;
  /** Mới có tên bài, chưa có nội dung MDX */
  soon?: boolean;
}

/** Loại môn: ngôn ngữ, kiến thức nền, hoặc công nghệ/framework. */
export type SubjectKind = "language" | "foundation" | "tech";

/** Mức độ vào môn: 1 nhập môn, 2 cơ bản, 3 nâng cao. */
export type SubjectLevel = 1 | 2 | 3;

export type PathNeed = "required" | "recommended";

export interface PathItem {
  subjectId: string;
  need: PathNeed;
  /** Vì sao môn này nằm ở đây, nói bằng ngôn ngữ người mới */
  why: string;
}

export interface PathStage {
  id: string;
  title: string;
  /** Người học chỉ cần chọn một trong các môn của chặng (ví dụ ngôn ngữ) */
  pickOne?: boolean;
  items: PathItem[];
}

/** Lộ trình nghề nghiệp: chuỗi chặng, mỗi chặng gồm các môn. */
export interface CareerPath {
  id: string;
  title: string;
  /** Công việc này làm gì, một hai câu */
  summary: string;
  /** Hợp với ai */
  fitsFor: string;
  /** Ước lượng tổng thời gian học, ví dụ "8 đến 12 tháng" */
  duration: string;
  color: string;
  icon: string;
  stages: PathStage[];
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
  kind: SubjectKind;
  level: SubjectLevel;
  /** Dùng để làm gì, ví dụ ["Web", "Backend"] */
  usedFor: string[];
  /** Môn nên học trước (id môn) */
  prerequisites: string[];
  supports: ContentKind[];
  roadmap: RoadmapStage[];
  lessons: LessonMeta[];
  cards: Flashcard[];
  quizzes: QuizQuestion[];
  exercises?: CodeExercise[];
}
