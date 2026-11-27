'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  BookOpen,
  Bot,
  ChevronDown,
  MessageCircle,
  Scale,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { PrototypeBanner } from '@/components/shared/PrototypeBanner';
import {
  demoConversation,
  demoResponses,
  demoSuggestedQuestions,
} from '@/data/demo-responses';
import { cn } from '@/lib/utils';
import type { ChatMessage, SuggestedQuestion } from '@/types';

const CATEGORY_KEYWORDS: Array<{ category: string; keywords: string[] }> = [
  {
    category: 'salary',
    keywords: ['salary', 'wage', 'delay', 'late', 'pay', 'বেতন', 'মজুরি', 'দেরি'],
  },
  {
    category: 'overtime',
    keywords: ['overtime', 'ot', 'extra hour', 'hours', 'ওভারটাইম', 'ঘণ্টা'],
  },
  {
    category: 'deductions',
    keywords: ['deduct', 'cut', 'fine', 'notice', 'কর্তন', 'কাটা', 'নোটিশ'],
  },
  {
    category: 'documents',
    keywords: [
      'appointment',
      'letter',
      'document',
      'id card',
      'slip',
      'নিয়োগপত্র',
      'নথি',
      'স্লিপ',
    ],
  },
  {
    category: 'termination',
    keywords: [
      'terminat',
      'fire',
      'dismiss',
      'layoff',
      'resign',
      'চাকরিচ্যু',
      'বরখাস্ত',
    ],
  },
  {
    category: 'complaints',
    keywords: [
      'complaint',
      'report',
      'concern',
      'grievance',
      'harass',
      'অভিযোগ',
      'রিপোর্ট',
      'উদ্বেগ',
    ],
  },
];

