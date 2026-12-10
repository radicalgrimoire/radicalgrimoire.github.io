import { BreadcrumbItem, Breadcrumbs } from '@epicgames/eds-react/Breadcrumbs';

interface Props {
	title: string;
	category?: { title: string; url: string };
}

export default function EDSBreadcrumbs({ title, category }: Props) {
	return (
		<Breadcrumbs className="docs-breadcrumbs" aria-label="Breadcrumb">
			<BreadcrumbItem href="/documents/">development</BreadcrumbItem>
			{category && <BreadcrumbItem href={category.url}>{category.title}</BreadcrumbItem>}
			<BreadcrumbItem as="span" aria-current="page">{title}</BreadcrumbItem>
		</Breadcrumbs>
	);
}
