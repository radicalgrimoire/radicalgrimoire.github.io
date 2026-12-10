import { useEffect, useRef, useState } from 'react';
import { Pagination } from '@epicgames/eds-react/Pagination';

export default function ArchivePagination() {
	const root = useRef<HTMLDivElement>(null);
	const [state, setState] = useState({ page: 1, count: 1 });

	useEffect(() => {
		const container = root.current?.closest<HTMLElement>('[data-archive-pagination]');
		if (!container) return;
		const sync = () => {
			setState({ page: Number(container.dataset.page), count: Number(container.dataset.count) });
		};
		window.addEventListener('archive-pagination-update', sync);
		sync();
		return () => window.removeEventListener('archive-pagination-update', sync);
	}, []);

	return (
		<div ref={root}>
			<Pagination
				aria-label="Archive pagination"
				count={state.count}
				page={state.page}
				prevPageLabel="Newer"
				nextPageLabel="Older"
				goToPageLabel="Go to page"
				onChange={(page) => window.dispatchEvent(new CustomEvent('archive-pagination-change', { detail: page }))}
			/>
		</div>
	);
}
