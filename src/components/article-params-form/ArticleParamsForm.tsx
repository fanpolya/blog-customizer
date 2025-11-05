import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { useCloseOnOutsideClickOrEsc } from 'src/ui/arrow-button/hooks/useCloseOnOutsideClickOrEsc';
import { Button } from 'src/ui/button';
import { Separator } from 'src/ui/separator';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { OptionType } from 'src/constants/articleProps';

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
	currentArticleState: typeof defaultArticleState;
	onSettingsApply: (newSettings: typeof defaultArticleState) => void;
	onSettingsReset: () => void;
};

export const ArticleParamsForm: React.FC<ArticleParamsFormProps> = ({
	currentArticleState,
	onSettingsApply,
	onSettingsReset,
}) => {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);
	const [articleFormSettings, setArticleFormSettings] = useState(currentArticleState);
	const sidebarRef = useRef<HTMLElement | null>(null);
	const toggleButtonRef = useRef<HTMLDivElement | null>(null);

	// Подставляем актуальные настройки статьи в локальный state формы при открытии сайдбара
	useEffect(() => {
		if (isSidebarOpen) {
			setArticleFormSettings(currentArticleState);
		}
	}, [isSidebarOpen, currentArticleState]);

	const handleSidebarClose = () => {
		setIsSidebarOpen(false);
	};

	// Закрытие по клику вне сайдбара или по нажатию Escape
	useCloseOnOutsideClickOrEsc({
		isOpenElement: isSidebarOpen,
		elementRef: sidebarRef,
		excludeRef: toggleButtonRef,
		onClose: handleSidebarClose,
	});

	const handleSidebarToggle = () => {
		setIsSidebarOpen((prev) => !prev);
	};

	// Обобщенная функция для обновления полей формы
	const updateFormField = (field: keyof typeof articleFormSettings) => {
		return (value: OptionType) => {
			setArticleFormSettings((prev) => ({ ...prev, [field]: value }));
		};
	};

	const handleFormSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSettingsApply(articleFormSettings);
		setIsSidebarOpen(false);
	};

	const handleFormReset = (e: React.FormEvent) => {
		e.preventDefault();
		setArticleFormSettings(defaultArticleState);
		onSettingsReset();
		setIsSidebarOpen(false);
	};

	return (
		<>
			<div ref={toggleButtonRef}>
				<ArrowButton isOpen={isSidebarOpen} onClick={handleSidebarToggle} />
			</div>

			<aside
				ref={sidebarRef}
				className={clsx(styles.container, {
					[styles.container_open]: isSidebarOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={handleFormSubmit}
					onReset={handleFormReset}>
					{/* Шрифт */}
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={articleFormSettings.fontFamilyOption}
						onChange={updateFormField('fontFamilyOption')}
					/>

					{/* Размер шрифта */}
					<RadioGroup
						title='Размер шрифта'
						name='font-size'
						options={fontSizeOptions}
						selected={articleFormSettings.fontSizeOption}
						onChange={updateFormField('fontSizeOption')}
					/>

					{/* Цвет шрифта */}
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={articleFormSettings.fontColor}
						onChange={updateFormField('fontColor')}
					/>

					<Separator />

					{/* Цвет фона */}
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={articleFormSettings.backgroundColor}
						onChange={updateFormField('backgroundColor')}
					/>

					{/* Ширина контента */}
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={articleFormSettings.contentWidth}
						onChange={updateFormField('contentWidth')}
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
