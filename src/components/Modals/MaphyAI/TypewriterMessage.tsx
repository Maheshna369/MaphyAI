"use client";

import { useEffect, useRef, useState } from "react";
import MarkdownMessage from "./MarkdownMessage";

interface TypewriterMessageProps {
  content: string;
  isStreaming?: boolean;
}

const TypewriterMessage = ({
  content,
  isStreaming = false,
}: TypewriterMessageProps) => {
  const [displayedContent, setDisplayedContent] = useState("");
  const targetContentRef = useRef(content);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Keep the latest streamed content
  useEffect(() => {
    targetContentRef.current = content;
  }, [content]);

  // Start / continue the typewriter
  useEffect(() => {
    if (
      intervalRef.current !== null ||
      displayedContent.length >= content.length
    ) {
      return;
    }

    intervalRef.current = setInterval(() => {
      setDisplayedContent((prev) => {
        const target = targetContentRef.current;

        if (prev.length >= target.length) {
          if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          return prev;
        }

        return target.slice(0, prev.length + 1);
      });
    }, 18); // typing speed
  }, [content, displayedContent]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  return (
    <div>
      <MarkdownMessage content={displayedContent} />

      {isStreaming && (
        <span
          className="ml-0.5 inline-block h-4 w-0.5 animate-pulse rounded-full bg-slate-500 align-middle"
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default TypewriterMessage;
