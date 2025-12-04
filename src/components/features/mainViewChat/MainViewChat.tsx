import styles from "./mainViewChat.module.css";

export const MainViewChat = () => {
	return (
			<div className={styles.wrap}>
				{/* ДИнамическая отрисовка если есть сообщения в чате показываем сообщения, если сообщений нет, то текст ниже. Делать через логические операторы */}
				Добро пожаловать на сервер. Сервер TEST. Это начало истории этого сервера.
			</div>
	);
};
