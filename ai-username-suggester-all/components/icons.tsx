
import React from 'react';

export const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M4 17v4M2 19h4M10 3l.5 2M13.5 3l-.5 2M10 19l.5-2M13.5 19l-.5-2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const ClipboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

export const CheckIcon = ({ className = "h-5 w-5 text-brand-primary" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

export const XCircleIcon = ({ className = "h-5 w-5 text-red-400" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const SearchIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export const MinecraftIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4h16v16H4V4zm2 2v2h12V6H6zm0 4v2h12v-2H6zm0 4v2h12v-2H6z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
);

export const YouTubeIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.582,6.186c-0.23-0.854-0.906-1.531-1.76-1.76C18.253,4,12,4,12,4S5.747,4,4.178,4.426 c-0.854,0.229-1.531,0.906-1.76,1.76C2,7.755,2,12,2,12s0,4.245,0.418,5.814c0.23,0.854,0.906,1.531,1.76,1.76 C5.747,20,12,20,12,20s6.253,0,7.822-0.426c0.854-0.229,1.531-0.906,1.76-1.76C22,16.245,22,12,22,12S22,7.755,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z" />
    </svg>
);

export const InstagramIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12,2.163c3.204,0,3.584,0.012,4.85,0.07,3.252,0.148,4.771,1.691,4.919,4.919,0.058,1.265,0.069,1.645,0.069,4.85s-0.012,3.584-0.07,4.85c-0.148,3.227-1.669,4.771-4.919,4.919-1.266,0.058-1.644,0.07-4.85,0.07s-3.584-0.012-4.85-0.07c-3.252-0.148-4.771-1.691-4.919-4.919-0.058-1.265-0.069-1.645-0.069-4.85s0.012-3.584,0.07-4.85c0.148-3.227,1.669-4.771,4.919-4.919C8.416,2.175,8.796,2.163,12,2.163 M12,0C8.741,0,8.333,0.014,7.053,0.072c-3.552,0.162-6.29,2.904-6.452,6.452C0.014,8.333,0,8.741,0,12s0.014,3.667,0.072,4.947c0.162,3.548,2.904,6.29,6.452,6.452C8.333,23.986,8.741,24,12,24s3.667-0.014,4.947-0.072c3.548-0.162,6.29-2.904,6.452-6.452C23.986,15.667,24,15.259,24,12s-0.014-3.667-0.072-4.947c-0.162-3.548-2.904-6.29-6.452-6.452C15.667,0.014,15.259,0,12,0L12,0z" />
        <path d="M12,5.838c-3.403,0-6.162,2.759-6.162,6.162s2.759,6.162,6.162,6.162,6.162-2.759,6.162-6.162S15.403,5.838,12,5.838z M12,16.162c-2.209,0-4-1.79-4-4s1.791-4,4-4,4,1.79,4,4S14.209,16.162,12,16.162z" />
        <circle cx="18.406" cy="5.594" r="1.438" />
    </svg>
);

export const TikTokIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.525,2.02c-1.845,0.003-3.623,0.536-5.128,1.545c-0.222,0.146-0.51,0.211-0.783,0.186c-1.031-0.091-2.079-0.094-3.116,0.01 c-0.221,0.022-0.435,0.11-0.6,0.264C1.94,4.819,1.077,6.43,1.018,8.192c-0.018,0.528-0.297,0.985-0.738,1.25 C0.057,9.58,0,9.65,0,9.734v3.479c0,0.093,0.066,0.166,0.159,0.181c1.33,0.212,2.146,1.243,2.37,2.592 c0.043,0.254,0.158,0.489,0.329,0.681c0.825,0.92,1.83,1.674,2.943,2.217c0.233,0.114,0.504,0.152,0.768,0.106 c1.109-0.192,2.223-0.298,3.34-0.315c0.207-0.003,0.41-0.057,0.59-0.158c1.331-0.738,2.387-1.82,3.093-3.111 c0.02-0.036,0.038-0.073,0.058-0.109c0.75-1.353,1.11-2.88,1.062-4.438V9.734c0-4.412-3.588-8-8-8C12.71,1.72,12.618,1.8,12.525,2.02z M15.72,9.399c-0.428,0.02-0.849-0.16-1.15-0.493c-0.443-0.488-0.638-1.125-0.551-1.777c0.125-0.938,0.856-1.7,1.794-1.839 c0.95-0.141,1.854,0.441,2.15,1.33c0.015,0.045,0.029,0.09,0.043,0.135c0.233,0.748-0.07,1.559-0.697,2.083 C16.883,9.22,16.311,9.418,15.72,9.399z" />
    </svg>
);

export const XboxIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm5.22 14.733L12.733 12l4.488-4.733-1.466-1.466L11.267 10.534l-4.733-4.755-1.466 1.466L9.8 12l-4.733 4.755 1.466 1.466L11.267 13.466l4.487 4.733 1.466-1.466z" />
    </svg>
);

export const TwitterIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

export const RedditIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.486 2 2 6.486 2 12c0 4.293 2.672 7.933 6.313 9.387.228.043.49-0.093.533-.322l.333-1.845c.045-.229-.093-.464-.322-.533-1.258-.333-2.133-1.579-2.133-2.955 0-1.764 1.436-3.2 3.2-3.2s3.2 1.436 3.2 3.2c0 1.376-.875 2.622-2.133 2.955-.229.069-.367.304-.322.533l.333 1.845c.043.229.305.365.533.322C19.328 19.933 22 16.293 22 12c0-5.514-4.486-10-10-10zm2.25 10.5c-.966 0-1.75.784-1.75 1.75s.784 1.75 1.75 1.75 1.75-.784 1.75-1.75-.784-1.75-1.75-1.75zm-6.5 0c-.966 0-1.75.784-1.75 1.75s.784 1.75 1.75 1.75 1.75-.784 1.75-1.75-.784-1.75-1.75-1.75zM12 6c-1.381 0-2.5 1.119-2.5 2.5S10.619 11 12 11s2.5-1.119 2.5-2.5S13.381 6 12 6z" />
    </svg>
);

