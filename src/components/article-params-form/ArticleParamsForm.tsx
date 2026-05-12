import { useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import {
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	type ArticleStateType,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	currentSettings?: ArticleStateType;
	onApply: (settings: ArticleStateType) => void;
	onReset?: () => void;
};

export const ArticleParamsForm = ({
	currentSettings = defaultArticleState,
	onApply,
	onReset,
}: ArticleParamsFormProps) => {
	// Состояние открытия боковой панели
	const [isOpen, setIsOpen] = useState(false);

	//Состояние формы
	const [formState, setFormState] = useState<ArticleStateType>(currentSettings);

	const toggleSidebar = () => {
		setIsOpen((prev) => !prev);
	};

	// Обработчики изменений полей формы
	const handleFontFamilyChange = (option: (typeof fontFamilyOptions)[0]) => {
		setFormState((prev) => ({ ...prev, fontFamilyOption: option }));
	};

	const handleFontSizeChange = (option: (typeof fontSizeOptions)[0]) => {
		setFormState((prev) => ({ ...prev, fontSizeOption: option }));
	};

	const handleFontColorChange = (option: (typeof fontColors)[0]) => {
		setFormState((prev) => ({ ...prev, fontColor: option }));
	};

	const handleBackgroundColorChange = (
		option: (typeof backgroundColors)[0]
	) => {
		setFormState((prev) => ({ ...prev, backgroundColor: option }));
	};

	const handleContentWidthChange = (option: (typeof contentWidthArr)[0]) => {
		setFormState((prev) => ({ ...prev, contentWidth: option }));
	};

	// Обработка события отправки формы
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onApply(formState);
	};

	// Обработка события закрытия формы
	const handleReset = () => {
		setFormState(defaultArticleState);
		onReset?.();
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={toggleSidebar} />
			<aside
				className={`${styles.container} ${
					isOpen ? styles.container_open : ''
				}`}>
				<form className={styles.form} onSubmit={handleSubmit}>
					<div style={{ marginBottom: '50px' }}>
						<Select
							title='шрифт'
							options={fontFamilyOptions}
							selected={formState.fontFamilyOption}
							onChange={handleFontFamilyChange}
						/>
					</div>

					<div style={{ marginBottom: '50px' }}>
						<RadioGroup
							name='fontSize'
							title='размер шрифта'
							options={fontSizeOptions}
							selected={formState.fontSizeOption}
							onChange={handleFontSizeChange}
						/>
					</div>

					<div style={{ marginBottom: '50px' }}>
						<Select
							title='цвет шрифта'
							options={fontColors}
							selected={formState.fontColor}
							onChange={handleFontColorChange}
						/>
					</div>

					<div style={{ marginBottom: '50px' }}>
						<Separator />
					</div>

					<div style={{ marginBottom: '50px' }}>
						<Select
							title='цвет фона'
							options={backgroundColors}
							selected={formState.backgroundColor}
							onChange={handleBackgroundColorChange}
						/>
					</div>

					<div style={{ marginBottom: '207px' }}>
						<Select
							title='ширина контента'
							options={contentWidthArr}
							selected={formState.contentWidth}
							onChange={handleContentWidthChange}
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='button'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
