import type { CSSProperties, ReactNode } from 'react';
import { AlertBanner } from '@epicgames/eds-react/AlertBanner';
import { AlertInline } from '@epicgames/eds-react/AlertInline';
import { Avatar } from '@epicgames/eds-react/Avatar';
import { BreadcrumbItem, Breadcrumbs } from '@epicgames/eds-react/Breadcrumbs';
import { Button } from '@epicgames/eds-react/Button';
import { Card } from '@epicgames/eds-react/Card';
import { Counter } from '@epicgames/eds-react/Counter';
import { Divider } from '@epicgames/eds-react/Divider';
import { HelperText } from '@epicgames/eds-react/HelperText';
import { IconIllustration } from '@epicgames/eds-react/IconIllustration';
import { Link } from '@epicgames/eds-react/Link';
import { ProgressIndicator } from '@epicgames/eds-react/ProgressIndicator';
import { Skeleton } from '@epicgames/eds-react/Skeleton';
import { Stack } from '@epicgames/eds-react/Stack';
import { Stepper } from '@epicgames/eds-react/Stepper';
import { Table, TableBody, TableCell, TableColumn, TableHead, TableRow } from '@epicgames/eds-react/Table';
import { Tag } from '@epicgames/eds-react/Tag';
import { Text } from '@epicgames/eds-react/Text';
import CalendarCheckIcon from '@epicgames/eds-react/icons/CalendarCheckIcon';
import CalendarIcon from '@epicgames/eds-react/icons/CalendarIcon';
import CheckIcon from '@epicgames/eds-react/icons/CheckIcon';
import FileIcon from '@epicgames/eds-react/icons/FileIcon';
import FileLinesIcon from '@epicgames/eds-react/icons/FileLinesIcon';
import FolderClosedIcon from '@epicgames/eds-react/icons/FolderClosedIcon';
import FolderOpenIcon from '@epicgames/eds-react/icons/FolderOpenIcon';
import HouseFilledIcon from '@epicgames/eds-react/icons/HouseFilledIcon';
import HouseIcon from '@epicgames/eds-react/icons/HouseIcon';
import MagnifierIcon from '@epicgames/eds-react/icons/MagnifierIcon';
import StarIcon from '@epicgames/eds-react/icons/StarIcon';
import TalkBubbleDotsIcon from '@epicgames/eds-react/icons/TalkBubbleDotsIcon';
import TalkBubbleIcon from '@epicgames/eds-react/icons/TalkBubbleIcon';

const iconAlternatives = [
	{ label: 'Home', icons: [{ name: 'HouseIcon', Icon: HouseIcon }, { name: 'HouseFilledIcon', Icon: HouseFilledIcon }] },
	{ label: 'discover', icons: [{ name: 'TalkBubbleIcon', Icon: TalkBubbleIcon }, { name: 'TalkBubbleDotsIcon', Icon: TalkBubbleDotsIcon }] },
	{ label: 'development', icons: [{ name: 'FolderClosedIcon', Icon: FolderClosedIcon }, { name: 'FolderOpenIcon', Icon: FolderOpenIcon }] },
	{ label: 'Giants Calendar', icons: [{ name: 'CalendarIcon', Icon: CalendarIcon }, { name: 'CalendarCheckIcon', Icon: CalendarCheckIcon }] },
	{ label: 'About', icons: [{ name: 'FileLinesIcon', Icon: FileLinesIcon }, { name: 'FileIcon', Icon: FileIcon }] },
];

function Sample({ name, children }: { name: string; children: ReactNode }) {
	return <div className="eds-lab-sample"><h3>{name}</h3>{children}</div>;
}

