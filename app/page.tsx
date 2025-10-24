'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/login');
  };

  return (
    <div className='main-div'>
      <h1>Welcome to the Family Tree Application</h1>
      <h2>Please log in to continue.</h2>
      <button className='main' onClick={handleLogin}>Go to Login</button>
    </div>
  );
}
