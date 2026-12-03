import { useCallback, useState } from 'react';
import type { Msg } from '@nats-io/nats-core';
import { z } from 'zod';
import { useWidgetConfig } from '../../../lib';
import { useNatsSubscription } from '../../../lib/auth';

import type { WidgetConfig } from './index.tsx';

const messageSchema = z.string();

export function SimpleWidget() {
	console.debug('Rendering SimpleWidget');
	const { text } = useWidgetConfig<WidgetConfig>();
	const [state, setState] = useState('[none]');
	const updateState = useCallback((message: Msg) => {
		setState(messageSchema.parse(message.json()));
	}, []);
	useNatsSubscription('test', updateState);

	return (
		<div>
			<h1>Simple Widget</h1>
			<p>{text}</p>
			<p>{state}</p>
		</div>
	);
}
