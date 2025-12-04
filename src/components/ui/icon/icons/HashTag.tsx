import { type SVGProps } from "react"

const HashTag = (props: SVGProps<SVGSVGElement>) => {
	return (
		<svg
			viewBox="0 0 20 20"
			fill="currentColor"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<path d="M10.5 3L9.5 8.5H4L3 10H8.5L7.5 15.5H3L2 17H7.5L6.5 22.5H8L9 17H14.5L13.5 22.5H15L16 17H21L22 15.5H16.5L17.5 10H22L23 8.5H17.5L18.5 3H17L16 8.5H10.5L11.5 3H10.5ZM10 10H15.5L14.5 15.5H9L10 10Z"/>
		</svg>
	);
};

export default HashTag;
