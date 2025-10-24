'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname, useParams } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const treeId = params?.treeId;

  const [navOpen, setNavOpen] = useState(false);
  const [lastTreeId, setLastTreeId] = useState<string | null>(null);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('Id');
    router.push('/login');
  };

  useEffect(() => {
    const saved = localStorage.getItem('lastTreeId');
    if (saved) setLastTreeId(saved);
  }, []);

  if (pathname === '/login' || pathname === '/') {
    return null
  }

  return (
    <>
      <button className="nav-toggle" aria-label="Toggle navigation" onClick={() => setNavOpen((prev) => !prev)}>
        ☰
      </button>
      <nav className={`navbar ${navOpen ? '' : 'hidden'}`}>
        <ul>
          <li><Link href={`/tree/${treeId}/homepage`}>homepage</Link></li>
          <li><button className='logout-link' onClick={logout}>Logout</button></li>
        </ul>
      </nav>
    </>
  );
}
