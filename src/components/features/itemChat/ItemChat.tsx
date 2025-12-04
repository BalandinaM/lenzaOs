import { Badge } from "../../ui/badge/Badge";
import  Icon  from "../../ui/icon/Icon";
import { Title } from "../../ui/title/Title";
import styles from './itemChat.module.css';

export const ItemChat = () => {
	return (
		<li className={styles.wrap}>
			<span className={styles.span}><Icon name='hashTag' width={20} height={20}/></span>
			<Title />
			<Badge />
		</li>
	);
}
