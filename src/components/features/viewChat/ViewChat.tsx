import { HeaderViewChat } from "../headerViewChat/HeaderViewChat";
import { InputViewChat } from "../inputViewChat/InputViewChat";
import { MainViewChat } from "../mainViewChat/MainViewChat";
import styles from "./viewChat.module.css";

export const ViewChat = () => {
	return (
		<div className={styles.wrap}>
			<HeaderViewChat />
			<MainViewChat />
			<InputViewChat />
		</div>
	);
};
