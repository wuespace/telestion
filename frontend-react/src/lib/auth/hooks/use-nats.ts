import { getNatsConnection } from '../state.ts';

// Public API: keep the hook naming so that callers treat it like one (it may use React context in the future).
// eslint-disable-next-line @eslint-react/no-unnecessary-use-prefix
export function useNats() {
	const nc = getNatsConnection();

	if (!nc) {
		throw new Error('No nats connection. Library error: 157fea40');
	}

	return nc;
}
