import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Networkconnectivity Projects Locations Spokes Delete",
					"value": "Networkconnectivity Projects Locations Spokes Delete",
					"action": "Networkconnectivity Projects Locations Spokes Delete",
					"description": "Deletes a Network Connectivity Center spoke.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Spokes Get",
					"value": "Networkconnectivity Projects Locations Spokes Get",
					"action": "Networkconnectivity Projects Locations Spokes Get",
					"description": "Gets details about a Network Connectivity Center spoke.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Spokes Patch",
					"value": "Networkconnectivity Projects Locations Spokes Patch",
					"action": "Networkconnectivity Projects Locations Spokes Patch",
					"description": "Updates the parameters of a Network Connectivity Center spoke.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations List",
					"value": "Networkconnectivity Projects Locations List",
					"action": "Networkconnectivity Projects Locations List",
					"description": "Lists information about the supported locations for this service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/locations"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Operations List",
					"value": "Networkconnectivity Projects Locations Operations List",
					"action": "Networkconnectivity Projects Locations Operations List",
					"description": "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/operations"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Operations Cancel",
					"value": "Networkconnectivity Projects Locations Operations Cancel",
					"action": "Networkconnectivity Projects Locations Operations Cancel",
					"description": "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:cancel"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Global Hubs List",
					"value": "Networkconnectivity Projects Locations Global Hubs List",
					"action": "Networkconnectivity Projects Locations Global Hubs List",
					"description": "Lists the Network Connectivity Center hubs associated with a given project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/hubs"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Global Hubs Create",
					"value": "Networkconnectivity Projects Locations Global Hubs Create",
					"action": "Networkconnectivity Projects Locations Global Hubs Create",
					"description": "Creates a new Network Connectivity Center hub in the specified project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/hubs"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Internal Ranges List",
					"value": "Networkconnectivity Projects Locations Internal Ranges List",
					"action": "Networkconnectivity Projects Locations Internal Ranges List",
					"description": "Lists internal ranges in a given project and location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/internalRanges"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Internal Ranges Create",
					"value": "Networkconnectivity Projects Locations Internal Ranges Create",
					"action": "Networkconnectivity Projects Locations Internal Ranges Create",
					"description": "Creates a new internal range in a given project and location.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/internalRanges"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Spokes List",
					"value": "Networkconnectivity Projects Locations Spokes List",
					"action": "Networkconnectivity Projects Locations Spokes List",
					"description": "Lists the Network Connectivity Center spokes in a specified project and location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/spokes"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Spokes Create",
					"value": "Networkconnectivity Projects Locations Spokes Create",
					"action": "Networkconnectivity Projects Locations Spokes Create",
					"description": "Creates a Network Connectivity Center spoke.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/spokes"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Spokes Get Iam Policy",
					"value": "Networkconnectivity Projects Locations Spokes Get Iam Policy",
					"action": "Networkconnectivity Projects Locations Spokes Get Iam Policy",
					"description": "Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"resource\"]}}:getIamPolicy"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Spokes Set Iam Policy",
					"value": "Networkconnectivity Projects Locations Spokes Set Iam Policy",
					"action": "Networkconnectivity Projects Locations Spokes Set Iam Policy",
					"description": "Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"resource\"]}}:setIamPolicy"
						}
					}
				},
				{
					"name": "Networkconnectivity Projects Locations Spokes Test Iam Permissions",
					"value": "Networkconnectivity Projects Locations Spokes Test Iam Permissions",
					"action": "Networkconnectivity Projects Locations Spokes Test Iam Permissions",
					"description": "Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may \"fail open\" without warning.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"resource\"]}}:testIamPermissions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the spoke to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Delete"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "Optional. A unique request ID (optional). If you specify this ID, you can use it in cases when you need to retry your request. When you need to retry, this ID lets the server know that it can ignore the request if it has already been completed. The server guarantees that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check to see whether the original operation was received. If it was, the server ignores the second request. This behavior prevents clients from mistakenly creating duplicate commitments. The request ID must be a valid UUID, with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the spoke resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Immutable. The name of the spoke. Spoke names must be unique. They use the following form: `projects/{project_number}/locations/{region}/spokes/{spoke_id}`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "Optional. A unique request ID (optional). If you specify this ID, you can use it in cases when you need to retry your request. When you need to retry, this ID lets the server know that it can ignore the request if it has already been completed. The server guarantees that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check to see whether the original operation was received. If it was, the server ignores the second request. This behavior prevents clients from mistakenly creating duplicate commitments. The request ID must be a valid UUID, with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Optional. In the case of an update to an existing spoke, field mask is used to specify the fields to be overwritten. The fields specified in the update_mask are relative to the resource, not the full request. A field is overwritten if it is in the mask. If the user does not provide a mask, then all fields are overwritten.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the spoke was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional description of the spoke.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Hub",
			"name": "hub",
			"type": "string",
			"default": "",
			"description": "Immutable. The name of the hub that this spoke is attached to.",
			"routing": {
				"send": {
					"property": "hub",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Optional labels in key:value format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Linked Interconnect Attachments",
			"name": "linkedInterconnectAttachments",
			"type": "json",
			"default": "{\n  \"uris\": [\n    null\n  ]\n}",
			"description": "A collection of VLAN attachment resources. These resources should be redundant attachments that all advertise the same prefixes to Google Cloud. Alternatively, in active/passive configurations, all attachments should be capable of advertising the same prefixes.",
			"routing": {
				"send": {
					"property": "linkedInterconnectAttachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Linked Router Appliance Instances",
			"name": "linkedRouterApplianceInstances",
			"type": "json",
			"default": "{\n  \"instances\": [\n    {}\n  ]\n}",
			"description": "A collection of router appliance instances. If you configure multiple router appliance instances to receive data from the same set of sites outside of Google Cloud, we recommend that you associate those instances with the same spoke.",
			"routing": {
				"send": {
					"property": "linkedRouterApplianceInstances",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Linked Vpn Tunnels",
			"name": "linkedVpnTunnels",
			"type": "json",
			"default": "{\n  \"uris\": [\n    null\n  ]\n}",
			"description": "A collection of Cloud VPN tunnel resources. These resources should be redundant HA VPN tunnels that all advertise the same prefixes to Google Cloud. Alternatively, in a passive/active configuration, all tunnels should be capable of advertising the same prefixes.",
			"routing": {
				"send": {
					"property": "linkedVpnTunnels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Immutable. The name of the spoke. Spoke names must be unique. They use the following form: `projects/{project_number}/locations/{region}/spokes/{spoke_id}`",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. The current lifecycle state of this spoke.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "DELETING",
					"value": "DELETING"
				},
				{
					"name": "UPDATING",
					"value": "UPDATING"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Unique ID",
			"name": "uniqueId",
			"type": "string",
			"default": "",
			"description": "Output only. The Google-generated UUID for the spoke. This value is unique across all spoke resources. If a spoke is deleted and another with the same name is created, the new spoke is assigned a different unique_id.",
			"routing": {
				"send": {
					"property": "uniqueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the spoke was last updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/locations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The resource that owns the locations collection, if applicable.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter to narrow down results to a preferred subset. The filtering language accepts strings like `\"displayName=tokyo\"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of results to return. If not set, the service selects a default.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation's parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "The standard list filter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The standard list page size.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The standard list page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to be cancelled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/hubs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent resource's name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression that filters the list of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Sort the results by a certain order.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of results per page to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/hubs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Hub ID",
			"name": "hubId",
			"description": "Required. A unique identifier for the hub.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "hubId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "Optional. A unique request ID (optional). If you specify this ID, you can use it in cases when you need to retry your request. When you need to retry, this ID lets the server know that it can ignore the request if it has already been completed. The server guarantees that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check to see whether the original operation was received. If it was, the server ignores the second request. This behavior prevents clients from mistakenly creating duplicate commitments. The request ID must be a valid UUID, with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the hub was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional description of the hub.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Optional labels in key:value format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Immutable. The name of the hub. Hub names must be unique. They use the following form: `projects/{project_number}/locations/global/hubs/{hub_id}`",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Routing Vpcs",
			"name": "routingVpcs",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The VPC networks associated with this hub's spokes. This field is read-only. Network Connectivity Center automatically populates it based on the set of spokes attached to the hub.",
			"routing": {
				"send": {
					"property": "routingVpcs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. The current lifecycle state of this hub.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "DELETING",
					"value": "DELETING"
				},
				{
					"name": "UPDATING",
					"value": "UPDATING"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Unique ID",
			"name": "uniqueId",
			"type": "string",
			"default": "",
			"description": "Output only. The Google-generated UUID for the hub. This value is unique across all hub resources. If a hub is deleted and another with the same name is created, the new hub is assigned a different unique_id.",
			"routing": {
				"send": {
					"property": "uniqueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the hub was last updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Global Hubs Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/internalRanges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent resource's name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter expression that filters the results listed in the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Sort the results by a certain order.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of results per page that should be returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/internalRanges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent resource's name of the internal range.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Internal Range ID",
			"name": "internalRangeId",
			"description": "Optional. Resource ID (i.e. 'foo' in '[...]/projects/p/locations/l/internalRanges/foo') See https://google.aip.dev/122#resource-id-segments Unique per location.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "internalRangeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Time when the internal range was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of this resource.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Ip Cidr Range",
			"name": "ipCidrRange",
			"type": "string",
			"default": "",
			"description": "The IP range that this internal range defines.",
			"routing": {
				"send": {
					"property": "ipCidrRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "User-defined labels.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Immutable. The name of an internal range. Format: projects/{project}/locations/{location}/internalRanges/{internal_range} See: https://google.aip.dev/122#fields-representing-resource-names",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Network",
			"name": "network",
			"type": "string",
			"default": "",
			"description": "The URL or resource ID of the network in which to reserve the internal range. The network cannot be deleted if there are any reserved internal ranges referring to it. Legacy networks are not supported. This can only be specified for a global internal address. Example: - URL: /compute/v1/projects/{project}/global/networks/{resourceId} - ID: network123",
			"routing": {
				"send": {
					"property": "network",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Overlaps",
			"name": "overlaps",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. Types of resources that are allowed to overlap with the current internal range.",
			"routing": {
				"send": {
					"property": "overlaps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Peering",
			"name": "peering",
			"type": "options",
			"default": "PEERING_UNSPECIFIED",
			"description": "The type of peering set for this internal range.",
			"options": [
				{
					"name": "PEERING UNSPECIFIED",
					"value": "PEERING_UNSPECIFIED"
				},
				{
					"name": "FOR SELF",
					"value": "FOR_SELF"
				},
				{
					"name": "FOR PEER",
					"value": "FOR_PEER"
				},
				{
					"name": "NOT SHARED",
					"value": "NOT_SHARED"
				}
			],
			"routing": {
				"send": {
					"property": "peering",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Prefix Length",
			"name": "prefixLength",
			"type": "number",
			"default": 0,
			"description": "An alternate to ip_cidr_range. Can be set when trying to create a reservation that automatically finds a free range of the given size. If both ip_cidr_range and prefix_length are set, there is an error if the range sizes do not match. Can also be used during updates to change the range size.",
			"routing": {
				"send": {
					"property": "prefixLength",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Target Cidr Range",
			"name": "targetCidrRange",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. Can be set to narrow down or pick a different address space while searching for a free range. If not set, defaults to the \"10.0.0.0/8\" address space. This can be used to search in other rfc-1918 address spaces like \"172.16.0.0/12\" and \"192.168.0.0/16\" or non-rfc-1918 address spaces used in the VPC.",
			"routing": {
				"send": {
					"property": "targetCidrRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Time when the internal range was updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Usage",
			"name": "usage",
			"type": "options",
			"default": "USAGE_UNSPECIFIED",
			"description": "The type of usage set for this InternalRange.",
			"options": [
				{
					"name": "USAGE UNSPECIFIED",
					"value": "USAGE_UNSPECIFIED"
				},
				{
					"name": "FOR VPC",
					"value": "FOR_VPC"
				},
				{
					"name": "EXTERNAL TO VPC",
					"value": "EXTERNAL_TO_VPC"
				}
			],
			"routing": {
				"send": {
					"property": "usage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Output only. The list of resources that refer to this internal range. Resources that use the internal range for their range allocation are referred to as users of the range. Other resources mark themselves as users while doing so by creating a reference to this internal range. Having a user, based on this reference, prevents deletion of the internal range referred to. Can be empty.",
			"routing": {
				"send": {
					"property": "users",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Internal Ranges Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/spokes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression that filters the list of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Sort the results by a certain order.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/spokes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"description": "Optional. A unique request ID (optional). If you specify this ID, you can use it in cases when you need to retry your request. When you need to retry, this ID lets the server know that it can ignore the request if it has already been completed. The server guarantees that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check to see whether the original operation was received. If it was, the server ignores the second request. This behavior prevents clients from mistakenly creating duplicate commitments. The request ID must be a valid UUID, with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Spoke ID",
			"name": "spokeId",
			"description": "Required. Unique id for the spoke to create.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "spokeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the spoke was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional description of the spoke.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Hub",
			"name": "hub",
			"type": "string",
			"default": "",
			"description": "Immutable. The name of the hub that this spoke is attached to.",
			"routing": {
				"send": {
					"property": "hub",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Optional labels in key:value format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Linked Interconnect Attachments",
			"name": "linkedInterconnectAttachments",
			"type": "json",
			"default": "{\n  \"uris\": [\n    null\n  ]\n}",
			"description": "A collection of VLAN attachment resources. These resources should be redundant attachments that all advertise the same prefixes to Google Cloud. Alternatively, in active/passive configurations, all attachments should be capable of advertising the same prefixes.",
			"routing": {
				"send": {
					"property": "linkedInterconnectAttachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Linked Router Appliance Instances",
			"name": "linkedRouterApplianceInstances",
			"type": "json",
			"default": "{\n  \"instances\": [\n    {}\n  ]\n}",
			"description": "A collection of router appliance instances. If you configure multiple router appliance instances to receive data from the same set of sites outside of Google Cloud, we recommend that you associate those instances with the same spoke.",
			"routing": {
				"send": {
					"property": "linkedRouterApplianceInstances",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Linked Vpn Tunnels",
			"name": "linkedVpnTunnels",
			"type": "json",
			"default": "{\n  \"uris\": [\n    null\n  ]\n}",
			"description": "A collection of Cloud VPN tunnel resources. These resources should be redundant HA VPN tunnels that all advertise the same prefixes to Google Cloud. Alternatively, in a passive/active configuration, all tunnels should be capable of advertising the same prefixes.",
			"routing": {
				"send": {
					"property": "linkedVpnTunnels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Immutable. The name of the spoke. Spoke names must be unique. They use the following form: `projects/{project_number}/locations/{region}/spokes/{spoke_id}`",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. The current lifecycle state of this spoke.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "DELETING",
					"value": "DELETING"
				},
				{
					"name": "UPDATING",
					"value": "UPDATING"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Unique ID",
			"name": "uniqueId",
			"type": "string",
			"default": "",
			"description": "Output only. The Google-generated UUID for the spoke. This value is unique across all spoke resources. If a spoke is deleted and another with the same name is created, the new spoke is assigned a different unique_id.",
			"routing": {
				"send": {
					"property": "uniqueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the spoke was last updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{resource}:getIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Options Requested Policy Version",
			"name": "options-requestedPolicyVersion",
			"description": "Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "options.requestedPolicyVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{resource}:setIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being specified. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{\n  \"auditConfigs\": [\n    {\n      \"auditLogConfigs\": [\n        {\n          \"exemptedMembers\": [\n            null\n          ]\n        }\n      ]\n    }\n  ],\n  \"bindings\": [\n    {\n      \"condition\": {},\n      \"members\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { \"bindings\": [ { \"role\": \"roles/resourcemanager.organizationAdmin\", \"members\": [ \"user:mike@example.com\", \"group:admins@example.com\", \"domain:google.com\", \"serviceAccount:my-project-id@appspot.gserviceaccount.com\" ] }, { \"role\": \"roles/resourcemanager.organizationViewer\", \"members\": [ \"user:eve@example.com\" ], \"condition\": { \"title\": \"expirable access\", \"description\": \"Does not grant access after Sep 2020\", \"expression\": \"request.time < timestamp('2020-10-01T00:00:00.000Z')\", } } ], \"etag\": \"BwWWja0YfJA=\", \"version\": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp('2020-10-01T00:00:00.000Z') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"type": "string",
			"default": "",
			"description": "OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: \"bindings, etag\"`",
			"routing": {
				"send": {
					"property": "updateMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{resource}:testIamPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Networkconnectivity Projects Locations Spokes Test Iam Permissions"
					]
				}
			}
		},
];
