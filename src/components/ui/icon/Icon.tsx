import MailUnread from "./icons/MailUnread";
import HashTag from "./icons/HashTag";
import ArrowDown from "./icons/ArrowDown";
import ArrowRight from "./icons/ArrowRight";
import Chat from "./icons/Chat";
import { type SVGProps } from "react"

type IconName = "mailUnread" | "chat" | "arrowDown" | "arrowRight" | "hashTag";

interface IconProps extends SVGProps<SVGSVGElement> {
	name: IconName;
}

const icons = {
	mailUnread: MailUnread,
	hashTag: HashTag,
	arrowDown: ArrowDown,
	arrowRight: ArrowRight,
	chat: Chat,
};


const Icon = ({ name, ...props }: IconProps) => {
	const IconComponent = icons[name];

	if (!IconComponent) {
    console.warn(`Иконка "${name}" не найдена`);
    return null;
  }

	return <IconComponent {...props}/>;
};

export default Icon;
