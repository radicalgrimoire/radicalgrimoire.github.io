import { useState, type ReactNode } from 'react';
import { Accordion } from '@epicgames/eds-react/Accordion';
import { AccordionAdvanced } from '@epicgames/eds-react/AccordionAdvanced';
import { AccordionGroup } from '@epicgames/eds-react/AccordionGroup';
import { ActionIconButton } from '@epicgames/eds-react/ActionIconButton';
import { Button } from '@epicgames/eds-react/Button';
import { Checkbox } from '@epicgames/eds-react/Checkbox';
import { Chip } from '@epicgames/eds-react/Chip';
import { ChipGroup } from '@epicgames/eds-react/ChipGroup';
import { CodeSnippet } from '@epicgames/eds-react/CodeSnippet';
import { ComboBox } from '@epicgames/eds-react/ComboBox';
import { ComboboxAsync } from '@epicgames/eds-react/ComboboxAsync';
import { DateField } from '@epicgames/eds-react/DateField';
import { DateTimeField } from '@epicgames/eds-react/DateTimeField';
import { IconButton } from '@epicgames/eds-react/IconButton';
import { InlineSelect } from '@epicgames/eds-react/InlineSelect';
import { Menu, MenuItem, MenuSection } from '@epicgames/eds-react/Menu';
import { Modal, ModalContent, ModalFooter, ModalHeader } from '@epicgames/eds-react/Modal';
import { NumberStepper } from '@epicgames/eds-react/NumberStepper';
import { Pagination } from '@epicgames/eds-react/Pagination';
import { Radio } from '@epicgames/eds-react/Radio';
import { RadioGroup } from '@epicgames/eds-react/RadioGroup';
import { SearchInput } from '@epicgames/eds-react/SearchInput';
import { Segment, SegmentedControl } from '@epicgames/eds-react/SegmentedControl';
import { Select } from '@epicgames/eds-react/Select';
import { SideNavHeading, SideNavLink, SideNavRoot } from '@epicgames/eds-react/SideNav';
import { Slider } from '@epicgames/eds-react/Slider';
import { SnackbarProvider, useSnackbar } from '@epicgames/eds-react/Snackbar';
import { Switch } from '@epicgames/eds-react/Switch';
import { Tab } from '@epicgames/eds-react/Tab';
import { Tabs } from '@epicgames/eds-react/Tabs';
import { TextField } from '@epicgames/eds-react/TextField';
import { TimeField } from '@epicgames/eds-react/TimeField';
import { Toggle } from '@epicgames/eds-react/Toggle';
import { ToggleGroup } from '@epicgames/eds-react/ToggleGroup';
import { Tooltip } from '@epicgames/eds-react/Tooltip';
import { XButton } from '@epicgames/eds-react/XButton';
import CheckIcon from '@epicgames/eds-react/icons/CheckIcon';
import MagnifierIcon from '@epicgames/eds-react/icons/MagnifierIcon';

const options = [
	{ label: 'アクション', value: 'action' },
	{ label: 'アドベンチャー', value: 'adventure' },
	{ label: 'パズル', value: 'puzzle' },
];

function Sample({ name, children }: { name: string; children: ReactNode }) {
	return <div className="eds-lab-sample"><h3>{name}</h3>{children}</div>;
}

function SnackbarSample() {
	const snackbar = useSnackbar();
	return <div className="eds-lab-row">{(['neutral', 'success', 'warning', 'critical'] as const).map((status) => <Button key={status} variant="outline" onClick={() => snackbar[status]({ message: `${status} の通知です。`, closeLabel: '閉じる' })}>{status}</Button>)}</div>;
}

