import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class Supertoken implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'SUPERTOKEN',
		name: 'supertoken',
		icon: { light: 'file:../../icons/supertoken.svg', dark: 'file:../../icons/supertoken.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Message a SUPERTOKEN chat model or list available models',
		defaults: {
			name: 'SUPERTOKEN',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'supertokenApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials.baseUrl}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Chat',
						value: 'chat',
					},
					{
						name: 'Model',
						value: 'model',
					},
				],
				default: 'chat',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['chat'],
					},
				},
				options: [
					{
						name: 'Message a Model',
						value: 'message',
						action: 'Message a model',
						description: 'Send chat messages and get a completion',
						routing: {
							request: {
								method: 'POST',
								url: '/chat/completions',
							},
						},
					},
				],
				default: 'message',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['model'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get many models',
						description: 'List the models available to your API key',
						routing: {
							request: {
								method: 'GET',
								url: '/models',
							},
						},
					},
				],
				default: 'getAll',
			},
			{
				displayName: 'Model',
				name: 'model',
				type: 'string',
				default: 'supertoken/glm-5.3-flash',
				required: true,
				displayOptions: {
					show: {
						resource: ['chat'],
						operation: ['message'],
					},
				},
				description: 'The model to use, for example supertoken/glm-5.3-flash. See the SUPERTOKEN website for the current model catalog.',
				routing: {
					send: {
						type: 'body',
						property: 'model',
					},
				},
			},
			{
				displayName: 'Messages',
				name: 'messages',
				type: 'json',
				default: '[{"role":"user","content":"Hello!"}]',
				required: true,
				displayOptions: {
					show: {
						resource: ['chat'],
						operation: ['message'],
					},
				},
				description: 'Chat messages as a JSON array of role/content objects, in OpenAI chat format',
				routing: {
					send: {
						type: 'body',
						property: 'messages',
					},
				},
			},
			{
				displayName: 'Options',
				name: 'options',
				placeholder: 'Add Option',
				description: 'Additional options to add',
				type: 'collection',
				default: {},
				displayOptions: {
					show: {
						resource: ['chat'],
						operation: ['message'],
					},
				},
				options: [
					{
						displayName: 'Sampling Temperature',
						name: 'temperature',
						default: 0.7,
						typeOptions: { maxValue: 2, minValue: 0, numberPrecision: 1 },
						description:
							'Controls randomness: Lowering results in less random completions. As the temperature approaches zero, the model will become deterministic and repetitive.',
						type: 'number',
						routing: {
							send: {
								type: 'body',
								property: 'temperature',
							},
						},
					},
					{
						displayName: 'Maximum Number of Tokens',
						name: 'maxTokens',
						default: 1024,
						typeOptions: { minValue: 1 },
						description: 'The maximum number of tokens to generate in the response',
						type: 'number',
						routing: {
							send: {
								type: 'body',
								property: 'max_tokens',
							},
						},
					},
				],
			},
		],
	};
}
