'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

interface File {
	id: number;
	name: string;
}

export default function Home() {
	const router = useRouter();
	const treeId = useParams().treeId;
	const [files, setFiles] = useState<File[]>([]);

	async function getFiles() {
		const res = await fetch(`/api/files?treeId=${treeId}`);
		if (!res.ok) {
			throw new Error("Failed to fetch files");
		}
		const data = await res.json();
		console.log("Fetched files:", data.files);
		setFiles(data.files || []);
		return data;
	}
	useEffect(() => {
		getFiles().catch((err) => console.error(err));
	}, []);

	return (
		<div className='main-div'>
			<h1>Welcome to the workspace</h1>
			<h2>Try to create your family tree or text file</h2>
			<div className='button-container'>
				<button className='text-button' onClick={() => router.push(`/tree/${treeId}/text`)}>📝Create text file</button>
				<button className='tree-button' onClick={() => router.push(`/tree/${treeId}/map`)}>🌳Create family tree</button>
			</div>
			<div className='file-created'>
				{files.length > 0 ? (
					<ul>
						{files.map((file) => (
							<li key={file.id}>{file.name}</li>
						))}
					</ul>
				) : (
					<p>No files created yet.</p>
				)}
			</div>
			<div className='info-box'>
				<p>ℹ️ Use the navigation menu to log out or return to this homepage.</p>
			</div>
		</div>
	);
}