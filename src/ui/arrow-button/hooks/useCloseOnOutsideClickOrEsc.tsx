import { useEffect } from 'react';

type UseCloseOnOutsideClickOrEsc = {
	isOpenElement: boolean; // Флаг, открыт ли элемент (например, модальное окно или форма)
	onClose?: () => void;   // Колбэк, вызываемый при закрытии
	elementRef: React.RefObject<HTMLElement>; // Ссылка на DOM-элемент, вне которого отслеживаем клик
	excludeRef?: React.RefObject<HTMLElement>; // Опциональная ссылка на элемент, клики по которому следует игнорировать
};

export const useCloseOnOutsideClickOrEsc = ({
	isOpenElement,
	elementRef,
	onClose,
	excludeRef,
}: UseCloseOnOutsideClickOrEsc) => {
	useEffect(() => {
		if (!isOpenElement) {
			// Если элемент закрыт, обработчики не нужны
			return;
		}

		const handleClick = (event: MouseEvent) => {
			const { target } = event;

			// Игнорируем клики по исключаемым элементам
			if (excludeRef?.current && target instanceof Node && excludeRef.current.contains(target)) {
				return;
			}

			// Если клик был вне элемента — вызываем onClose
			if (
				target instanceof Node &&
				!elementRef.current?.contains(target)
			) {
				onClose?.();
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			// Закрытие по нажатию Escape
			if (event.key === 'Escape') {
				onClose?.();
			}
		};

		// Добавляем обработчики
		window.addEventListener('mousedown', handleClick);
		window.addEventListener('keydown', handleKeyDown);

		// Убираем обработчики при размонтировании или изменении зависимостей
		return () => {
			window.removeEventListener('mousedown', handleClick);
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [isOpenElement, elementRef, excludeRef, onClose]);
};