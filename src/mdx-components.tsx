import type { MDXComponents } from "mdx/types";
import { Demo } from "@/core/ui/Demo";

// Bắt buộc với @next/mdx trong App Router. Kiểu dáng bài học nằm ở class .lesson trong globals.css.
const components: MDXComponents = { Demo };

export function useMDXComponents(): MDXComponents {
  return components;
}
