import { useState } from 'react';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import SeoHead from '../components/SeoHead';
import { readPublications } from '../utils/readPublications';
import styles from '../styles/publications.module.css';

const HIGHLIGHT_NAME = 'Srikar Chundury';
const PUBLICATIONS_URL = 'https://srikarchundury.github.io/publications/';

export async function getStaticProps() {
	const publications = await readPublications();
	return { props: { publications } };
}

export default function PublicationsPage({ publications }) {
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Publications by Srikar Chundury',
		itemListElement: publications.map((pub, index) => {
			const doi = pub.citations?.find((citation) => citation.fields.doi)?.fields.doi;
			return {
				'@type': 'ListItem',
				position: index + 1,
				item: {
					'@type': 'CreativeWork',
					name: pub.title,
					url: pub.link || `${PUBLICATIONS_URL}#${publicationAnchor(pub)}`,
					identifier: doi,
				},
			};
		}),
	};

	return (
		<>
			<SeoHead
				title="Publications"
				description="Research papers, preprints, and posters by Srikar Chundury, with BibTeX citations."
				path="/publications/"
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
			/>
			<h1 className={styles.heading}>Publications</h1>
			<ol className={styles.list}>
				{publications.map((pub) => (
					<li className={styles.publication} id={publicationAnchor(pub)} key={pub.title}>
						<h2 className={styles.title}>
							{pub.link ? (
								<a href={pub.link} target="_blank" rel="noopener noreferrer">{pub.title}</a>
							) : pub.title}
						</h2>
						<div className={styles.metadata}>
							<span className={styles.year}>{pub.year}</span>
							<div className={styles.authors}>{highlightName(pub.authors)}</div>
							{pub.authorNote && <div className={styles.authorNote}>{pub.authorNote}</div>}
							<div className={styles.venue}>{pub.venue}</div>
							<details className={styles.citations}>
								<summary className={styles.cite} aria-label={`Cite ${pub.title}`}>
									<FormatQuoteIcon aria-hidden="true" />
									<span>Cite</span>
								</summary>
								<div className={styles.panel}>
									{pub.citations?.map((citation) => <BibTeX citation={citation} key={citation.key} />)}
									{pub.citationNote && <p className={styles.note}>{pub.citationNote}</p>}
									{pub.citationSource && (
										<a href={pub.citationSource.url}>{pub.citationSource.label}</a>
									)}
									{!pub.citations?.length && !pub.citationNote && !pub.citationSource && (
										<p className={styles.note}>BibTeX is unavailable for this item.</p>
									)}
								</div>
							</details>
						</div>
					</li>
				))}
			</ol>
		</>
	);
}

function BibTeX({ citation }) {
	const [status, setStatus] = useState('');
	const fields = Object.entries(citation.fields).map(([name, value]) => `  ${name} = {${value}}`);
	const bibtex = `@${citation.type}{${citation.key},\n${fields.join(',\n')}\n}\n`;
	const downloadUrl = `data:application/x-bibtex;charset=utf-8,${encodeURIComponent(bibtex)}`;
	const downloadName = `${citation.key.replace(/[^a-z0-9._-]+/gi, '-')}.bib`;

	async function copyCitation() {
		try {
			await navigator.clipboard.writeText(bibtex);
			setStatus('Copied');
		} catch {
			setStatus('Select the BibTeX text to copy it manually or download the file.');
		}
	}

	return (
		<div className={styles.version}>
			<div className={styles.versionHeader}>
				<h3>
					{citation.sourceUrl ? <a href={citation.sourceUrl}>{citation.label}</a> : citation.label}
				</h3>
				<div className={styles.actions}>
					<button type="button" onClick={copyCitation}>Copy BibTeX</button>
					<a href={downloadUrl} download={downloadName}>Download .bib</a>
				</div>
			</div>
			<pre className={styles.bibtex}><code>{bibtex}</code></pre>
			<span className={styles.status} role="status">{status}</span>
		</div>
	);
}

function publicationAnchor(pub) {
	return pub.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function highlightName(authors) {
	const parts = authors.split(new RegExp(`(${HIGHLIGHT_NAME})`, 'gi'));
	return parts.map((part, index) =>
		part.toLowerCase() === HIGHLIGHT_NAME.toLowerCase()
			? <strong className={styles.name} key={index}>{part}</strong>
			: part
	);
}
