import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Separator } from 'src/ui/separator';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';

import {
	defaultArticleState,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	isOpen: boolean;
	settings: typeof defaultArticleState;
	onApply: (newSettings: typeof defaultArticleState) => void;
	onReset: () => void;
	onToggle: () => void;
};

export const ArticleParamsForm: React.FC<ArticleParamsFormProps> = ({
	isOpen,
	settings,
	onApply,
	onReset,
	onToggle,
}) => {
	const [formState, setFormState] = useState(settings);
	const asideRef = useRef<HTMLDivElement | null>(null);
	const buttonRef = useRef<HTMLDivElement | null>(null); // <-- добавили реф для кнопки

	// Подставляем актуальные settings в локальный state формы при открытии сайдбара
	useEffect(() => {
		if (isOpen) {
			setFormState(settings);
		}
	}, [isOpen, settings]);

	// Закрытие по клику вне aside
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			const target = e.target as HTMLElement | null;
			if (!target) return;

			// Игнорируем клик по кнопке
			if (buttonRef.current && buttonRef.current.contains(target)) {
				return;
			}

			if (asideRef.current && !asideRef.current.contains(target)) {
				onToggle();
			}
		};

		if (isOpen) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [isOpen, onToggle]);

	const handleChange = <K extends keyof typeof formState>(
		key: K,
		value: (typeof formState)[K]
	) => {
		setFormState((prev) => ({ ...prev, [key]: value }));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onApply(formState);
	};

	const handleReset = (e: React.FormEvent) => {
		e.preventDefault();
		setFormState(defaultArticleState);
		onReset();
	};

	return (
		<>
			<div ref={buttonRef}>
				{' '}
				<ArrowButton isOpen={isOpen} onClick={onToggle} />
			</div>

			<aside
				ref={asideRef}
				className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					{/* Шрифт */}
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={formState.fontFamilyOption}
						onChange={(opt) => handleChange('fontFamilyOption', opt)}
					/>

					{/* Размер шрифта */}
					<RadioGroup
						title='Размер шрифта'
						name='font-size'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						onChange={(opt) => handleChange('fontSizeOption', opt)}
					/>

					{/* Цвет шрифта */}
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={formState.fontColor}
						onChange={(opt) => handleChange('fontColor', opt)}
					/>

					<Separator />

					{/* Цвет фона */}
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={formState.backgroundColor}
						onChange={(opt) => handleChange('backgroundColor', opt)}
					/>

					{/* Ширина контента */}
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={formState.contentWidth}
						onChange={(opt) => handleChange('contentWidth', opt)}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};

export default ArticleParamsForm;
