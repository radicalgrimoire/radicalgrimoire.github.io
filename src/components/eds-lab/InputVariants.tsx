import { useState } from 'react';
import { Checkbox } from '@epicgames/eds-react/Checkbox';
import { ActionIconButton } from '@epicgames/eds-react/ActionIconButton';
import { Chip } from '@epicgames/eds-react/Chip';
import { ComboBox } from '@epicgames/eds-react/ComboBox';
import { DateField } from '@epicgames/eds-react/DateField';
import { DateTimeField } from '@epicgames/eds-react/DateTimeField';
import { NumberStepper } from '@epicgames/eds-react/NumberStepper';
import { IconButton } from '@epicgames/eds-react/IconButton';
import { InlineSelect } from '@epicgames/eds-react/InlineSelect';
import { Radio } from '@epicgames/eds-react/Radio';
import { RadioGroup } from '@epicgames/eds-react/RadioGroup';
import { SearchInput } from '@epicgames/eds-react/SearchInput';
import { Select } from '@epicgames/eds-react/Select';
import { Slider } from '@epicgames/eds-react/Slider';
import { Switch } from '@epicgames/eds-react/Switch';
import { TextField } from '@epicgames/eds-react/TextField';
import { TimeField } from '@epicgames/eds-react/TimeField';
import { Toggle } from '@epicgames/eds-react/Toggle';
import { XButton } from '@epicgames/eds-react/XButton';
import MagnifierIcon from '@epicgames/eds-react/icons/MagnifierIcon';

const sizes = ['sm', 'md', 'lg'] as const;
const options = [{ label: 'サンプル', value: 'sample' }, { label: '別の選択肢', value: 'other' }];

function DateExample({ label, size, disabled, error }: { label: string; size?: typeof sizes[number]; disabled?: boolean; error?: string }) {
	const [value, setValue] = useState<string | null>(null);
	return <DateField label={label} size={size} value={value} onChange={setValue} disabled={disabled} error={error} timeZone="Asia/Tokyo" calendarButtonLabel="カレンダーを開く" previousMonthLabel="前月" nextMonthLabel="翌月" />;
}

