'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface FamilyMember {
	id: string;
	name: string;
	parents: string[];
	children: string[];
}

export default function FamilyTree() {
	const router = useRouter();
	const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);

	useEffect(() => {
		const fetchFamilyTree = async () => {
			const token = localStorage.getItem('token');
			const userId = localStorage.getItem('Id');

			if (!token || !userId) {
				router.push('/login');
				return;
			}

			const res = await fetch('/api/family-tree', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': `Bearer ${token}`,
				},
				body: JSON.stringify({ userId }),
			});

			if (!res.ok) {
				alert('Failed to fetch family tree');
				return;
			}

			const data = await res.json();
			setFamilyMembers(data.familyMembers);
		};

		fetchFamilyTree();
	}, [router]);

	return (
		<div>
			<h1>Family Tree</h1>
			<ul>
				{familyMembers.map((member) => (
					<li key={member.id}>
						<h2>{member.name}</h2>
						<p>Parents: {member.parents.join(', ') || 'None'}</p>
						<p>Children: {member.children.join(', ') || 'None'}</p>
					</li>
				))}
			</ul>
		</div>
	);
}