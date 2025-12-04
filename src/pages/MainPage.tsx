import { ViewChat } from "../components/features/viewChat/ViewChat";
import { SideBar } from "../components/features/sideBar/SideBar";
import styles from "./mainPage.module.css";

export const MainPage = () => {
	return (
		<div className={styles.wrap}>
			<SideBar />
			<ViewChat />
		</div>
	);
};