export default function InputVariants() {
	return (
		<section id="eds-input-variants">
			<h2>種類と状態</h2>
			<div className="eds-lab-grid">
				<div className="eds-lab-sample">
					<h3>TextField：サイズ・状態</h3>
					<div className="eds-lab-column">
						{sizes.map((size) => <TextField key={size} size={size} label={size} placeholder="入力してください" />)}
						<TextField label="必須" required /><TextField label="エラー" error="入力を確認してください" />
						<TextField label="無効" defaultValue="disabled" disabled /><TextField label="読み取り専用" defaultValue="read only" readOnly />
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>SearchInput：種類・サイズ</h3>
					<div className="eds-lab-column">
						{(['highEmphasis', 'lowEmphasis'] as const).map((variant) => <SearchInput key={variant} label={variant} variant={variant} />)}
						{sizes.map((size) => <SearchInput key={size} label={size} size={size} />)}
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Checkbox / Switch / Radio：サイズ・状態</h3>
					<div className="eds-lab-column">
						{sizes.map((size) => <Checkbox key={size} label={`Checkbox ${size}`} size={size} defaultChecked />)}
						<Checkbox label="中間状態" checked="indeterminate" /><Checkbox label="無効" disabled />
						{sizes.map((size) => <Switch key={size} label={`Switch ${size}`} size={size} />)}
						<Switch label="無効" disabled />
						{sizes.map((size) => <RadioGroup key={size} label={`Radio ${size}`} size={size} defaultValue="one"><Radio label="選択" value="one" /><Radio label="未選択" value="two" /></RadioGroup>)}
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Select / ComboBox / InlineSelect：サイズ・状態</h3>
					<div className="eds-lab-column">
						{sizes.map((size) => <Select key={`select-${size}`} label={`Select ${size}`} size={size} options={options} menuProps={{ className: 'eds-lab-select-menu' }} />)}
						{sizes.map((size) => <ComboBox key={`combo-${size}`} label={`ComboBox ${size}`} size={size} options={options} menuProps={{ className: 'eds-lab-select-menu' }} />)}
						<Select label="必須" options={options} required menuProps={{ className: 'eds-lab-select-menu' }} />
						<Select label="エラー" options={options} error="選択してください" menuProps={{ className: 'eds-lab-select-menu' }} />
						<Select label="無効" options={options} disabled />
						<Select label="複数選択" options={options} multiple menuProps={{ className: 'eds-lab-select-menu' }} />
						<ComboBox label="複数選択・検索" options={options} multiple menuProps={{ className: 'eds-lab-select-menu' }} />
						<ComboBox label="読み取り専用" options={options} defaultValue={options[0]} readOnly />
						<InlineSelect label="複数選択" options={options} multiple menuProps={{ className: 'eds-lab-select-menu' }} />
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Slider：状態</h3>
					<div className="eds-lab-column"><Slider label="通常" defaultValue={50} /><Slider label="無効" defaultValue={50} disabled /></div>
				</div>
				<div className="eds-lab-sample">
					<h3>DateField / DateTimeField / TimeField：サイズ</h3>
					<div className="eds-lab-column">
						{sizes.map((size) => <DateExample key={`date-${size}`} label={`DateField ${size}`} size={size} />)}
						{sizes.map((size) => <DateTimeField key={`datetime-${size}`} label={`DateTimeField ${size}`} size={size} />)}
						{sizes.map((size) => <TimeField key={`time-${size}`} label={`TimeField ${size}`} size={size} />)}
						<DateExample label="無効" disabled /><DateExample label="エラー" error="日付を確認してください" />
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>NumberStepper / Toggle / Chip：サイズ・状態</h3>
					<div className="eds-lab-column">
						{sizes.map((size) => <NumberStepper key={size} aria-label={`数量 ${size}`} size={size} defaultValue={1} incrementLabel="増やす" decrementLabel="減らす" />)}
						<NumberStepper aria-label="数量 エラー" defaultValue={1} error incrementLabel="増やす" decrementLabel="減らす" />
						<div className="eds-lab-row">{sizes.map((size) => <Toggle key={size} label={size} size={size} />)}<Toggle label="rectangular" shape="rectangular" /><Toggle label="無効" disabled /></div>
						<div className="eds-lab-row">{sizes.map((size) => <Chip key={size} label={size} size={size} removeLabel={`${size} を削除`} />)}<Chip label="high" emphasis="high" removeLabel="high を削除" disabled /></div>
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>IconButton / ActionIconButton：種類・サイズ・状態</h3>
					{(['solid', 'ghost'] as const).map((variant) => <div className="eds-lab-row" key={variant}>{(['xl', 'lg', 'md', 'sm'] as const).map((size) => <div className="eds-lab-variant" key={size}><span>{variant} {size}</span><IconButton icon={<MagnifierIcon />} aria-label={`${variant} ${size}`} variant={variant} size={size} /></div>)}</div>)}
					<div className="eds-lab-row"><div className="eds-lab-variant"><span>round</span><IconButton icon={<MagnifierIcon />} aria-label="丸型" round /></div><div className="eds-lab-variant"><span>disabled</span><IconButton icon={<MagnifierIcon />} aria-label="無効" disabled /></div><div className="eds-lab-variant"><span>loading</span><IconButton icon={<MagnifierIcon />} aria-label="読み込み" loading loadingLabel="読み込み中" /></div>{(['xl', 'lg', 'md', 'sm'] as const).map((size) => <div className="eds-lab-variant" key={size}><span>Action {size}</span><ActionIconButton icon={<MagnifierIcon />} aria-label={`Action ${size}`} size={size} /></div>)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>XButton：種類・サイズ</h3>
					{(['ghost', 'solid'] as const).map((variant) => <div className="eds-lab-row" key={variant}>{(['xl', 'lg', 'md', 'sm', 'xs', 'xxs'] as const).map((size) => <div className="eds-lab-variant" key={size}><span>{variant} {size}</span><XButton aria-label={`${variant} ${size}`} variant={variant} size={size} /></div>)}</div>)}
				</div>
			</div>
		</section>
	);
}
