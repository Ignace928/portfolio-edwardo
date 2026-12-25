import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
import React from 'react';

afterEach(() => {
  cleanup();
});

// Mock next/font/local
vi.mock('next/font/local', () => ({
  __esModule: true,
  default: vi.fn(() => ({
    variable: '--font-mock',
    className: 'font-mock',
    style: { fontFamily: 'mock' },
  })),
}));

// Mock framer-motion to avoid "Container ref is defined but not hydrated" errors
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span {...props}>{children}</span>,
    button: ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button {...props}>{children}</button>,
    section: ({ children, ...props }: React.HTMLAttributes<HTMLSectionElement>) => <section {...props}>{children}</section>,
    article: ({ children, ...props }: React.HTMLAttributes<HTMLArticleElement>) => <article {...props}>{children}</article>,
    nav: ({ children, ...props }: React.HTMLAttributes<HTMLNavElement>) => <nav {...props}>{children}</nav>,
    header: ({ children, ...props }: React.HTMLAttributes<HTMLHeaderElement>) => <header {...props}>{children}</header>,
    footer: ({ children, ...props }: React.HTMLAttributes<HTMLFooterElement>) => <footer {...props}>{children}</footer>,
    main: ({ children, ...props }: React.HTMLAttributes<HTMLMainElement>) => <main {...props}>{children}</main>,
    ul: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => <ul {...props}>{children}</ul>,
    li: ({ children, ...props }: React.HTMLAttributes<HTMLLIElement>) => <li {...props}>{children}</li>,
    a: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
    p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => <p {...props}>{children}</p>,
    h1: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h2 {...props}>{children}</h2>,
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h3 {...props}>{children}</h3>,
    h4: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h4 {...props}>{children}</h4>,
    h5: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h5 {...props}>{children}</h5>,
    h6: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h6 {...props}>{children}</h6>,
    img: ({ ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />,
    svg: ({ children, ...props }: React.SVGAttributes<SVGSVGElement>) => <svg {...props}>{children}</svg>,
    path: ({ ...props }: React.SVGAttributes<SVGPathElement>) => <path {...props} />,
    circle: ({ ...props }: React.SVGAttributes<SVGCircleElement>) => <circle {...props} />,
    rect: ({ ...props }: React.SVGAttributes<SVGRectElement>) => <rect {...props} />,
    g: ({ children, ...props }: React.SVGAttributes<SVGGElement>) => <g {...props}>{children}</g>,
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useScroll: () => ({
    scrollX: { current: 0 },
    scrollY: { current: 0 },
    scrollXProgress: { current: 0 },
    scrollYProgress: { current: 0 },
  }),
  useTransform: () => ({ current: 0 }),
  useMotionValue: () => ({ current: 0 }),
  useSpring: () => ({ current: 0 }),
  useAnimation: () => ({ start: vi.fn(), stop: vi.fn(), set: vi.fn() }),
  useInView: () => true,
  useReducedMotion: () => false,
  useWillChange: () => ({}),
}));

// Mock IntersectionObserver for useInView hook
class MockIntersectionObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

Object.defineProperty(global, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
});

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock scrollTo
Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: vi.fn(),
});