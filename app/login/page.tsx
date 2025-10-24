'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ErrorMessage from '../component/error-message';

export default function LoginPage() {
	const router = useRouter();
	const [loginEmail, setLoginEmail] = useState('');
	const [loginPassword, setLoginPassword] = useState('');
	const [signupEmail, setSignupEmail] = useState('');
	const [signupPassword, setSignupPassword] = useState('');
	const [isLoginView, setIsLoginView] = useState(true);
	const [error, setError] = useState<string>('');


	const switchToSignup = () => {
		console.log("Switching to signup");
		setIsLoginView(false);
	}
	const switchToLogin = () => {
		console.log("Switching to login");
		setIsLoginView(true);
	}

	const handleSignup = async (e: React.FormEvent) => {
		e.preventDefault();
		const res = await fetch('/api/signup', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ email: signupEmail, password: signupPassword }),
		});

		if (!res.ok) {
			setError('Signup failed. Please try with a different email address.');
			return;
		}
		const data = await res.json();
		if (!data.token || !data.treeId) {
			setError('Signup failed: Invalid server response. Please try again later.');
			return;
		}
		localStorage.setItem('token', data.token);
		localStorage.setItem('Id', data.id);
		router.push(`tree/${data.treeId}/homepage`);
	};

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		const res = await fetch('/api/login', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ email: loginEmail, password: loginPassword }),
		});

		if (!res.ok) {
			setError('Login failed. Please check your credentials and try again.');
			return;
		}
		const data = await res.json();
		if (!data.token || !data.treeId) {
			setError('Login failed: Invalid server response. Please try again later.');
			return;
		}
		localStorage.setItem('token', data.token);
		localStorage.setItem('Id', data.id);
		localStorage.setItem('treeId', data.treeId);
		router.push(`tree/${data.treeId}/homepage`);
	};

	return (
		<div className='main-div'>
			<h1>Family Tree App</h1>
			<h2>Login or Sign Up</h2>
			 { isLoginView === true ? (
				<div className='login-div'>
					<h2>Login</h2>
					{error && <ErrorMessage message={error} onClose={() => setError('')} />}
					<form onSubmit={handleLogin}>
						<label>
							Email:
							<input
								type="email"
								value={loginEmail}
								onChange={(e) => setLoginEmail(e.target.value)}
							required
						/>
					</label>
					<label>
						Password:
						<input
							type="password"
							value={loginPassword}
							onChange={(e) => setLoginPassword(e.target.value)}
							required
						/>
					</label>
						<div className="button-container">
							<button type="button" className="toggle-button" onClick={() => switchToSignup()}>Sign Up</button>
							<button type="submit" className="submit-button">Login</button>
						</div>
				</form>
				</div>
			) : (
				<div className='login-div'>
					<h2>Sign Up</h2>
					{error && <ErrorMessage message={error} onClose={() => setError('')} />}
					<form onSubmit={handleSignup}>
						<label>
							Email:
							<input
								type="email"
								value={signupEmail}
								onChange={(e) => setSignupEmail(e.target.value)}
								required
							/>
						</label>
						<label>
							Password:
							<input
								type="password"
								value={signupPassword}
								onChange={(e) => setSignupPassword(e.target.value)}
								required
							/>
						</label>
						<div className="button-container">
							<button type="button" className="toggle-button" onClick={() => switchToLogin()}>Login</button>
							<button type="submit" className="submit-button">Sign Up</button>
						</div>
					</form>
				</div>
			)}
		</div>
	);
}
