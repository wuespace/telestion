/**
 * @packageDocumentation
 *
 * Re-exporting the most used types and functions from the `@nats-io/nats-core` package.
 *
 * @example
 * ```tsx
 * import { Msg, headers, ... } from '@wuespace/telestion/nats';
 * ```
 *
 * @see https://docs.nats.io/using-nats/developer
 * @see https://github.com/nats-io/nats.js/tree/main/core#readme
 */
export {
	headers,
	errors,
	AuthorizationError,
	ClosedConnectionError,
	ConnectionError,
	DrainingConnectionError,
	InvalidArgumentError,
	InvalidOperationError,
	InvalidSubjectError,
	NoRespondersError,
	PermissionViolationError,
	ProtocolError,
	RequestError,
	TimeoutError,
	UserAuthenticationExpiredError
} from '@nats-io/nats-core';
export type {
	NatsConnection,
	Codec,
	Msg,
	MsgHdrs,
	Payload,
	SubOpts,
	Subscription,
	SubscriptionOptions,
	RequestOptions,
	Status,
	PublishOptions
} from '@nats-io/nats-core';
