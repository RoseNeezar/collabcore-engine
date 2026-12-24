import type { SVGProps } from "react";

export function CollabCoreMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="300 300 424 424"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <rect x="442" y="312" width="140" height="100" rx="28" />
      <rect x="300" y="612" width="140" height="100" rx="28" />
      <rect x="584" y="612" width="140" height="100" rx="28" />
      <path
        d="M512 400C512 505 370 495 370 625M512 400C512 505 654 495 654 625"
        fill="none"
        stroke="currentColor"
        strokeWidth="34"
      />
    </svg>
  );
}
