import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsElasticloadbalancingv2 implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Elasticloadbalancingv2',
		name: 'N8nDevAmazonawsElasticloadbalancingv2',
		icon: { light: 'file:./amazonaws-elasticloadbalancingv2.png', dark: 'file:./amazonaws-elasticloadbalancingv2.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Distributes traffic across targets like EC2 instances to increase application availability.',
		defaults: { name: 'Amazonaws Elasticloadbalancingv2' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsElasticloadbalancingv2Api',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
