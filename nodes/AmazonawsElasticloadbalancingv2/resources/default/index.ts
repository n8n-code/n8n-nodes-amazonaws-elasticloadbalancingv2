import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Add Listener Certificates",
					"value": "GET Add Listener Certificates",
					"action": "GET Add Listener Certificates",
					"description": "<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html\">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html\">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=AddListenerCertificates"
						}
					}
				},
				{
					"name": "POST Add Listener Certificates",
					"value": "POST Add Listener Certificates",
					"action": "POST Add Listener Certificates",
					"description": "<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html\">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html\">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=AddListenerCertificates"
						}
					}
				},
				{
					"name": "GET Add Tags",
					"value": "GET Add Tags",
					"action": "GET Add Tags",
					"description": "<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=AddTags"
						}
					}
				},
				{
					"name": "POST Add Tags",
					"value": "POST Add Tags",
					"action": "POST Add Tags",
					"description": "<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=AddTags"
						}
					}
				},
				{
					"name": "GET Create Listener",
					"value": "GET Create Listener",
					"action": "GET Create Listener",
					"description": "<p>Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html\">Listeners for your Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html\">Listeners for your Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-listeners.html\">Listeners for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateListener"
						}
					}
				},
				{
					"name": "POST Create Listener",
					"value": "POST Create Listener",
					"action": "POST Create Listener",
					"description": "<p>Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html\">Listeners for your Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html\">Listeners for your Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-listeners.html\">Listeners for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateListener"
						}
					}
				},
				{
					"name": "GET Create Load Balancer",
					"value": "GET Create Load Balancer",
					"action": "GET Create Load Balancer",
					"description": "<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html\">Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html\">Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html\">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateLoadBalancer"
						}
					}
				},
				{
					"name": "POST Create Load Balancer",
					"value": "POST Create Load Balancer",
					"action": "POST Create Load Balancer",
					"description": "<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html\">Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html\">Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html\">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateLoadBalancer"
						}
					}
				},
				{
					"name": "GET Create Rule",
					"value": "GET Create Rule",
					"action": "GET Create Rule",
					"description": "<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules\">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateRule"
						}
					}
				},
				{
					"name": "POST Create Rule",
					"value": "POST Create Rule",
					"action": "POST Create Rule",
					"description": "<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules\">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateRule"
						}
					}
				},
				{
					"name": "GET Create Target Group",
					"value": "GET Create Target Group",
					"action": "GET Create Target Group",
					"description": "<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html\">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html\">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html\">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateTargetGroup"
						}
					}
				},
				{
					"name": "POST Create Target Group",
					"value": "POST Create Target Group",
					"action": "POST Create Target Group",
					"description": "<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html\">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html\">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html\">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateTargetGroup"
						}
					}
				},
				{
					"name": "GET Delete Listener",
					"value": "GET Delete Listener",
					"action": "GET Delete Listener",
					"description": "<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteListener"
						}
					}
				},
				{
					"name": "POST Delete Listener",
					"value": "POST Delete Listener",
					"action": "POST Delete Listener",
					"description": "<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteListener"
						}
					}
				},
				{
					"name": "GET Delete Load Balancer",
					"value": "GET Delete Load Balancer",
					"action": "GET Delete Load Balancer",
					"description": "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteLoadBalancer"
						}
					}
				},
				{
					"name": "POST Delete Load Balancer",
					"value": "POST Delete Load Balancer",
					"action": "POST Delete Load Balancer",
					"description": "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteLoadBalancer"
						}
					}
				},
				{
					"name": "GET Delete Rule",
					"value": "GET Delete Rule",
					"action": "GET Delete Rule",
					"description": "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteRule"
						}
					}
				},
				{
					"name": "POST Delete Rule",
					"value": "POST Delete Rule",
					"action": "POST Delete Rule",
					"description": "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteRule"
						}
					}
				},
				{
					"name": "GET Delete Target Group",
					"value": "GET Delete Target Group",
					"action": "GET Delete Target Group",
					"description": "<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteTargetGroup"
						}
					}
				},
				{
					"name": "POST Delete Target Group",
					"value": "POST Delete Target Group",
					"action": "POST Delete Target Group",
					"description": "<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteTargetGroup"
						}
					}
				},
				{
					"name": "GET Deregister Targets",
					"value": "GET Deregister Targets",
					"action": "GET Deregister Targets",
					"description": "Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeregisterTargets"
						}
					}
				},
				{
					"name": "POST Deregister Targets",
					"value": "POST Deregister Targets",
					"action": "POST Deregister Targets",
					"description": "Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeregisterTargets"
						}
					}
				},
				{
					"name": "GET Describe Account Limits",
					"value": "GET Describe Account Limits",
					"action": "GET Describe Account Limits",
					"description": "<p>Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-limits.html\">Quotas for your Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-limits.html\">Quotas for your Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/quotas-limits.html\">Quotas for your Gateway Load Balancers</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeAccountLimits"
						}
					}
				},
				{
					"name": "POST Describe Account Limits",
					"value": "POST Describe Account Limits",
					"action": "POST Describe Account Limits",
					"description": "<p>Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-limits.html\">Quotas for your Application Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-limits.html\">Quotas for your Network Load Balancers</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/quotas-limits.html\">Quotas for your Gateway Load Balancers</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeAccountLimits"
						}
					}
				},
				{
					"name": "GET Describe Listener Certificates",
					"value": "GET Describe Listener Certificates",
					"action": "GET Describe Listener Certificates",
					"description": "<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates\">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate\">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeListenerCertificates"
						}
					}
				},
				{
					"name": "POST Describe Listener Certificates",
					"value": "POST Describe Listener Certificates",
					"action": "POST Describe Listener Certificates",
					"description": "<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates\">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate\">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeListenerCertificates"
						}
					}
				},
				{
					"name": "GET Describe Listeners",
					"value": "GET Describe Listeners",
					"action": "GET Describe Listeners",
					"description": "Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeListeners"
						}
					}
				},
				{
					"name": "POST Describe Listeners",
					"value": "POST Describe Listeners",
					"action": "POST Describe Listeners",
					"description": "Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeListeners"
						}
					}
				},
				{
					"name": "GET Describe Load Balancer Attributes",
					"value": "GET Describe Load Balancer Attributes",
					"action": "GET Describe Load Balancer Attributes",
					"description": "<p>Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-attributes\">Load balancer attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html#load-balancer-attributes\">Load balancer attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html#load-balancer-attributes\">Load balancer attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeLoadBalancerAttributes"
						}
					}
				},
				{
					"name": "POST Describe Load Balancer Attributes",
					"value": "POST Describe Load Balancer Attributes",
					"action": "POST Describe Load Balancer Attributes",
					"description": "<p>Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#load-balancer-attributes\">Load balancer attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html#load-balancer-attributes\">Load balancer attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html#load-balancer-attributes\">Load balancer attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeLoadBalancerAttributes"
						}
					}
				},
				{
					"name": "GET Describe Load Balancers",
					"value": "GET Describe Load Balancers",
					"action": "GET Describe Load Balancers",
					"description": "Describes the specified load balancers or all of your load balancers.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeLoadBalancers"
						}
					}
				},
				{
					"name": "POST Describe Load Balancers",
					"value": "POST Describe Load Balancers",
					"action": "POST Describe Load Balancers",
					"description": "Describes the specified load balancers or all of your load balancers.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeLoadBalancers"
						}
					}
				},
				{
					"name": "GET Describe Rules",
					"value": "GET Describe Rules",
					"action": "GET Describe Rules",
					"description": "Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeRules"
						}
					}
				},
				{
					"name": "POST Describe Rules",
					"value": "POST Describe Rules",
					"action": "POST Describe Rules",
					"description": "Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeRules"
						}
					}
				},
				{
					"name": "GET Describe SSL Policies",
					"value": "GET Describe SSL Policies",
					"action": "GET Describe SSL Policies",
					"description": "<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeSSLPolicies"
						}
					}
				},
				{
					"name": "POST Describe SSL Policies",
					"value": "POST Describe SSL Policies",
					"action": "POST Describe SSL Policies",
					"description": "<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeSSLPolicies"
						}
					}
				},
				{
					"name": "GET Describe Tags",
					"value": "GET Describe Tags",
					"action": "GET Describe Tags",
					"description": "Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeTags"
						}
					}
				},
				{
					"name": "POST Describe Tags",
					"value": "POST Describe Tags",
					"action": "POST Describe Tags",
					"description": "Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeTags"
						}
					}
				},
				{
					"name": "GET Describe Target Group Attributes",
					"value": "GET Describe Target Group Attributes",
					"action": "GET Describe Target Group Attributes",
					"description": "<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes\">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes\">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes\">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeTargetGroupAttributes"
						}
					}
				},
				{
					"name": "POST Describe Target Group Attributes",
					"value": "POST Describe Target Group Attributes",
					"action": "POST Describe Target Group Attributes",
					"description": "<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes\">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes\">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes\">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeTargetGroupAttributes"
						}
					}
				},
				{
					"name": "GET Describe Target Groups",
					"value": "GET Describe Target Groups",
					"action": "GET Describe Target Groups",
					"description": "Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeTargetGroups"
						}
					}
				},
				{
					"name": "POST Describe Target Groups",
					"value": "POST Describe Target Groups",
					"action": "POST Describe Target Groups",
					"description": "Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeTargetGroups"
						}
					}
				},
				{
					"name": "GET Describe Target Health",
					"value": "GET Describe Target Health",
					"action": "GET Describe Target Health",
					"description": "Describes the health of the specified targets or all of your targets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeTargetHealth"
						}
					}
				},
				{
					"name": "POST Describe Target Health",
					"value": "POST Describe Target Health",
					"action": "POST Describe Target Health",
					"description": "Describes the health of the specified targets or all of your targets.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeTargetHealth"
						}
					}
				},
				{
					"name": "GET Modify Listener",
					"value": "GET Modify Listener",
					"action": "GET Modify Listener",
					"description": "<p>Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged.</p> <p>Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyListener"
						}
					}
				},
				{
					"name": "POST Modify Listener",
					"value": "POST Modify Listener",
					"action": "POST Modify Listener",
					"description": "<p>Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged.</p> <p>Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyListener"
						}
					}
				},
				{
					"name": "GET Modify Load Balancer Attributes",
					"value": "GET Modify Load Balancer Attributes",
					"action": "GET Modify Load Balancer Attributes",
					"description": "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyLoadBalancerAttributes"
						}
					}
				},
				{
					"name": "POST Modify Load Balancer Attributes",
					"value": "POST Modify Load Balancer Attributes",
					"action": "POST Modify Load Balancer Attributes",
					"description": "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyLoadBalancerAttributes"
						}
					}
				},
				{
					"name": "GET Modify Rule",
					"value": "GET Modify Rule",
					"action": "GET Modify Rule",
					"description": "<p>Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyRule"
						}
					}
				},
				{
					"name": "POST Modify Rule",
					"value": "POST Modify Rule",
					"action": "POST Modify Rule",
					"description": "<p>Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyRule"
						}
					}
				},
				{
					"name": "GET Modify Target Group",
					"value": "GET Modify Target Group",
					"action": "GET Modify Target Group",
					"description": "Modifies the health checks used when evaluating the health state of the targets in the specified target group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyTargetGroup"
						}
					}
				},
				{
					"name": "POST Modify Target Group",
					"value": "POST Modify Target Group",
					"action": "POST Modify Target Group",
					"description": "Modifies the health checks used when evaluating the health state of the targets in the specified target group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyTargetGroup"
						}
					}
				},
				{
					"name": "GET Modify Target Group Attributes",
					"value": "GET Modify Target Group Attributes",
					"action": "GET Modify Target Group Attributes",
					"description": "Modifies the specified attributes of the specified target group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyTargetGroupAttributes"
						}
					}
				},
				{
					"name": "POST Modify Target Group Attributes",
					"value": "POST Modify Target Group Attributes",
					"action": "POST Modify Target Group Attributes",
					"description": "Modifies the specified attributes of the specified target group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyTargetGroupAttributes"
						}
					}
				},
				{
					"name": "GET Register Targets",
					"value": "GET Register Targets",
					"action": "GET Register Targets",
					"description": "<p>Registers the specified targets with the specified target group.</p> <p>If the target is an EC2 instance, it must be in the <code>running</code> state when you register it.</p> <p>By default, the load balancer routes requests to registered targets using the protocol and port for the target group. Alternatively, you can override the port for a target when you register it. You can register each EC2 instance or IP address with the same target group multiple times using different ports.</p> <p>With a Network Load Balancer, you cannot register instances by instance ID if they have the following instance types: C1, CC1, CC2, CG1, CG2, CR1, CS1, G1, G2, HI1, HS1, M1, M2, M3, and T1. You can register instances of these types by IP address.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RegisterTargets"
						}
					}
				},
				{
					"name": "POST Register Targets",
					"value": "POST Register Targets",
					"action": "POST Register Targets",
					"description": "<p>Registers the specified targets with the specified target group.</p> <p>If the target is an EC2 instance, it must be in the <code>running</code> state when you register it.</p> <p>By default, the load balancer routes requests to registered targets using the protocol and port for the target group. Alternatively, you can override the port for a target when you register it. You can register each EC2 instance or IP address with the same target group multiple times using different ports.</p> <p>With a Network Load Balancer, you cannot register instances by instance ID if they have the following instance types: C1, CC1, CC2, CG1, CG2, CR1, CS1, G1, G2, HI1, HS1, M1, M2, M3, and T1. You can register instances of these types by IP address.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RegisterTargets"
						}
					}
				},
				{
					"name": "GET Remove Listener Certificates",
					"value": "GET Remove Listener Certificates",
					"action": "GET Remove Listener Certificates",
					"description": "Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RemoveListenerCertificates"
						}
					}
				},
				{
					"name": "POST Remove Listener Certificates",
					"value": "POST Remove Listener Certificates",
					"action": "POST Remove Listener Certificates",
					"description": "Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RemoveListenerCertificates"
						}
					}
				},
				{
					"name": "GET Remove Tags",
					"value": "GET Remove Tags",
					"action": "GET Remove Tags",
					"description": "Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RemoveTags"
						}
					}
				},
				{
					"name": "POST Remove Tags",
					"value": "POST Remove Tags",
					"action": "POST Remove Tags",
					"description": "Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RemoveTags"
						}
					}
				},
				{
					"name": "GET Set Ip Address Type",
					"value": "GET Set Ip Address Type",
					"action": "GET Set Ip Address Type",
					"description": "Sets the type of IP addresses used by the subnets of the specified load balancer.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetIpAddressType"
						}
					}
				},
				{
					"name": "POST Set Ip Address Type",
					"value": "POST Set Ip Address Type",
					"action": "POST Set Ip Address Type",
					"description": "Sets the type of IP addresses used by the subnets of the specified load balancer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetIpAddressType"
						}
					}
				},
				{
					"name": "GET Set Rule Priorities",
					"value": "GET Set Rule Priorities",
					"action": "GET Set Rule Priorities",
					"description": "<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetRulePriorities"
						}
					}
				},
				{
					"name": "POST Set Rule Priorities",
					"value": "POST Set Rule Priorities",
					"action": "POST Set Rule Priorities",
					"description": "<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetRulePriorities"
						}
					}
				},
				{
					"name": "GET Set Security Groups",
					"value": "GET Set Security Groups",
					"action": "GET Set Security Groups",
					"description": "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetSecurityGroups"
						}
					}
				},
				{
					"name": "POST Set Security Groups",
					"value": "POST Set Security Groups",
					"action": "POST Set Security Groups",
					"description": "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetSecurityGroups"
						}
					}
				},
				{
					"name": "GET Set Subnets",
					"value": "GET Set Subnets",
					"action": "GET Set Subnets",
					"description": "<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetSubnets"
						}
					}
				},
				{
					"name": "POST Set Subnets",
					"value": "POST Set Subnets",
					"action": "POST Set Subnets",
					"description": "<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetSubnets"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /#Action=AddListenerCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Listener Arn",
			"name": "ListenerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the listener.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Certificates",
			"name": "Certificates",
			"required": true,
			"description": "The certificate to add. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.",
			"default": "[\n  {\n    \"IsDefault\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Certificates",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddListenerCertificates",
			"type": "options",
			"options": [
				{
					"name": "Add Listener Certificates",
					"value": "AddListenerCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddListenerCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddListenerCertificates",
			"type": "options",
			"options": [
				{
					"name": "Add Listener Certificates",
					"value": "AddListenerCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddListenerCertificates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=AddTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Resource Arns",
			"name": "ResourceArns",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceArns",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"required": true,
			"description": "The tags.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddTags",
			"type": "options",
			"options": [
				{
					"name": "Add Tags",
					"value": "AddTags"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddTags",
			"type": "options",
			"options": [
				{
					"name": "Add Tags",
					"value": "AddTags"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddTags<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateListener",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "Protocol",
			"description": "The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.",
			"default": "HTTP",
			"type": "options",
			"options": [
				{
					"name": "HTTP",
					"value": "HTTP"
				},
				{
					"name": "HTTPS",
					"value": "HTTPS"
				},
				{
					"name": "TCP",
					"value": "TCP"
				},
				{
					"name": "TLS",
					"value": "TLS"
				},
				{
					"name": "UDP",
					"value": "UDP"
				},
				{
					"name": "TCP UDP",
					"value": "TCP_UDP"
				},
				{
					"name": "GENEVE",
					"value": "GENEVE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Protocol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"description": "The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "SSL Policy",
			"name": "SslPolicy",
			"description": "<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Application Load Balancers Guide</i> and <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SslPolicy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Certificates",
			"name": "Certificates",
			"description": "[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.",
			"default": "[\n  {\n    \"IsDefault\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Certificates",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Default Actions",
			"name": "DefaultActions",
			"required": true,
			"description": "The actions for the default rule.",
			"default": "[\n  {\n    \"TargetGroupArn\": {},\n    \"AuthenticateOidcConfig\": {},\n    \"AuthenticateCognitoConfig\": {},\n    \"Order\": {},\n    \"RedirectConfig\": {},\n    \"FixedResponseConfig\": {},\n    \"ForwardConfig\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "DefaultActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Alpn Policy",
			"name": "AlpnPolicy",
			"description": "<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies\">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlpnPolicy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to assign to the listener.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateListener",
			"type": "options",
			"options": [
				{
					"name": "Create Listener",
					"value": "CreateListener"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Listener"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateListener",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateListener",
			"type": "options",
			"options": [
				{
					"name": "Create Listener",
					"value": "CreateListener"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Listener"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateListener<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Listener"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Listener"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "<p>The name of the load balancer.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, must not begin or end with a hyphen, and must not begin with \"internal-\".</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Subnets",
			"name": "Subnets",
			"description": "<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both. To specify an Elastic IP address, specify subnet mappings instead of subnets.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Subnets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Subnet Mappings",
			"name": "SubnetMappings",
			"description": "<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p>",
			"default": "[\n  {\n    \"AllocationId\": {},\n    \"PrivateIPv4Address\": {},\n    \"IPv6Address\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubnetMappings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Security Groups",
			"name": "SecurityGroups",
			"description": "[Application Load Balancers] The IDs of the security groups for the load balancer.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SecurityGroups",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Scheme",
			"name": "Scheme",
			"description": "<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p> <p>The default is an Internet-facing load balancer.</p> <p>You cannot specify a scheme for a Gateway Load Balancer.</p>",
			"default": "internet-facing",
			"type": "options",
			"options": [
				{
					"name": "Internet Facing",
					"value": "internet-facing"
				},
				{
					"name": "Internal",
					"value": "internal"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Scheme",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to assign to the load balancer.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "The type of load balancer. The default is <code>application</code>.",
			"default": "application",
			"type": "options",
			"options": [
				{
					"name": "Application",
					"value": "application"
				},
				{
					"name": "Network",
					"value": "network"
				},
				{
					"name": "Gateway",
					"value": "gateway"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "IpAddressType",
			"description": "The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). ",
			"default": "ipv4",
			"type": "options",
			"options": [
				{
					"name": "Ipv 4",
					"value": "ipv4"
				},
				{
					"name": "Dualstack",
					"value": "dualstack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "IpAddressType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Customer Owned Ipv 4 Pool",
			"name": "CustomerOwnedIpv4Pool",
			"description": "[Application Load Balancers on Outposts] The ID of the customer-owned address pool (CoIP pool).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CustomerOwnedIpv4Pool",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Create Load Balancer",
					"value": "CreateLoadBalancer"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Create Load Balancer",
					"value": "CreateLoadBalancer"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateLoadBalancer<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Listener Arn",
			"name": "ListenerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the listener.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Conditions",
			"name": "Conditions",
			"required": true,
			"description": "The conditions.",
			"default": "[\n  {\n    \"Values\": {},\n    \"HostHeaderConfig\": {},\n    \"PathPatternConfig\": {},\n    \"HttpHeaderConfig\": {},\n    \"QueryStringConfig\": {},\n    \"HttpRequestMethodConfig\": {},\n    \"SourceIpConfig\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Conditions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Priority",
			"name": "Priority",
			"required": true,
			"description": "The rule priority. A listener can't have multiple rules with the same priority.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Priority",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Actions",
			"name": "Actions",
			"required": true,
			"description": "The actions.",
			"default": "[\n  {\n    \"TargetGroupArn\": {},\n    \"AuthenticateOidcConfig\": {},\n    \"AuthenticateCognitoConfig\": {},\n    \"Order\": {},\n    \"RedirectConfig\": {},\n    \"FixedResponseConfig\": {},\n    \"ForwardConfig\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Actions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to assign to the rule.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateRule",
			"type": "options",
			"options": [
				{
					"name": "Create Rule",
					"value": "CreateRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateRule",
			"type": "options",
			"options": [
				{
					"name": "Create Rule",
					"value": "CreateRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateRule<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateTargetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "<p>The name of the target group.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not begin or end with a hyphen.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "Protocol",
			"description": "The protocol to use for routing traffic to the targets. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, or TCP_UDP. For Gateway Load Balancers, the supported protocol is GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. If the target is a Lambda function, this parameter does not apply.",
			"default": "HTTP",
			"type": "options",
			"options": [
				{
					"name": "HTTP",
					"value": "HTTP"
				},
				{
					"name": "HTTPS",
					"value": "HTTPS"
				},
				{
					"name": "TCP",
					"value": "TCP"
				},
				{
					"name": "TLS",
					"value": "TLS"
				},
				{
					"name": "UDP",
					"value": "UDP"
				},
				{
					"name": "TCP UDP",
					"value": "TCP_UDP"
				},
				{
					"name": "GENEVE",
					"value": "GENEVE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Protocol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Protocol Version",
			"name": "ProtocolVersion",
			"description": "[HTTP/HTTPS protocol] The protocol version. Specify <code>GRPC</code> to send requests to targets using gRPC. Specify <code>HTTP2</code> to send requests to targets using HTTP/2. The default is <code>HTTP1</code>, which sends requests to targets using HTTP/1.1.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ProtocolVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"description": "The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Vpc ID",
			"name": "VpcId",
			"description": "The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply. Otherwise, this parameter is required.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VpcId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Protocol",
			"name": "HealthCheckProtocol",
			"description": "The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.",
			"default": "HTTP",
			"type": "options",
			"options": [
				{
					"name": "HTTP",
					"value": "HTTP"
				},
				{
					"name": "HTTPS",
					"value": "HTTPS"
				},
				{
					"name": "TCP",
					"value": "TCP"
				},
				{
					"name": "TLS",
					"value": "TLS"
				},
				{
					"name": "UDP",
					"value": "UDP"
				},
				{
					"name": "TCP UDP",
					"value": "TCP_UDP"
				},
				{
					"name": "GENEVE",
					"value": "GENEVE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckProtocol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Port",
			"name": "HealthCheckPort",
			"description": "The port the load balancer uses when performing health checks on targets. If the protocol is HTTP, HTTPS, TCP, TLS, UDP, or TCP_UDP, the default is <code>traffic-port</code>, which is the port on which each target receives traffic from the load balancer. If the protocol is GENEVE, the default is port 80.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckPort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Enabled",
			"name": "HealthCheckEnabled",
			"description": "Indicates whether health checks are enabled. If the target type is <code>lambda</code>, health checks are disabled by default but can be enabled. If the target type is <code>instance</code>, <code>ip</code>, or <code>alb</code>, health checks are always enabled and cannot be disabled.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Path",
			"name": "HealthCheckPath",
			"description": "<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckPath",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Interval Seconds",
			"name": "HealthCheckIntervalSeconds",
			"description": "The approximate amount of time, in seconds, between health checks of an individual target. The range is 5-300. If the target group protocol is TCP, TLS, UDP, TCP_UDP, HTTP or HTTPS, the default is 30 seconds. If the target group protocol is GENEVE, the default is 10 seconds. If the target type is <code>lambda</code>, the default is 35 seconds.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckIntervalSeconds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Timeout Seconds",
			"name": "HealthCheckTimeoutSeconds",
			"description": "The amount of time, in seconds, during which no response from a target means a failed health check. The range is 2–120 seconds. For target groups with a protocol of HTTP, the default is 6 seconds. For target groups with a protocol of TCP, TLS or HTTPS, the default is 10 seconds. For target groups with a protocol of GENEVE, the default is 5 seconds. If the target type is <code>lambda</code>, the default is 30 seconds.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckTimeoutSeconds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Healthy Threshold Count",
			"name": "HealthyThresholdCount",
			"description": "The number of consecutive health check successes required before considering a target healthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 5. For target groups with a protocol of GENEVE, the default is 5. If the target type is <code>lambda</code>, the default is 5.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthyThresholdCount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Unhealthy Threshold Count",
			"name": "UnhealthyThresholdCount",
			"description": "The number of consecutive health check failures required before considering a target unhealthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 2. For target groups with a protocol of GENEVE, the default is 2. If the target type is <code>lambda</code>, the default is 5.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "UnhealthyThresholdCount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Matcher",
			"name": "Matcher",
			"description": "[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.",
			"default": "{\n  \"GrpcCode\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Matcher",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Target Type",
			"name": "TargetType",
			"description": "<p>The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.</p> <ul> <li> <p> <code>instance</code> - Register targets by instance ID. This is the default value.</p> </li> <li> <p> <code>ip</code> - Register targets by IP address. You can specify IP addresses from the subnets of the virtual private cloud (VPC) for the target group, the RFC 1918 range (10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16), and the RFC 6598 range (100.64.0.0/10). You can't specify publicly routable IP addresses.</p> </li> <li> <p> <code>lambda</code> - Register a single Lambda function as a target.</p> </li> <li> <p> <code>alb</code> - Register a single Application Load Balancer as a target.</p> </li> </ul>",
			"default": "instance",
			"type": "options",
			"options": [
				{
					"name": "Instance",
					"value": "instance"
				},
				{
					"name": "Ip",
					"value": "ip"
				},
				{
					"name": "Lambda",
					"value": "lambda"
				},
				{
					"name": "Alb",
					"value": "alb"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to assign to the target group.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "IpAddressType",
			"description": "The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.",
			"default": "ipv4",
			"type": "options",
			"options": [
				{
					"name": "Ipv 4",
					"value": "ipv4"
				},
				{
					"name": "Ipv 6",
					"value": "ipv6"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "IpAddressType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateTargetGroup",
			"type": "options",
			"options": [
				{
					"name": "Create Target Group",
					"value": "CreateTargetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateTargetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateTargetGroup",
			"type": "options",
			"options": [
				{
					"name": "Create Target Group",
					"value": "CreateTargetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateTargetGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Target Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteListener",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "Listener Arn",
			"name": "ListenerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the listener.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteListener",
			"type": "options",
			"options": [
				{
					"name": "Delete Listener",
					"value": "DeleteListener"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteListener",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteListener",
			"type": "options",
			"options": [
				{
					"name": "Delete Listener",
					"value": "DeleteListener"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteListener<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Listener"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Delete Load Balancer",
					"value": "DeleteLoadBalancer"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Delete Load Balancer",
					"value": "DeleteLoadBalancer"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteLoadBalancer<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Arn",
			"name": "RuleArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the rule.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteRule",
			"type": "options",
			"options": [
				{
					"name": "Delete Rule",
					"value": "DeleteRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteRule",
			"type": "options",
			"options": [
				{
					"name": "Delete Rule",
					"value": "DeleteRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteRule<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteTargetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arn",
			"name": "TargetGroupArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the target group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteTargetGroup",
			"type": "options",
			"options": [
				{
					"name": "Delete Target Group",
					"value": "DeleteTargetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteTargetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteTargetGroup",
			"type": "options",
			"options": [
				{
					"name": "Delete Target Group",
					"value": "DeleteTargetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteTargetGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Target Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeregisterTargets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arn",
			"name": "TargetGroupArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the target group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Targets",
			"name": "Targets",
			"required": true,
			"description": "The targets. If you specified a port override when you registered a target, you must specify both the target ID and the port when you deregister it.",
			"default": "[\n  {\n    \"Port\": {},\n    \"AvailabilityZone\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Targets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeregisterTargets",
			"type": "options",
			"options": [
				{
					"name": "Deregister Targets",
					"value": "DeregisterTargets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeregisterTargets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeregisterTargets",
			"type": "options",
			"options": [
				{
					"name": "Deregister Targets",
					"value": "DeregisterTargets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeregisterTargets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Targets"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeAccountLimits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "The marker for the next set of results. (You received this marker from a previous call.)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "The maximum number of results to return with this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAccountLimits",
			"type": "options",
			"options": [
				{
					"name": "Describe Account Limits",
					"value": "DescribeAccountLimits"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAccountLimits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAccountLimits",
			"type": "options",
			"options": [
				{
					"name": "Describe Account Limits",
					"value": "DescribeAccountLimits"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAccountLimits<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeListenerCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Listener Arn",
			"name": "ListenerArn",
			"required": true,
			"description": "The Amazon Resource Names (ARN) of the listener.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "The marker for the next set of results. (You received this marker from a previous call.)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "The maximum number of results to return with this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeListenerCertificates",
			"type": "options",
			"options": [
				{
					"name": "Describe Listener Certificates",
					"value": "DescribeListenerCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeListenerCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeListenerCertificates",
			"type": "options",
			"options": [
				{
					"name": "Describe Listener Certificates",
					"value": "DescribeListenerCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeListenerCertificates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeListeners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Listener Arns",
			"name": "ListenerArns",
			"description": "The Amazon Resource Names (ARN) of the listeners.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArns",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "The marker for the next set of results. (You received this marker from a previous call.)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "The maximum number of results to return with this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeListeners",
			"type": "options",
			"options": [
				{
					"name": "Describe Listeners",
					"value": "DescribeListeners"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeListeners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeListeners",
			"type": "options",
			"options": [
				{
					"name": "Describe Listeners",
					"value": "DescribeListeners"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeListeners<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Listeners"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeLoadBalancerAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeLoadBalancerAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe Load Balancer Attributes",
					"value": "DescribeLoadBalancerAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeLoadBalancerAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeLoadBalancerAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe Load Balancer Attributes",
					"value": "DescribeLoadBalancerAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeLoadBalancerAttributes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeLoadBalancers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arns",
			"name": "LoadBalancerArns",
			"description": "The Amazon Resource Names (ARN) of the load balancers. You can specify up to 20 load balancers in a single call.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArns",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"description": "The names of the load balancers.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Names",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "The marker for the next set of results. (You received this marker from a previous call.)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "The maximum number of results to return with this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeLoadBalancers",
			"type": "options",
			"options": [
				{
					"name": "Describe Load Balancers",
					"value": "DescribeLoadBalancers"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeLoadBalancers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeLoadBalancers",
			"type": "options",
			"options": [
				{
					"name": "Describe Load Balancers",
					"value": "DescribeLoadBalancers"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeLoadBalancers<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Listener Arn",
			"name": "ListenerArn",
			"description": "The Amazon Resource Name (ARN) of the listener.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Rule Arns",
			"name": "RuleArns",
			"description": "The Amazon Resource Names (ARN) of the rules.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleArns",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "The marker for the next set of results. (You received this marker from a previous call.)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "The maximum number of results to return with this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeRules",
			"type": "options",
			"options": [
				{
					"name": "Describe Rules",
					"value": "DescribeRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeRules",
			"type": "options",
			"options": [
				{
					"name": "Describe Rules",
					"value": "DescribeRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeSSLPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"description": "The names of the policies.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Names",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "The marker for the next set of results. (You received this marker from a previous call.)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "The maximum number of results to return with this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Type",
			"name": "LoadBalancerType",
			"description": " The type of load balancer. The default lists the SSL policies for all load balancers.",
			"default": "application",
			"type": "options",
			"options": [
				{
					"name": "Application",
					"value": "application"
				},
				{
					"name": "Network",
					"value": "network"
				},
				{
					"name": "Gateway",
					"value": "gateway"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeSSLPolicies",
			"type": "options",
			"options": [
				{
					"name": "Describe SSL Policies",
					"value": "DescribeSSLPolicies"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeSSLPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeSSLPolicies",
			"type": "options",
			"options": [
				{
					"name": "Describe SSL Policies",
					"value": "DescribeSSLPolicies"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeSSLPolicies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe SSL Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Resource Arns",
			"name": "ResourceArns",
			"required": true,
			"description": "The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a single call.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceArns",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTags",
			"type": "options",
			"options": [
				{
					"name": "Describe Tags",
					"value": "DescribeTags"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTags",
			"type": "options",
			"options": [
				{
					"name": "Describe Tags",
					"value": "DescribeTags"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTags<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeTargetGroupAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arn",
			"name": "TargetGroupArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the target group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTargetGroupAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe Target Group Attributes",
					"value": "DescribeTargetGroupAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTargetGroupAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTargetGroupAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe Target Group Attributes",
					"value": "DescribeTargetGroupAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTargetGroupAttributes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeTargetGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arns",
			"name": "TargetGroupArns",
			"description": "The Amazon Resource Names (ARN) of the target groups.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArns",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"description": "The names of the target groups.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Names",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "The marker for the next set of results. (You received this marker from a previous call.)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "The maximum number of results to return with this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTargetGroups",
			"type": "options",
			"options": [
				{
					"name": "Describe Target Groups",
					"value": "DescribeTargetGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTargetGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTargetGroups",
			"type": "options",
			"options": [
				{
					"name": "Describe Target Groups",
					"value": "DescribeTargetGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTargetGroups<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeTargetHealth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arn",
			"name": "TargetGroupArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the target group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Targets",
			"name": "Targets",
			"description": "The targets.",
			"default": "[\n  {\n    \"Port\": {},\n    \"AvailabilityZone\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Targets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTargetHealth",
			"type": "options",
			"options": [
				{
					"name": "Describe Target Health",
					"value": "DescribeTargetHealth"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTargetHealth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTargetHealth",
			"type": "options",
			"options": [
				{
					"name": "Describe Target Health",
					"value": "DescribeTargetHealth"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTargetHealth<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Target Health"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyListener",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Listener Arn",
			"name": "ListenerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the listener.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"description": "The port for connections from clients to the load balancer. You cannot specify a port for a Gateway Load Balancer.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "Protocol",
			"description": "The protocol for connections from clients to the load balancer. Application Load Balancers support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP, and TCP_UDP protocols. You can’t change the protocol to UDP or TCP_UDP if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.",
			"default": "HTTP",
			"type": "options",
			"options": [
				{
					"name": "HTTP",
					"value": "HTTP"
				},
				{
					"name": "HTTPS",
					"value": "HTTPS"
				},
				{
					"name": "TCP",
					"value": "TCP"
				},
				{
					"name": "TLS",
					"value": "TLS"
				},
				{
					"name": "UDP",
					"value": "UDP"
				},
				{
					"name": "TCP UDP",
					"value": "TCP_UDP"
				},
				{
					"name": "GENEVE",
					"value": "GENEVE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Protocol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "SSL Policy",
			"name": "SslPolicy",
			"description": "<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies\">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SslPolicy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Certificates",
			"name": "Certificates",
			"description": "[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.",
			"default": "[\n  {\n    \"IsDefault\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Certificates",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Default Actions",
			"name": "DefaultActions",
			"description": "The actions for the default rule.",
			"default": "[\n  {\n    \"TargetGroupArn\": {},\n    \"AuthenticateOidcConfig\": {},\n    \"AuthenticateCognitoConfig\": {},\n    \"Order\": {},\n    \"RedirectConfig\": {},\n    \"FixedResponseConfig\": {},\n    \"ForwardConfig\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "DefaultActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Alpn Policy",
			"name": "AlpnPolicy",
			"description": "<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies\">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlpnPolicy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyListener",
			"type": "options",
			"options": [
				{
					"name": "Modify Listener",
					"value": "ModifyListener"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyListener",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyListener",
			"type": "options",
			"options": [
				{
					"name": "Modify Listener",
					"value": "ModifyListener"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyListener<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Listener"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyLoadBalancerAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "Attributes",
			"required": true,
			"description": "The load balancer attributes.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Attributes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyLoadBalancerAttributes",
			"type": "options",
			"options": [
				{
					"name": "Modify Load Balancer Attributes",
					"value": "ModifyLoadBalancerAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyLoadBalancerAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyLoadBalancerAttributes",
			"type": "options",
			"options": [
				{
					"name": "Modify Load Balancer Attributes",
					"value": "ModifyLoadBalancerAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyLoadBalancerAttributes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Load Balancer Attributes"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Arn",
			"name": "RuleArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the rule.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Conditions",
			"name": "Conditions",
			"description": "The conditions.",
			"default": "[\n  {\n    \"Values\": {},\n    \"HostHeaderConfig\": {},\n    \"PathPatternConfig\": {},\n    \"HttpHeaderConfig\": {},\n    \"QueryStringConfig\": {},\n    \"HttpRequestMethodConfig\": {},\n    \"SourceIpConfig\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Conditions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Actions",
			"name": "Actions",
			"description": "The actions.",
			"default": "[\n  {\n    \"TargetGroupArn\": {},\n    \"AuthenticateOidcConfig\": {},\n    \"AuthenticateCognitoConfig\": {},\n    \"Order\": {},\n    \"RedirectConfig\": {},\n    \"FixedResponseConfig\": {},\n    \"ForwardConfig\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Actions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyRule",
			"type": "options",
			"options": [
				{
					"name": "Modify Rule",
					"value": "ModifyRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyRule",
			"type": "options",
			"options": [
				{
					"name": "Modify Rule",
					"value": "ModifyRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyRule<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyTargetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arn",
			"name": "TargetGroupArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the target group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Protocol",
			"name": "HealthCheckProtocol",
			"description": "The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. It is supported for health checks only if the protocol of the target group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.",
			"default": "HTTP",
			"type": "options",
			"options": [
				{
					"name": "HTTP",
					"value": "HTTP"
				},
				{
					"name": "HTTPS",
					"value": "HTTPS"
				},
				{
					"name": "TCP",
					"value": "TCP"
				},
				{
					"name": "TLS",
					"value": "TLS"
				},
				{
					"name": "UDP",
					"value": "UDP"
				},
				{
					"name": "TCP UDP",
					"value": "TCP_UDP"
				},
				{
					"name": "GENEVE",
					"value": "GENEVE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckProtocol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Port",
			"name": "HealthCheckPort",
			"description": "The port the load balancer uses when performing health checks on targets.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckPort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Path",
			"name": "HealthCheckPath",
			"description": "<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckPath",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Enabled",
			"name": "HealthCheckEnabled",
			"description": "Indicates whether health checks are enabled.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Interval Seconds",
			"name": "HealthCheckIntervalSeconds",
			"description": "The approximate amount of time, in seconds, between health checks of an individual target.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckIntervalSeconds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Health Check Timeout Seconds",
			"name": "HealthCheckTimeoutSeconds",
			"description": "[HTTP/HTTPS health checks] The amount of time, in seconds, during which no response means a failed health check.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthCheckTimeoutSeconds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Healthy Threshold Count",
			"name": "HealthyThresholdCount",
			"description": "The number of consecutive health checks successes required before considering an unhealthy target healthy.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "HealthyThresholdCount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Unhealthy Threshold Count",
			"name": "UnhealthyThresholdCount",
			"description": "The number of consecutive health check failures required before considering the target unhealthy.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "UnhealthyThresholdCount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Matcher",
			"name": "Matcher",
			"description": "[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.",
			"default": "{\n  \"GrpcCode\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Matcher",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyTargetGroup",
			"type": "options",
			"options": [
				{
					"name": "Modify Target Group",
					"value": "ModifyTargetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyTargetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyTargetGroup",
			"type": "options",
			"options": [
				{
					"name": "Modify Target Group",
					"value": "ModifyTargetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyTargetGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyTargetGroupAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arn",
			"name": "TargetGroupArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the target group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "Attributes",
			"required": true,
			"description": "The attributes.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Attributes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyTargetGroupAttributes",
			"type": "options",
			"options": [
				{
					"name": "Modify Target Group Attributes",
					"value": "ModifyTargetGroupAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyTargetGroupAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyTargetGroupAttributes",
			"type": "options",
			"options": [
				{
					"name": "Modify Target Group Attributes",
					"value": "ModifyTargetGroupAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyTargetGroupAttributes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Target Group Attributes"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RegisterTargets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Target Group Arn",
			"name": "TargetGroupArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the target group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetGroupArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Targets",
			"name": "Targets",
			"required": true,
			"description": "The targets.",
			"default": "[\n  {\n    \"Port\": {},\n    \"AvailabilityZone\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Targets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RegisterTargets",
			"type": "options",
			"options": [
				{
					"name": "Register Targets",
					"value": "RegisterTargets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Targets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RegisterTargets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RegisterTargets",
			"type": "options",
			"options": [
				{
					"name": "Register Targets",
					"value": "RegisterTargets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Targets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RegisterTargets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Targets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Targets"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RemoveListenerCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Listener Arn",
			"name": "ListenerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the listener.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListenerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Certificates",
			"name": "Certificates",
			"required": true,
			"description": "The certificate to remove. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.",
			"default": "[\n  {\n    \"IsDefault\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Certificates",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveListenerCertificates",
			"type": "options",
			"options": [
				{
					"name": "Remove Listener Certificates",
					"value": "RemoveListenerCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveListenerCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveListenerCertificates",
			"type": "options",
			"options": [
				{
					"name": "Remove Listener Certificates",
					"value": "RemoveListenerCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveListenerCertificates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Listener Certificates"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RemoveTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Resource Arns",
			"name": "ResourceArns",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceArns",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"required": true,
			"description": "The tag keys for the tags to remove.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "TagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveTags",
			"type": "options",
			"options": [
				{
					"name": "Remove Tags",
					"value": "RemoveTags"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveTags",
			"type": "options",
			"options": [
				{
					"name": "Remove Tags",
					"value": "RemoveTags"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveTags<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetIpAddressType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "IpAddressType",
			"required": true,
			"description": "The IP address type. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener.",
			"default": "ipv4",
			"type": "options",
			"options": [
				{
					"name": "Ipv 4",
					"value": "ipv4"
				},
				{
					"name": "Dualstack",
					"value": "dualstack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "IpAddressType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetIpAddressType",
			"type": "options",
			"options": [
				{
					"name": "Set Ip Address Type",
					"value": "SetIpAddressType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetIpAddressType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetIpAddressType",
			"type": "options",
			"options": [
				{
					"name": "Set Ip Address Type",
					"value": "SetIpAddressType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetIpAddressType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetRulePriorities",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "Rule Priorities",
			"name": "RulePriorities",
			"required": true,
			"description": "The rule priorities.",
			"default": "[\n  {\n    \"Priority\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RulePriorities",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetRulePriorities",
			"type": "options",
			"options": [
				{
					"name": "Set Rule Priorities",
					"value": "SetRulePriorities"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetRulePriorities",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetRulePriorities",
			"type": "options",
			"options": [
				{
					"name": "Set Rule Priorities",
					"value": "SetRulePriorities"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetRulePriorities<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Rule Priorities"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetSecurityGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Security Groups",
			"name": "SecurityGroups",
			"required": true,
			"description": "The IDs of the security groups.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SecurityGroups",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetSecurityGroups",
			"type": "options",
			"options": [
				{
					"name": "Set Security Groups",
					"value": "SetSecurityGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetSecurityGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetSecurityGroups",
			"type": "options",
			"options": [
				{
					"name": "Set Security Groups",
					"value": "SetSecurityGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetSecurityGroups<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Security Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetSubnets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Load Balancer Arn",
			"name": "LoadBalancerArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the load balancer.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoadBalancerArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Subnets",
			"name": "Subnets",
			"description": "<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Subnets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Subnet Mappings",
			"name": "SubnetMappings",
			"description": "<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p>",
			"default": "[\n  {\n    \"AllocationId\": {},\n    \"PrivateIPv4Address\": {},\n    \"IPv6Address\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubnetMappings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "IpAddressType",
			"description": "[Network Load Balancers] The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener. .",
			"default": "ipv4",
			"type": "options",
			"options": [
				{
					"name": "Ipv 4",
					"value": "ipv4"
				},
				{
					"name": "Dualstack",
					"value": "dualstack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "IpAddressType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetSubnets",
			"type": "options",
			"options": [
				{
					"name": "Set Subnets",
					"value": "SetSubnets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetSubnets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetSubnets",
			"type": "options",
			"options": [
				{
					"name": "Set Subnets",
					"value": "SetSubnets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2015-12-01",
			"type": "options",
			"options": [
				{
					"name": "2015 12 01",
					"value": "2015-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetSubnets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Subnets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Subnets"
					]
				}
			}
		},
];
