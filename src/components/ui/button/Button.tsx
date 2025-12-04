import type { ButtonHTMLAttributes } from 'react';
import styles from './button.module.css';

//два состояния: генерация и остановка генерации

export const Button = ({
	children,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => {
	return (
		<button
			className={styles.button}
			{...props}
		>
			{children}
		</button>
	);
};
