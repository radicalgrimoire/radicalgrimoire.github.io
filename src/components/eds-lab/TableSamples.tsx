import { Table, TableBody, TableCell, TableColumn, TableHead, TableRow } from '@epicgames/eds-react/Table';

export default function TableSamples() {
	return (
		<section>
			<h2>Table の状態</h2>
			<div className="eds-lab-grid">
				{(['single', 'multiple'] as const).map((selection) => (
					<div className="eds-lab-sample" key={selection}>
						<h3>Table：{selection} 選択</h3>
						<Table selection={selection} selectionColumnLabel="選択" selectionInputLabel="行を選択" selectionAllInputLabel="すべて選択" scrollable scrollRegionLabel={`${selection} 選択の表`}>
							<TableHead><TableRow><TableColumn>項目</TableColumn><TableColumn>状態</TableColumn></TableRow></TableHead>
							<TableBody><TableRow defaultSelected><TableCell>ひとつ目</TableCell><TableCell>初期選択</TableCell></TableRow><TableRow><TableCell>ふたつ目</TableCell><TableCell>初期未選択</TableCell></TableRow></TableBody>
						</Table>
					</div>
				))}
				<div className="eds-lab-sample">
					<h3>Table：展開可能な行</h3>
					<Table scrollable scrollRegionLabel="展開可能な表">
						<TableHead><TableRow><TableColumn>項目</TableColumn><TableColumn>状態</TableColumn></TableRow></TableHead>
						<TableBody><TableRow defaultExpanded><TableCell>親項目</TableCell><TableCell>親</TableCell></TableRow><TableRow subRow><TableCell>子項目</TableCell><TableCell>詳細</TableCell></TableRow></TableBody>
					</Table>
				</div>
				<div className="eds-lab-sample">
					<h3>Table：空・読み込み</h3>
					<Table><TableHead><TableRow><TableColumn>項目</TableColumn></TableRow></TableHead><TableBody emptyMessage={{ title: 'データがありません' }} /></Table>
					<Table><TableHead><TableRow><TableColumn>項目</TableColumn></TableRow></TableHead><TableBody loading loadingLabel="読み込み中" emptyLoadingRows={2} /></Table>
				</div>
			</div>
		</section>
	);
}
