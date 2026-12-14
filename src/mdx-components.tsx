import type { MDXComponents } from "mdx/types";

// Bắt buộc với @next/mdx trong App Router. Kiểu dáng bài học nằm ở class .lesson trong globals.css.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