export const SnapchatIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.235 15.36c-1.21.32-3.88.22-3.88.22s-.11-1.46-.11-2.11c0-1.29.35-3.11 3.89-3.11 3.53 0 3.88 3.11 3.88 3.11s-.11 3.65-3.78 3.89c-3.67.24-3.89-.22-3.89-.22s.22-1.47.11-1.78zM2.765 15.36c1.21.32 3.88.22 3.88.22s.11-1.46.11-2.11c0-1.29-.35-3.11-3.89-3.11C-2.77 10.35.115 13.46.115 13.46s.11 3.65 3.78 3.89c3.67.24 3.89-.22 3.89-.22s-.22-1.47-.11-1.78zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
    </svg>
);

export const TinderIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.33 2H10.67C5.88 2 2 5.88 2 10.67v2.66c0 4.79 3.88 8.67 8.67 8.67h2.66c4.79 0 8.67-3.88 8.67-8.67v-2.66C22 5.88 18.12 2 13.33 2zM12 18.5c-3.59 0-6.5-2.91-6.5-6.5s2.91-6.5 6.5-6.5 6.5 2.91 6.5 6.5-2.91 6.5-6.5 6.5z" />
    </svg>
);

export const TwitchIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.149 0L.521 4.119v16.223h5.217v3.658h3.659l3.658-3.658h4.696L23.476 13V0H2.149zm19.132 11.913l-3.13 3.131h-4.696l-3.658 3.658v-3.658H4.76V1.565h16.52v10.348z" />
        <path d="M16.826 5.196H15.26v6.261h1.566V5.196zM11.565 5.196H10v6.261h1.565V5.196z" />
    </svg>
);

export const RobloxIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 5.5V18.5L12 22L22 18.5V5.5L12 2ZM11.17 16.5L6.5 14.25V9.75L11.17 12V16.5ZM12.83 16.5V12L17.5 9.75V14.25L12.83 16.5ZM17.5 7.75L12 5.5L6.5 7.75L12 10L17.5 7.75Z" />
    </svg>
);

export const ChessIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-12h2v4h-2v-4zm-2 6h6v2H9v-2z" />
    </svg>
);

export const PinterestIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.663 7.825 6.353 9.288-.087-.36-.037-.782.107-1.155.16-.42.97-4.1.97-4.1s-.25-.5-.25-1.227c0-1.148.667-2.002 1.5-2.002.707 0 1.047.53 1.047 1.175 0 .717-.457 1.787-.693 2.775-.197.834.42 1.517 1.25 1.517 1.493 0 2.637-1.573 2.637-3.85 0-2.03-1.427-3.44-3.557-3.44-2.4 0-3.787 1.777-3.787 3.58 0 .66.257 1.37.587 1.777.067.08.077.146.057.23-.05.21-.17 1.25-.17 1.25s-.07.28-.29.28c-.89 0-1.427-1.46-1.427-2.48 0-1.92.91-4.04 4.187-4.04 2.2 0 4.027 1.5 4.027 3.6 0 2.147-1.027 4.14-2.827 4.14-.973 0-1.6-.82-1.393-1.8z" />
    </svg>
);

export const SpotifyIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm4.195 14.41c-.22.358-.695.46-1.045.24-2.91-1.748-6.555-2.14-10.95-.98-.42.09-.835-.14-.925-.56s.14-.835.56-.925c4.78-1.25 8.79-0.81 11.95.98.34.22.46.69.24 1.045zm.79-2.73c-.27.44-.86.58-1.3.31-3.23-1.98-8.13-2.58-11.88-1.41-.51.15-.99-.14-1.14-.65s.14-1 .65-1.14c4.25-1.29 9.6-0.61 13.25 1.63.44.27.58.86.31 1.3zm.08-2.99C9.505 8.995 5.56 8.765 3.32 9.475c-.58.18-1.17-.18-1.34-.76s.18-1.17.76-1.34c2.6-0.82 7.02-1.09 10.25.79.52.3.71.95.41 1.47s-.95.71-1.47.41z" />
    </svg>
);

export const GitHubIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.475 2 2 6.475 2 12a10.001 10.001 0 007.213 9.619c.531.094.725-.231.725-.512 0-.25-.009-.913-.016-1.791-3.5.75-4.244-1.688-4.244-1.688-.481-1.225-1.175-1.55-1.175-1.55-.963-.656.075-.644.075-.644 1.063.075 1.625 1.094 1.625 1.094.944 1.619 2.475 1.15 3.075.881.094-.688.369-1.15.675-1.413-2.35-.262-4.819-1.175-4.819-5.225 0-1.15.413-2.094 1.094-2.831-.1-.263-.475-1.338.1-2.794 0 0 .888-.281 2.913 1.094a10.117 10.117 0 012.65-.356c.9 0 1.813.119 2.65.356 2.025-1.375 2.913-1.094 2.913-1.094.575 1.456.2 2.531.1 2.794.681.738 1.094 1.681 1.094 2.831 0 4.063-2.469 4.963-4.825 5.225.381.325.719.975.719 1.963 0 1.412-.013 2.55-.013 2.894 0 .281.194.613.731.513A10.001 10.001 0 0022 12c0-5.525-4.475-10-10-10z" />
    </svg>
);

export const LightbulbIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);
