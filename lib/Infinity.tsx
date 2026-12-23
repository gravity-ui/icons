import * as React from 'react';
import type {SVGProps} from 'react';
const InfinityIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={16}
        viewBox="0 0 16 16"
        fill="none"
        {...props}
    >
        <path
            stroke="currentColor"
            strokeWidth={1.5}
            d="M4 4.75C2.35 4.75 1.25 6.2 1.25 8S2.35 11.25 4 11.25C5.6 11.25 6.65 9.75 8 8S10.4 4.75 12 4.75C13.65 4.75 14.75 6.2 14.75 8S13.65 11.25 12 11.25C10.4 11.25 9.35 9.75 8 8S5.6 4.75 4 4.75Z"
        />
    </svg>
);
export default InfinityIcon;
