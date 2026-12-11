import { BreadcrumbItem, Breadcrumbs } from '@epicgames/eds-react/Breadcrumbs';
import { Link } from '@epicgames/eds-react/Link';
import { Pagination } from '@epicgames/eds-react/Pagination';
import { Segment, SegmentedControl } from '@epicgames/eds-react/SegmentedControl';
import { SideNavButton, SideNavDivider, SideNavDualNavigation, SideNavHeading, SideNavItem, SideNavLink, SideNavMenu, SideNavMenuItem, SideNavRoot, SideNavSection, SideNavShell, SideNavTreeItem } from '@epicgames/eds-react/SideNav';
import { Stepper } from '@epicgames/eds-react/Stepper';
import { Tab } from '@epicgames/eds-react/Tab';
import { Tabs } from '@epicgames/eds-react/Tabs';
import HouseIcon from '@epicgames/eds-react/icons/HouseIcon';
import MagnifierIcon from '@epicgames/eds-react/icons/MagnifierIcon';

export default function NavigationVariants() {
	return (
		<section id="eds-navigation-variants">
			<h2>種類と状態</h2>
			<div className="eds-lab-grid">
				<div className="eds-lab-sample">
					<h3>Accordion：種類・サイズ・状態</h3>
					{(['solid', 'ghost'] as const).flatMap((variant) => (['sm', 'md', 'lg'] as const).map((size) => <Accordion key={`${variant}-${size}`} headerAs="h4" headerTitle={`${variant} ${size}`} variant={variant} size={size}>{variant} {size} の内容</Accordion>))}
					<Accordion headerAs="h4" headerTitle="展開中" defaultExpanded>展開した内容</Accordion>
					<Accordion headerAs="h4" headerTitle="無効" disabled>内容</Accordion>
				</div>
				<div className="eds-lab-sample">
					<h3>Breadcrumbs / Link</h3>
					<Breadcrumbs aria-label="サンプルのパンくず"><BreadcrumbItem href="/test/eds-lab/">EDS Lab</BreadcrumbItem><BreadcrumbItem as="span" aria-current="page">現在地</BreadcrumbItem></Breadcrumbs>
					<div className="eds-lab-row">{(['primary', 'secondary'] as const).flatMap((variant) => (['sm', 'md', 'lg'] as const).map((size) => <Link key={`${variant}-${size}`} href="#eds-navigation-variants" variant={variant} size={size}>{variant} {size}</Link>))}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Tabs：サイズ・状態</h3>
					<div className="eds-lab-column">{(['sm', 'md', 'lg'] as const).map((size) => <Tabs key={size} size={size} defaultValue="one"><Tab value="one" label={`${size} 1`} content="ひとつ目" /><Tab value="two" label={`${size} 2`} content="ふたつ目" /><Tab value="disabled" label="無効" disabled content="無効" /></Tabs>)}</div>
				</div>
				<div className="eds-lab-sample">
					<h3>SegmentedControl：サイズ・状態</h3>
					<div className="eds-lab-column">
						{(['sm', 'md'] as const).map((size) => <SegmentedControl key={size} aria-label={`表示 ${size}`} size={size} defaultValue="grid"><Segment value="grid" label={`${size} グリッド`} /><Segment value="list" label="リスト" /></SegmentedControl>)}
						<SegmentedControl aria-label="無効" disabled defaultValue="one"><Segment value="one" label="無効" /><Segment value="two" label="無効" /></SegmentedControl>
						{(['icon-only', 'icon-and-label'] as const).map((layout) => <SegmentedControl key={layout} aria-label={layout} layout={layout} defaultValue="home"><Segment value="home" label="ホーム" icon={<HouseIcon />} /><Segment value="search" label="検索" icon={<MagnifierIcon />} /></SegmentedControl>)}
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>Pagination：サイズ・状態</h3>
					<div className="eds-lab-column">{(['sm', 'md'] as const).map((size) => <Pagination key={size} aria-label={`ページ ${size}`} size={size} count={5} defaultPage={1} prevPageLabel="前へ" nextPageLabel="次へ" goToPageLabel="ページ" />)}<Pagination aria-label="無効" count={3} defaultPage={1} disabled prevPageLabel="前へ" nextPageLabel="次へ" goToPageLabel="ページ" /></div>
				</div>
				<div className="eds-lab-sample">
					<h3>Stepper：レイアウト・状態</h3>
					<div className="eds-lab-column">
						{(['horizontal', 'vertical', 'radial'] as const).map((layout) => <Stepper key={layout} aria-label={`${layout} の手順`} layout={layout} currentStep={1} steps={['準備', '確認', '完了']} completedLabel="完了" errorLabel="エラー" />)}
						<Stepper aria-label="エラーの手順" currentStep={1} steps={['準備', '確認', '完了']} error errorLabel="エラー" />
						<Stepper aria-label="完了した手順" currentStep={2} steps={['準備', '確認', '完了']} completed completedLabel="完了" />
					</div>
				</div>
				<div className="eds-lab-sample">
					<h3>SideNav：要素・状態</h3>
					<SideNavRoot aria-label="サイドナビゲーションのサンプル">
						<SideNavShell><SideNavSection>
							<SideNavHeading label="分類" headerAs="h4" />
							<SideNavMenu>
								<SideNavMenuItem><SideNavLink href="/test/eds-lab/">リンク</SideNavLink></SideNavMenuItem>
								<SideNavMenuItem><SideNavButton selected>選択中</SideNavButton></SideNavMenuItem>
								<SideNavMenuItem><SideNavItem disabled>無効</SideNavItem></SideNavMenuItem>
								<SideNavTreeItem label="展開できる項目" submenuLabel="子項目"><SideNavMenu><SideNavMenuItem><SideNavLink href="/test/eds-lab-input/">子リンク</SideNavLink></SideNavMenuItem></SideNavMenu></SideNavTreeItem>
							</SideNavMenu>
							<SideNavDivider />
						</SideNavSection></SideNavShell>
					</SideNavRoot>
				</div>
				<div className="eds-lab-sample">
					<h3>SideNavDualNavigation：二段ナビゲーション</h3>
					<div className="eds-lab-overflow">
						<SideNavDualNavigation>
							<SideNavRoot aria-label="親ナビゲーション" className="eds-lab-dual-parent" size="narrow"><SideNavShell><SideNavSection as="div"><SideNavLink href="/test/eds-lab/" icon={<HouseIcon />}>入口</SideNavLink></SideNavSection></SideNavShell></SideNavRoot>
							<SideNavRoot aria-label="子ナビゲーション" size="standard" variant="floating"><SideNavShell><SideNavHeading label="分類" headerAs="h4" /><SideNavLink href="/test/eds-lab-display/">表示</SideNavLink><SideNavLink href="/test/eds-lab-input/">入力</SideNavLink></SideNavShell></SideNavRoot>
						</SideNavDualNavigation>
					</div>
				</div>
			</div>
		</section>
	);
}
import { Accordion } from '@epicgames/eds-react/Accordion';
