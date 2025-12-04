import { Button } from "../../ui/button/Button";
import Icon from "../../ui/icon/Icon";
import { IconsGroup } from "../../ui/iconsGroup/IconsGroup";
import { Input } from "../../ui/input/Input";
import styles from "./inputViewChat.module.css"

export const InputViewChat = () => {
	return (
		<div className={styles.wrap}>
			<Button>
				<Icon name="chat" />
			</Button>
			<Input />
			<IconsGroup />
		</div>
	);
};
