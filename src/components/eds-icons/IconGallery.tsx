import type { ComponentType } from 'react';

type IconComponent = ComponentType<{ size: number; 'aria-hidden': boolean }>;

const icons = import.meta.glob<IconComponent>(
	'../../../node_modules/@epicgames/eds-react/dist/icons/*Icon.js',
	{ eager: true, import: 'default' },
);

const entries = Object.entries(icons)
	.map(([path, Icon]) => ({ name: path.slice(path.lastIndexOf('/') + 1, -3), Icon }))
	.sort((a, b) => a.name.localeCompare(b.name, 'en'));

export const iconCount = entries.length;

export default function IconGallery() {
	return (
		<ul className="eds-icons-grid" aria-label="EDS アイコン">
			{entries.map(({ name, Icon }) => (
				<li className="eds-icons-item" data-eds-icon-name={name} key={name}>
					<details className="eds-icons-card" name="eds-icons">
						<summary title={name} aria-label={name}>
							<Icon size={32} aria-hidden />
						</summary>
						<span aria-hidden="true">{name}</span>
					</details>
				</li>
			))}
		</ul>
	);
}