export default function DisplaySamples({ section }: { section: 'display' | 'foundations' }) {
	return (
		<>
			{section === 'display' && <section id="eds-display">
				<h2>表示・フィードバック</h2>
				<div className="eds-lab-grid">
					<Sample name="Button">
						<div className="eds-lab-row">
							<Button variant="cta">CTA</Button><Button variant="solid">Solid</Button>
							<Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button>
							<Button variant="critical">Critical</Button><Button disabled>Disabled</Button>
						</div>
					</Sample>
					<Sample name="AlertBanner / AlertInline">
						<div className="eds-lab-column">
							<AlertBanner message="お知らせのサンプル" />
							<AlertInline status="warning" title="注意" message="確認してください。" />
							<AlertInline status="success" message="完了しました。" />
						</div>
					</Sample>
					<Sample name="Avatar">
						<div className="eds-lab-row"><Avatar label="Epic Design" /><Avatar label="Online" status="online" statusLabel="オンライン" /><Avatar label="Sample" icon /></div>
					</Sample>
					<Sample name="Tag / Counter">
						<div className="eds-lab-row"><Tag label="Neutral" /><Tag label="Green" color="green" /><Counter value={12} /><Counter value={3}><Button variant="outline">通知</Button></Counter></div>
					</Sample>
					<Sample name="Card">
						<Card eyebrow="サンプル" title="カード" titleLevel="h4" description="コンテンツをまとめて表示します。" />
					</Sample>
					<Sample name="Text / HelperText">
						<div className="eds-lab-column"><Text variant="uiLG">UI テキスト</Text><Text variant="paragraphMD">本文のサンプルです。</Text><HelperText>補足情報</HelperText><HelperText error>入力を確認してください。</HelperText></div>
					</Sample>
					<Sample name="ProgressIndicator / Skeleton">
						<div className="eds-lab-column"><ProgressIndicator label="進行状況" value={65} /><Skeleton variant="text" lines={2} /></div>
					</Sample>
					<Sample name="Stepper">
						<Stepper aria-label="手順" currentStep={1} steps={['準備', '確認', '完了']} layout="vertical" />
					</Sample>
					<Sample name="Breadcrumbs / Link">
						<Breadcrumbs aria-label="サンプルのパンくず"><BreadcrumbItem href="/test/eds-lab/">一覧</BreadcrumbItem><BreadcrumbItem as="span" aria-current="page">現在地</BreadcrumbItem></Breadcrumbs>
						<Link href="/test/eds-lab-foundations/">トークンへ</Link>
					</Sample>
					<Sample name="Stack / Divider">
						<Stack gap={8}><span>上の要素</span><Divider /><span>下の要素</span></Stack>
					</Sample>
					<Sample name="Table">
						<Table><TableHead><TableRow><TableColumn>項目</TableColumn><TableColumn>状態</TableColumn></TableRow></TableHead><TableBody><TableRow><TableCell>サンプル</TableCell><TableCell>完了</TableCell></TableRow></TableBody></Table>
					</Sample>
					<Sample name="IconIllustration">
						<IconIllustration icon={<StarIcon />} />
					</Sample>
				</div>
			</section>}
			{section === 'foundations' && <section id="eds-foundations">
				<h2>トークン・アイコン</h2>
				<div className="eds-lab-grid">
					<Sample name="Color tokens">
						<div className="eds-lab-column">
							{['background-default', 'background-elevated-medium', 'foreground-primary', 'foreground-accent'].map((name) => (
								<div className="eds-lab-swatch" key={name} style={{ '--swatch': `var(--color-${name})` } as CSSProperties}><code>--color-{name}</code></div>
							))}
						</div>
					</Sample>
					<Sample name="Spacing tokens">
						<div className="eds-lab-column">{[4, 8, 16, 24, 32].map((size) => <div className="eds-lab-spacing" key={size}><code>--size-dimension-{size}</code><span style={{ width: `var(--size-dimension-${size})` }} /></div>)}</div>
					</Sample>
					<Sample name="Icons">
						<div className="eds-lab-column">
							<div className="eds-lab-row"><CheckIcon aria-label="Check" /><MagnifierIcon aria-label="Search" /><StarIcon aria-label="Star" /></div>
							{iconAlternatives.map(({ label, icons }) => (
								<div key={label}>
									<strong>{label}</strong>
									<div className="eds-lab-icon-pair">
										{icons.map(({ name, Icon }) => (
											<div className="eds-lab-icon-option" key={name}>
												<Icon size={32} aria-hidden="true" />
												<span>{name}</span>
											</div>
										))}
									</div>
								</div>
							))}
						</div>
					</Sample>
				</div>
			</section>}
		</>
	);
}
