import { Alert, AlertHeading, Button } from 'react-bootstrap';
import type { FallbackProps } from 'react-error-boundary';
import styles from './error-fallback.module.css';

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
	return (
		<Alert variant="danger" className={styles.alert}>
			<AlertHeading>Widget Error</AlertHeading>
			<p>
				Unfortunately, the widget encountered an error and cannot be displayed.
			</p>
			<p>Please try again or contact your developer if the problem persists.</p>
			<details>
				<summary>Details</summary>
				<pre>{error instanceof Error ? error.stack : String(error)}</pre>
			</details>
			<Button
				className={'mt-4'}
				variant={'outline-light'}
				onClick={resetErrorBoundary}
			>
				Reload the widget
			</Button>
		</Alert>
	);
}