export default function InteractiveSamples({ section }: { section: 'input' | 'navigation' | 'overlay' }) {
	const [date, setDate] = useState<string | null>('2026-12-10');
	const [page, setPage] = useState(1);
	const [modalOpen, setModalOpen] = useState(false);
	const [modalWidth, setModalWidth] = useState<240 | 320 | 480 | 640 | 800>(480);
	const [modalPosition, setModalPosition] = useState<'center' | 'side'>('center');
	const [chips, setChips] = useState(['Astro', 'React', 'EDS']);
	const [menuAction, setMenuAction] = useState('');

	return (
		<>
			{section === 'input' && <section id="eds-input">
				<h2>入力・操作</h2>
				<div className="eds-lab-grid">
					<Sample name="TextField / SearchInput">
						<div className="eds-lab-column"><TextField label="名前" placeholder="入力してください" /><TextField label="メモ" multiline helperText="複数行の入力" /><SearchInput label="検索" /></div>
					</Sample>
					<Sample name="Checkbox / Switch / RadioGroup / Radio">
						<div className="eds-lab-column"><Checkbox label="チェックボックス" defaultChecked /><Checkbox label="無効" disabled /><Switch label="切り替え" /><RadioGroup label="表示方法" defaultValue="list"><Radio label="リスト" value="list" /><Radio label="カード" value="card" /></RadioGroup></div>
					</Sample>
					<Sample name="Select / ComboBox / ComboboxAsync / InlineSelect">
						<div className="eds-lab-column">
							<Select label="選択" options={options} menuProps={{ className: 'eds-lab-select-menu' }} />
							<ComboBox label="検索して選択" options={options} menuProps={{ className: 'eds-lab-select-menu' }} />
							<ComboboxAsync label="非同期検索" loadOptions={async (query) => options.filter((option) => option.label.includes(query))} loadingLabel="読み込み中" menuProps={{ className: 'eds-lab-select-menu' }} />
							<InlineSelect aria-label="インライン選択" options={options} defaultValue={options[0]} menuProps={{ className: 'eds-lab-select-menu' }} />
						</div>
					</Sample>
					<Sample name="DateField / DateTimeField / TimeField">
						<div className="eds-lab-column">
							<DateField label="日付" value={date} onChange={setDate} timeZone="Asia/Tokyo" calendarButtonLabel="カレンダーを開く" previousMonthLabel="前月" nextMonthLabel="翌月" />
							<DateTimeField label="日時" />
							<TimeField label="時刻" />
						</div>
					</Sample>
					<Sample name="Slider / NumberStepper">
						<div className="eds-lab-column"><Slider label="音量" defaultValue={40} /><NumberStepper aria-label="数量" defaultValue={1} min={0} incrementLabel="増やす" decrementLabel="減らす" /></div>
					</Sample>
					<Sample name="Toggle / ToggleGroup">
						<div className="eds-lab-column"><Toggle label="トグル" /><ToggleGroup aria-label="フィルター"><Toggle label="写真" value="photo" /><Toggle label="動画" value="video" /></ToggleGroup></div>
					</Sample>
					<Sample name="Chip / ChipGroup">
						<ChipGroup onRemove={setChips}>{chips.map((chip) => <Chip key={chip} value={chip} label={chip} removeLabel={`${chip}を削除`} />)}</ChipGroup>
						<Button variant="ghost" onClick={() => setChips(['Astro', 'React', 'EDS'])}>元に戻す</Button>
					</Sample>
					<Sample name="IconButton / ActionIconButton / XButton">
						<div className="eds-lab-row"><IconButton icon={<MagnifierIcon />} aria-label="検索" /><ActionIconButton icon={<CheckIcon />} aria-label="確認" /><XButton aria-label="閉じる" /></div>
					</Sample>
					<Sample name="CodeSnippet">
						<CodeSnippet copyLabel="コピー" copiedLabel="コピーしました">{'const greeting = "Hello, EDS!";'}</CodeSnippet>
					</Sample>
				</div>
			</section>}
			{section === 'navigation' && <section id="eds-navigation">
				<h2>ナビゲーション</h2>
				<div className="eds-lab-grid">
					<Sample name="Accordion / AccordionAdvanced / AccordionGroup">
						<AccordionGroup>
							<Accordion headerTitle="アコーディオン">開閉できるコンテンツです。</Accordion>
							<AccordionAdvanced headerTitle="詳細" headerDescription="補足付き">詳細を表示します。</AccordionAdvanced>
						</AccordionGroup>
					</Sample>
					<Sample name="Tabs / Tab">
						<Tabs defaultValue="first"><Tab label="ひとつ目" value="first" content="ひとつ目の内容" /><Tab label="ふたつ目" value="second" content="ふたつ目の内容" /></Tabs>
					</Sample>
					<Sample name="SegmentedControl">
						<SegmentedControl aria-label="表示" defaultValue="grid"><Segment value="grid" label="グリッド" /><Segment value="list" label="リスト" /></SegmentedControl>
					</Sample>
					<Sample name="Pagination">
						<Pagination aria-label="サンプルのページ送り" count={5} page={page} onChange={setPage} prevPageLabel="前へ" nextPageLabel="次へ" goToPageLabel="ページ" />
					</Sample>
					<Sample name="SideNav">
						<SideNavRoot aria-label="サンプルのナビゲーション"><SideNavHeading label="サンプル" headerAs="h4" /><SideNavLink href="/test/eds-lab-display/">表示</SideNavLink><SideNavLink href="/test/eds-lab-input/">入力</SideNavLink></SideNavRoot>
					</Sample>
				</div>
			</section>}
			{section === 'overlay' && <section id="eds-overlay">
				<h2>オーバーレイ</h2>
				<div className="eds-lab-grid">
					<Sample name="Menu">
						<div className="eds-lab-column">
							<div><Menu trigger={<Button variant="outline">メニューを開く</Button>} onAction={(id) => setMenuAction(String(id))}>
								<MenuSection><MenuItem id="copy">コピー</MenuItem><MenuItem id="share">共有</MenuItem></MenuSection>
							</Menu></div>
							<div className="eds-lab-row">{(['sm', 'md', 'lg'] as const).map((size) => <Menu key={size} size={size} trigger={<Button variant="outline">{size}</Button>}><MenuSection><MenuItem id="first">項目 1</MenuItem><MenuItem id="second">項目 2</MenuItem></MenuSection></Menu>)}</div>
							<div className="eds-lab-row">{(['single', 'multiple'] as const).map((selectionMode) => <Menu key={selectionMode} selectionMode={selectionMode} trigger={<Button variant="outline">{selectionMode}</Button>}><MenuSection><MenuItem id="first">項目 1</MenuItem><MenuItem id="second">項目 2</MenuItem></MenuSection></Menu>)}</div>
						</div>
						{menuAction && <p role="status">選択: {menuAction}</p>}
					</Sample>
					<Sample name="Modal">
						<div className="eds-lab-row">{([240, 320, 480, 640, 800] as const).map((width) => <Button key={width} variant="outline" onClick={() => { setModalWidth(width); setModalPosition('center'); setModalOpen(true); }}>{width}</Button>)}
							<Button variant="outline" onClick={() => { setModalWidth(320); setModalPosition('side'); setModalOpen(true); }}>side</Button></div>
						<Modal isOpen={modalOpen} onOpenChange={setModalOpen} width={modalWidth} position={modalPosition} containerProps={{ className: 'eds-lab-modal' }}>
							<ModalHeader title={`モーダル ${modalPosition} ${modalWidth}`} closeLabel="閉じる" />
							<ModalContent>これは操作を試すためのサンプルです。</ModalContent>
							<ModalFooter closeButton={<Button variant="outline" onClick={() => setModalOpen(false)}>閉じる</Button>} />
						</Modal>
					</Sample>
					<Sample name="Tooltip">
						<div className="eds-lab-row">{(['top', 'right', 'bottom', 'left'] as const).map((side) => <Tooltip key={side} side={side} label={`${side} の補足情報`}><Button variant="outline">{side}</Button></Tooltip>)}</div>
					</Sample>
					<Sample name="Snackbar">
						<SnackbarProvider><SnackbarSample /></SnackbarProvider>
					</Sample>
				</div>
			</section>}
		</>
	);
}
