import { CSSProperties, useState } from 'react';
import clsx from 'clsx';
import { Article } from 'components/article';
import { ArticleParamsForm } from 'components/article-params-form';
import { defaultArticleState } from './constants/articleProps';
import styles from './styles/index.module.scss';

export const App = () => {
	const [currentArticleState, setCurrentArticleState] = useState(defaultArticleState);

	const handleArticleSettingsApply = (newSettings: typeof defaultArticleState) => {
		setCurrentArticleState(newSettings);
	};

	const handleArticleSettingsReset = () => {
		setCurrentArticleState(defaultArticleState);
	};

	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': currentArticleState.fontFamilyOption.value,
					'--font-size': currentArticleState.fontSizeOption.value,
					'--font-color': currentArticleState.fontColor.value,
					'--container-width': currentArticleState.contentWidth.value,
					'--bg-color': currentArticleState.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				currentArticleState={currentArticleState}
				onSettingsApply={handleArticleSettingsApply}
				onSettingsReset={handleArticleSettingsReset}
			/>
			<Article />
		</main>
	);
};
