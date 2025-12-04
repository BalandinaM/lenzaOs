import { Button } from "../../ui/button/Button";
import { ChatList } from "../listChats/listChats";
import { OptionsPanel } from "../optionsPanel/OptionsPanel";
import styles from './sideBar.module.css'

export const SideBar = () => {
	return (
		<div className={styles.wrap}>
			<h2>Сервер TEST</h2>
			<OptionsPanel />
			<ChatList />
			<Button>start</Button>
		</div>
	);
};
