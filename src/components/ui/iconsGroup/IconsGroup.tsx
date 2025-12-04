import Icon from '../icon/Icon';
import styles from './iconsGroup.module.css';


export const IconsGroup = () => {
	return (
			<nav>
				<ul className={styles.list}>
					<li>
						<Icon name="chat" width={20} height={20}></Icon>
					</li>
					<li>
						<Icon name="hashTag" width={20} height={20}></Icon>
					</li>
					<li>
						<Icon name="mailUnread" width={20} height={20}></Icon>
					</li>
				</ul>
			</nav>
	);
}
