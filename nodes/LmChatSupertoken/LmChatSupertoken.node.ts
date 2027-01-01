import type { INodeType, INodeTypeDescription, ISupplyDataFunctions } from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';
import { supplyModel } from '@n8n/ai-node-sdk';

type ModelOptions = {
	temperature?: number;
	maxTokens?: number;
};

export class LmChatSupertoken implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'SUPERTOKEN Chat Model',
		name: 'lmChatSupertoken',
		icon: { light: 'file:../../icons/supertoken.svg', dark: 'file:../../icons/supertoken.dark.svg' },
		group: ['transform'],
		version: [1],
		subtitle: '={{$parameter["model"]}}',
		description: 'Use SUPERTOKEN chat models via its OpenAI-compatible API',
		defaults: {
			name: 'SUPERTOKEN Chat Model',
		},
		codex: {
			categories: ['AI', 'Development'],
			subcategories: {
				AI: ['Language Models', 'Root Nodes'],
				'Language Models': ['Chat Models (Recommended)'],
			},
			resources: {
				primaryDocumentation: [
					{
						url: 'https://github.com/yanstd888/n8n-nodes-supertoken#readme',
					},
				],
			},
		},
		inputs: [],
		outputs: [NodeConnectionTypes.AiLanguageModel],
		outputNames: ['Model'],
		credentials: [
			{
				name: 'supertokenApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Model',
				name: 'model',
				type: 'string',
				default: 'supertoken/glm-5.3-flash',
				required: true,
				description: 'The model to use, for example supertoken/glm-5.3-flash. See the SUPERTOKEN website for the current model catalog.',
			},
			{
				displayName: 'Options',
				name: 'options',
				placeholder: 'Add Option',
				description: 'Additional options to add',
				type: 'collection',
				default: {},
				options: [
					{
						displayName: 'Sampling Temperature',
						name: 'temperature',
						default: 0.7,
						typeOptions: { maxValue: 2, minValue: 0, numberPrecision: 1 },
						description:
							'Controls randomness: Lowering results in less random completions. As the temperature approaches zero, the model will become deterministic and repetitive.',
						type: 'number',
					},
					{
						displayName: 'Maximum Number of Tokens',
						name: 'maxTokens',
						default: -1,
						typeOptions: { minValue: -1 },
						description: 'The maximum number of tokens to generate in the response. -1 leaves it unset.',
						type: 'number',
					},
				],
			},
		],
	};

	async supplyData(this: ISupplyDataFunctions, itemIndex: number) {
		const credentials = await this.getCredentials('supertokenApi');
		const modelName = this.getNodeParameter('model', itemIndex) as string;
		const options = this.getNodeParameter('options', itemIndex, {}) as ModelOptions;

		return supplyModel(this, {
			type: 'openai',
			baseUrl: (credentials.baseUrl as string) || 'https://api.supertoken.id/v1',
			apiKey: credentials.apiKey as string,
			model: modelName,
			temperature: options.temperature,
			maxTokens: options.maxTokens === -1 ? undefined : options.maxTokens,
		});
	}
}
