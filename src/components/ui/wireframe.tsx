import type { SVGProps } from "react";

type WireframeProps = SVGProps<SVGSVGElement>;

export function SketchFrame({ className = "", ...props }: WireframeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 640 420"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    >
      <path
        d="M10 18c91-8 178-10 261-8 116 2 232 0 355 12 7 68 4 137 3 204-1 63 6 122-9 180-94 3-185 8-278 5-106-4-216 1-329-10-9-68 1-135-2-202C8 131 4 73 10 18Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 12c125 3 251-7 378-1 75 3 150 6 229 17 3 88-4 171 0 252 2 41 3 81-8 124-95 8-188 4-283 3-104-1-211 3-316-11-4-95-8-190-2-287 3-35-2-63 2-97Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SketchDivider({ className = "", ...props }: WireframeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 1200 64"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    >
      <path
        d="M7 33c126-8 243 9 363 3 111-6 218-20 332-10 154 14 299-4 491 8"
        stroke="currentColor"
        strokeLinecap="round"
      />
      <path
        d="M19 43c92 4 183-9 278-6 117 4 229 18 348 10 128-9 250-23 371-12 63 6 112 11 169 5"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WireLines({ className = "", ...props }: WireframeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 260 96"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    >
      <path d="M7 12c54-3 111 0 170-4 25-1 49 1 76 4" stroke="currentColor" />
      <path d="M5 34c75 5 151-5 247 1" stroke="currentColor" />
      <path d="M8 57c45-6 91-1 137-2 36-1 70-7 106-2" stroke="currentColor" />
      <path d="M6 79c70 2 139-6 205-3" stroke="currentColor" />
    </svg>
  );
}

export function WireImageCross({ className = "", ...props }: WireframeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 420 280"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    >
      <path
        d="M12 16c67-7 135-8 204-6 63 1 127 3 192 11 2 45-3 90 1 136 2 39 5 75-4 110-63 2-126 4-190 3-68-2-134 0-199-7-8-44-3-87-4-130-1-38-5-76 0-117Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M23 25c57 39 108 76 169 116 69 45 135 83 205 124" stroke="currentColor" />
      <path
        d="M397 21c-71 46-135 89-200 134-58 41-115 79-174 109"
        stroke="currentColor"
      />
    </svg>
  );
}

export function WireBrowserBar({ className = "", ...props }: WireframeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 420 48"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    >
      <path d="M8 10c62-5 130-2 190-3 70-1 139-4 214 5" stroke="currentColor" />
      <path d="M12 38c78 2 157-4 237-2 48 1 96 4 158-1" stroke="currentColor" />
      <path d="M32 20c8-3 16 1 24-1" stroke="currentColor" strokeLinecap="round" />
      <path d="M78 20c36-3 74-1 113-2" stroke="currentColor" strokeLinecap="round" />
      <path d="M327 19c15-3 29 1 45-1" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}

export function WireArrow({ className = "", ...props }: WireframeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 150 62"
      fill="none"
      {...props}
    >
      <path
        d="M6 32c29-8 61-9 93-4 16 3 30 7 44 8"
        stroke="currentColor"
        strokeLinecap="round"
      />
      <path
        d="M118 18c7 7 16 12 24 18-11 5-20 10-31 17"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M33 43c22-6 55-4 82 0" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}

export function WireSquiggle({ className = "", ...props }: WireframeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 220 50"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    >
      <path
        d="M5 30c16-18 30 17 47-1 15-15 29 12 44 0 15-13 27-15 43 1 18 18 36-19 54-2 8 8 15 9 22 3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