function matchCategory(input: string): string {
  const lower = input.toLowerCase();
  for (const entry of CATEGORY_KEYWORDS) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.category;
    }
  }
  return 'default';
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-deep-navy">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`i-${keyIdx++}`} className="italic text-secondary-text">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedMessageContent({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);

  return (
    <div className="space-y-2.5 text-sm leading-relaxed">
      {blocks.map((block, blockIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const numberedLines = lines.filter((l) =>
          /^(\d+|[০-৯]+)\.\s+/.test(l.trim())
        );

        if (numberedLines.length > 0 && numberedLines.length === lines.length) {
          return (
            <ol key={blockIdx} className="space-y-1.5 pl-1">
              {lines.map((line, lineIdx) => {
                const match = line.trim().match(/^(\d+|[০-৯]+)\.\s+(.*)$/);
                const num = match ? match[1] : `${lineIdx + 1}`;
                const body = match ? match[2] : line;
                return (
                  <li key={lineIdx} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft-mint text-xs font-semibold text-primary-teal">
                      {num}
                    </span>
                    <span className="flex-1">{renderInlineMarkdown(body)}</span>
                  </li>
                );
              })}
            </ol>
          );
        }

        return (
          <div key={blockIdx} className="space-y-1">
            {lines.map((line, lineIdx) => (
              <p key={lineIdx}>{renderInlineMarkdown(line)}</p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function formatMessageTime(iso: string, language: 'en' | 'bn'): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString(language === 'bn' ? 'bn-BD' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

const emptySubscribe = () => () => {};

export default function RightsAssistantPage() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    demoConversation.map((msg) => ({ ...msg }))
  );
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const toggleSources = (messageId: string) => {
    setExpandedSources((prev) => ({
      ...prev,
      [messageId]: !prev[messageId],
    }));
  };

  const dispatchMessage = useCallback(
    (userTextEn: string, userTextBn?: string, categoryOverride?: string) => {
      const trimmed = userTextEn.trim();
      if (!trimmed || isTyping) return;

      msgCounterRef.current += 1;
      const userMsg: ChatMessage = {
        id: `user-${msgCounterRef.current}`,
        sender: 'user',
        text: trimmed,
        textBn: userTextBn,
        timestamp: new Date().toISOString(),
      };

      const resolvedCategory = categoryOverride ?? matchCategory(trimmed);
      const responseEntry =
        demoResponses[resolvedCategory] ?? demoResponses.default;

      setMessages((prev) => [...prev, userMsg]);
      setInputValue('');
      setIsTyping(true);

      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }

      replyTimerRef.current = setTimeout(() => {
        msgCounterRef.current += 1;
        const assistantMsg: ChatMessage = {
          id: `assistant-${msgCounterRef.current}`,
          sender: 'assistant',
          text: responseEntry.en,
          textBn: responseEntry.bn,
          timestamp: new Date().toISOString(),
          sources: [
            'Verified legal references will be integrated in the Build Phase',
          ],
        };

        setMessages((prev) => [...prev, assistantMsg]);
        setIsTyping(false);
      }, 1000);
    },
    [isTyping]
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatchMessage(inputValue);
  };

  const handleSuggestedClick = (q: SuggestedQuestion) => {
    dispatchMessage(q.text, q.textBn, q.category);
  };

  return (
    <div className="min-h-screen bg-neutral-bg px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-[calc(100vh-5.5rem)] min-h-[580px] max-w-5xl flex-col gap-4">
        {/* Header */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-deep-navy sm:text-2xl">
                  {isBn
                    ? 'AI কর্মক্ষেত্র অধিকার সহায়ক'
                    : 'AI Workplace Rights Assistant'}
                </h1>
                <p className="text-xs text-secondary-text sm:text-sm">
                  {isBn
                    ? 'আপনার শ্রম অধিকার, মজুরি ও কর্মক্ষেত্রের নিয়ম সম্পর্কে জানুন'
                    : 'Ask questions about your workplace rights, wages, and labour protections'}
                </p>
              </div>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full bg-soft-mint px-3 py-1 text-xs font-medium text-primary-teal sm:inline-flex">
              <MessageCircle className="h-3.5 w-3.5" />
              {isBn ? 'প্রোটোটাইপ চ্যাট' : 'Prototype Chat'}
            </span>
          </div>

          <PrototypeBanner
            message="Prototype Preview — Live AI and Verified Legal Knowledge Integration Coming in the Build Phase"
            messageBn="প্রোটোটাইপ প্রিভিউ — বিল্ড ফেজে লাইভ AI এবং যাচাইকৃত আইনি জ্ঞান সংযুক্ত করা হবে"
          />
        </div>

        {/* Full-Height Chat Container */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border-light bg-white shadow-xs">
          {/* Messages List */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              const displayText =
                isBn && msg.textBn ? msg.textBn : msg.text;
              const isSourcesOpen = Boolean(expandedSources[msg.id]);

              return (
                <div
                  key={msg.id}
                  className={cn(
                    'flex items-start gap-3',
                    isUser ? 'justify-end' : 'justify-start'
                  )}
                >
                  {!isUser && (
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-mint text-primary-teal"
                      aria-hidden="true"
                    >
                      <Bot className="h-5 w-5" />
                    </div>
                  )}

                  <div
                    className={cn(
                      'flex max-w-[85%] flex-col sm:max-w-[75%]',
                      isUser ? 'items-end' : 'items-start'
                    )}
                  >
                    <div
                      className={cn(
                        'rounded-2xl px-4 py-3 shadow-2xs',
                        isUser
                          ? 'rounded-tr-xs bg-primary-teal text-white'
                          : 'rounded-tl-xs border border-border-light bg-neutral-bg text-primary-text'
                      )}
                    >
                      {isUser ? (
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {displayText}
                        </p>
                      ) : (
                        <FormattedMessageContent content={displayText} />
                      )}

                      {/* Collapsible Sources & References for Assistant Messages */}
                      {!isUser && (
                        <div className="mt-3 border-t border-border-light pt-2.5">
                          <button
                            type="button"
                            onClick={() => toggleSources(msg.id)}
                            aria-expanded={isSourcesOpen}
                            className="flex w-full items-center justify-between gap-2 text-left text-xs font-medium text-secondary-text transition hover:text-primary-teal cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <BookOpen className="h-3.5 w-3.5 text-primary-teal" />
                              {isBn
                                ? 'সূত্র ও রেফারেন্স'
                                : 'Sources & References'}
                            </span>
                            <ChevronDown
                              className={cn(
                                'h-4 w-4 transition-transform duration-200',
                                isSourcesOpen && 'rotate-180'
                              )}
                            />
                          </button>

                          {isSourcesOpen && (
                            <div className="mt-2 rounded-lg bg-white p-2.5 text-xs text-secondary-text border border-border-light">
                              {isBn
                                ? 'যাচাইকৃত আইনি রেফারেন্স বিল্ড ফেজে সংযুক্ত করা হবে'
                                : 'Verified legal references will be integrated in the Build Phase'}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <span className="mt-1 px-1 text-[11px] text-secondary-text">
                      {mounted ? formatMessageTime(msg.timestamp, language) : ''}
                    </span>
                  </div>

                  {isUser && (
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep-navy text-white"
                      aria-hidden="true"
                    >
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Loading Dots Indicator */}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-mint text-primary-teal">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="rounded-2xl rounded-tl-xs border border-border-light bg-neutral-bg px-4 py-3">
                  <div
                    className="flex items-center gap-1.5 py-1"
                    aria-label={isBn ? 'উত্তর তৈরি হচ্ছে...' : 'Typing response...'}
                  >
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary-teal [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary-teal [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary-teal" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions Chips */}
          <div className="border-t border-border-light bg-neutral-bg/70 px-4 py-3 sm:px-6">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-secondary-text">
              <Sparkles className="h-3.5 w-3.5 text-primary-teal" />
              <span>
                {isBn ? 'প্রস্তাবিত প্রশ্নসমূহ' : 'Suggested Questions'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {demoSuggestedQuestions.map((question) => (
                <button
                  key={question.category}
                  type="button"
                  disabled={isTyping}
                  onClick={() => handleSuggestedClick(question)}
                  className={cn(
                    'rounded-full border border-border-light bg-white px-3 py-1.5 text-left text-xs font-medium text-deep-navy transition',
                    isTyping
                      ? 'cursor-not-allowed opacity-60'
                      : 'hover:border-primary-teal hover:bg-soft-mint cursor-pointer'
                  )}
                >
                  {isBn ? question.textBn : question.text}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2.5 border-t border-border-light bg-white p-3 sm:p-4"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping}
              placeholder={
                isBn
                  ? 'আপনার কর্মক্ষেত্রের অধিকার সম্পর্কে প্রশ্ন লিখুন...'
                  : 'Ask a question about your workplace rights...'
              }
              aria-label={
                isBn ? 'বার্তা লিখুন' : 'Type your workplace rights question'
              }
              className="flex-1 rounded-xl border border-border-light bg-neutral-bg px-4 py-2.5 text-sm text-primary-text placeholder:text-secondary-text focus:border-primary-teal focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              aria-label={isBn ? 'পাঠান' : 'Send message'}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white transition',
                inputValue.trim() && !isTyping
                  ? 'bg-primary-teal hover:bg-deep-navy cursor-pointer'
                  : 'cursor-not-allowed bg-slate-300'
              )}
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">
                {isBn ? 'পাঠান' : 'Send'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
