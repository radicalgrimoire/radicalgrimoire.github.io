import { AlertBanner } from '@epicgames/eds-react/AlertBanner';
import { AlertInline } from '@epicgames/eds-react/AlertInline';
import { Avatar } from '@epicgames/eds-react/Avatar';
import { Button } from '@epicgames/eds-react/Button';
import { Card } from '@epicgames/eds-react/Card';
import { Counter } from '@epicgames/eds-react/Counter';
import { IconIllustration } from '@epicgames/eds-react/IconIllustration';
import { ProgressIndicator } from '@epicgames/eds-react/ProgressIndicator';
import { Skeleton } from '@epicgames/eds-react/Skeleton';
import { Tag } from '@epicgames/eds-react/Tag';
import { Text } from '@epicgames/eds-react/Text';
import StarIcon from '@epicgames/eds-react/icons/StarIcon';

const colors = ['neutral', 'red', 'pink', 'purple', 'indigo', 'blue', 'lime', 'green', 'cyan', 'yellow', 'amber', 'orange', 'brown'] as const;
const textVariants = [
	'inherit', 'code-block', 'code-inline', 'list2XL', 'listXL', 'listLG', 'listMD', 'listSM', 'listXS',
	'eyebrowLG', 'eyebrowMD', 'eyebrowSM', 'uiLG', 'uiMD', 'uiSM', 'uiXS',
	'uiLGTabular', 'uiMDTabular', 'uiSMTabular', 'uiXSTabular',
	'uiXSMedium', 'uiXSBold', 'uiSMMedium', 'uiSMBold', 'uiMDMedium', 'uiMDBold',
	'uiLGMedium', 'uiLGBold', 'paragraph2XL', 'paragraphXL', 'paragraphLG', 'paragraphMD',
	'paragraphSM', 'paragraphXS', 'heading4XL', 'heading3XL', 'heading2XL', 'headingXL',
	'headingLG', 'headingMD', 'headingSM',
] as const;

export default function DisplayVariants() {
	return (
		<section id="eds-display-variants">
			<h2>種類と状態</h2>
			<div className="eds-lab-grid">
				<div className="eds-lab-sample">
					<h3>Button：種類</h3>
					<div className="eds-lab-row">
						{(['cta', 'solid', 'outline', 'ghost', 'contrast', 'critical', 'criticalGhost'] as const).map((variant) => <Button key={variant} variant={variant}>{variant}</Button>)}
					</div>
					<div className="eds-lab-row">
						<Button disabled>disabled</Button><Button loading loadingLabel="読み込み中">loading</Button>
					</div>
					<div className="eds-lab-row">{(['sm', 'md', 'lg', 'xl'] as const).map((size) => <Button key={size} size={size}>{size}</Button>)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>AlertBanner：状態</h3>
					<div className="eds-lab-column">{(['neutral', 'informational', 'success', 'warning', 'critical'] as const).map((status) => <AlertBanner key={status} status={status} message={status} />)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>AlertInline：状態・強調</h3>
					<div className="eds-lab-column">{(['informational', 'success', 'warning', 'critical'] as const).flatMap((status) => (['low', 'high'] as const).map((emphasis) => <AlertInline key={`${status}-${emphasis}`} status={status} emphasis={emphasis} message={`${status} / ${emphasis}`} />))}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Avatar：サイズ・状態・色</h3>
					<div className="eds-lab-row">{(['2xl', 'xl', 'lg', 'md', 'sm'] as const).map((size) => <div className="eds-lab-variant" key={size}><span>{size}</span><Avatar size={size} label={size} /></div>)}</div>
					<div className="eds-lab-row">{(['online', 'offline', 'dnd', 'away'] as const).map((status) => <div className="eds-lab-variant" key={status}><span>{status}</span><Avatar label={status} status={status} statusLabel={status} /></div>)}</div>
					<div className="eds-lab-row">{(['gray', 'red', 'pink', 'purple', 'indigo', 'blue', 'cyan', 'green', 'lime', 'yellow', 'amber', 'orange'] as const).map((color) => <div className="eds-lab-variant" key={color}><span>{color}</span><Avatar label={color} color={color} /></div>)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Tag：色・サイズ・強調</h3>
					<div className="eds-lab-row">{colors.map((color) => <Tag key={color} label={color} color={color} />)}</div>
					<div className="eds-lab-row">{(['sm', 'md', 'lg'] as const).map((size) => <Tag key={size} label={size} size={size} />)}<Tag label="high" emphasis="high" /></div>
				</div>
				<div className="eds-lab-sample">
					<h3>Counter：種類・サイズ</h3>
					<div className="eds-lab-row">{(['primary', 'secondary', 'critical', 'warning', 'contrast'] as const).map((variant) => <div className="eds-lab-variant" key={variant}><span>{variant}</span><Counter value={12} variant={variant} /></div>)}</div>
					<div className="eds-lab-row">{(['sm', 'md', 'lg'] as const).map((size) => <div className="eds-lab-variant" key={size}><span>{size}</span><Counter value={12} size={size} /></div>)}<div className="eds-lab-variant"><span>dot</span><Counter value={1} dot dotLabel="通知あり" /></div></div>
				</div>
				<div className="eds-lab-sample">
					<h3>Card：種類</h3>
					<div className="eds-lab-column">{(['ghost', 'solid', 'outline'] as const).map((variant) => <Card key={variant} variant={variant} title={variant} titleLevel="h4" description="カードの説明" images={<div className="eds-lab-card-image" />} imageAspectRatio="16:9" clickOverlayProps={{ href: '#eds-display-variants' }} />)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>ProgressIndicator：種類・状態</h3>
					<div className="eds-lab-column"><ProgressIndicator label="linear" value={60} /><ProgressIndicator label="linear error" value={60} error="エラー" /><ProgressIndicator label="linear indeterminate" /><ProgressIndicator variant="circular" label="circular" value={60} /><ProgressIndicator variant="circular" label="circular indeterminate" /><ProgressIndicator variant="circular" label="start" labelPosition="start" value={60} /></div>
				</div>
				<div className="eds-lab-sample">
					<h3>IconIllustration：サイズ・効果</h3>
					<div className="eds-lab-row">{(['sm', 'md', 'lg'] as const).map((size) => <div className="eds-lab-variant" key={size}><span>{size}</span><IconIllustration icon={<StarIcon />} size={size} /></div>)}<div className="eds-lab-variant"><span>glow</span><IconIllustration icon={<StarIcon />} glow /></div></div>
				</div>
				<div className="eds-lab-sample">
					<h3>Skeleton：種類</h3>
					<div className="eds-lab-column">{(['rectangle', 'circle', 'square', 'text'] as const).map((variant) => <div key={variant}><span>{variant}</span><Skeleton variant={variant} size={32} /></div>)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Text：種類</h3>
					<div className="eds-lab-column">{textVariants.map((variant) => <Text key={variant} as="p" variant={variant}>{variant}</Text>)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Text：色</h3>
					{(['primary', 'secondary', 'success', 'warning', 'critical', 'select', 'onAccent'] as const).map((color) => <Text key={color} as="p" variant="uiMD" color={color}>{color}</Text>)}
				</div>
			</div>
		</section>
	);
}
