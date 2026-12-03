import { useEffect, useState } from 'react';

export function ErrorWidget() {
	const [errorTime, setErrorTime] = useState<string>();
	useEffect(() => {
		const timeout = setTimeout(() => {
			setErrorTime(new Date().toISOString());
		}, 3_000);
		return () => clearTimeout(timeout);
	}, []);

	if (errorTime) {
		throw new Error(`Test error thrown by the error widget at ${errorTime}`);
	}

	return (
		<div>
			<h1>This widget will throw an error after three seconds</h1>
			<p>It is used to test the error handling of the dashboard.</p>
		</div>
	);
}
