import { EDSProvider } from '@epicgames/eds-react/EDSProvider';
import { Icon } from '@epicgames/eds-react/Icon';
import { Box } from '@epicgames/eds-react/base/Box';
import { Button as BaseButton } from '@epicgames/eds-react/base/Button';
import { ComboBox as BaseComboBox } from '@epicgames/eds-react/base/ComboBox';
import { Table as BaseTable, TableHead as BaseTableHead, TableBody as BaseTableBody, TableRow as BaseTableRow, TableColumn as BaseTableColumn, TableCell as BaseTableCell } from '@epicgames/eds-react/base/Table';
import { VisuallyHidden } from '@epicgames/eds-react/base/VisuallyHidden';
import { lowDensityThemeClass } from '@epicgames/eds-react/theme';
import MagnifierIcon from '@epicgames/eds-react/icons/MagnifierIcon';

export default function FoundationSamples() {
	return (
		<section id="eds-primitives">
			<h2>基盤コンポーネント</h2>
			<p>Base 系は装飾前の基盤です。見やすさのため、このサンプルには最低限の装飾を付けています。</p>
			<div className="eds-lab-grid">
				<div className="eds-lab-sample">
					<h3>EDSProvider</h3>
					<p>テーマ、言語、文字方向を子コンポーネントに渡します。</p>
					<EDSProvider themeClass={lowDensityThemeClass} locale="ja-JP"><BaseButton className="eds-lab-base-button">Provider 内のボタン</BaseButton></EDSProvider>
				</div>
				<div className="eds-lab-sample">
					<h3>Box（非推奨）</h3>
					<Box as="p">要素の種類を指定できる基盤コンテナーです。</Box>
				</div>
				<div className="eds-lab-sample">
					<h3>BaseButton</h3>
					<BaseButton className="eds-lab-base-button">基盤ボタン</BaseButton>
				</div>
				<div className="eds-lab-sample">
					<h3>BaseComboBox</h3>
					<BaseComboBox label="基盤の選択欄" options={[{ value: 'one', label: 'ひとつ目' }, { value: 'two', label: 'ふたつ目' }]} menuProps={{ className: 'eds-lab-select-menu' }} />
				</div>
				<div className="eds-lab-sample">
					<h3>BaseTable / BaseTableHead / BaseTableBody / BaseTableRow / BaseTableColumn / BaseTableCell</h3>
					<BaseTable><BaseTableHead><BaseTableRow><BaseTableColumn>項目</BaseTableColumn><BaseTableColumn>状態</BaseTableColumn></BaseTableRow></BaseTableHead><BaseTableBody><BaseTableRow><BaseTableCell>サンプル</BaseTableCell><BaseTableCell>完了</BaseTableCell></BaseTableRow></BaseTableBody></BaseTable>
				</div>
				<div className="eds-lab-sample">
					<h3>Icon / createIcon</h3>
					<div className="eds-lab-row"><Icon aria-label="四角"><rect x="4" y="4" width="16" height="16" /></Icon><MagnifierIcon aria-label="検索" /></div>
					<p>Icon は SVG の基盤、createIcon は EDS のアイコンのような再利用可能なコンポーネントの作成用です。</p>
				</div>
				<div className="eds-lab-sample">
					<h3>VisuallyHidden</h3>
					<BaseButton className="eds-lab-base-button"><MagnifierIcon aria-hidden="true" /><VisuallyHidden>検索</VisuallyHidden></BaseButton>
					<p>「検索」という名前は画面に表示せず、支援技術に伝えます。</p>
				</div>
			</div>
		</section>
	);
}
