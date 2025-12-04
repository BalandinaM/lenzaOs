import Icon from '../../ui/icon/Icon';
import { IconsGroup } from '../../ui/iconsGroup/IconsGroup';
import styles from './headerViewChat.module.css';

export const HeaderViewChat = () => {
	return (
		<header className={styles.header}>
			<h2>
				{/* приходит из состояния и иконка и тайтл */}
				<Icon name='hashTag' width={20} height={20}/>
				музыка
			</h2>
			{/* Должено быть описание констант с опциями, которое потом мепится и сосздается и рендерится список этот список стандартный */}
			{/* Аналогично список опций в инпуте  */}
			{/* То есть эти два списка рендерятся одинаково, должен быть универсальный компонент для рендера этого списка */}
			{/* Марина молодец! */}
			<IconsGroup />
		</header>
	);
}
