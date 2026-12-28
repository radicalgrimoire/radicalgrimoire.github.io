import type { ReactNode } from 'react';

const modules = import.meta.glob<Record<string, ReactNode>>(
	'../../../node_modules/@astryxdesign/core/dist/Icon/defaultIcons.js',
	{ eager: true, import: 'defaultIcons' },
);
const registries = Object.values(modules);
if (registries.length !== 1) throw new Error('Astryx default icon registry not found');

const entries = Object.entries(registries[0]).sort(([a], [b]) => a.localeCompare(b, 'en'));

export const iconCount = entries.length;

export default function IconGallery() {
	return (
		<ul className="eds-icons-grid" aria-label="Astryx アイコン" role="list">
			{entries.map(([name, icon]) => (
				<li className="eds-icons-item" data-eds-icon-name={name} key={name}>
					<details className="eds-icons-card" name="astryx-icons">
						<summary title={name} aria-label={name} style={{ fontSize: '2rem' }}>
							{icon}
						</summary>
						<span aria-hidden="true">{name}</span>
					</details>
				</li>
			))}
		</ul>
	);
}
