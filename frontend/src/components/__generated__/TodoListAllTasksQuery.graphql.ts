/**
 * @generated SignedSource<<7f18eb364515ba266770c15a84076133>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type TodoListAllTasksQuery$variables = Record<PropertyKey, never>;
export type TodoListAllTasksQuery$data = {
  readonly allTasks: ReadonlyArray<{
    readonly description: string | null | undefined;
    readonly id: number;
    readonly status: string;
    readonly title: string;
  }>;
};
export type TodoListAllTasksQuery = {
  response: TodoListAllTasksQuery$data;
  variables: TodoListAllTasksQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "alias": null,
    "args": null,
    "concreteType": "TaskItem",
    "kind": "LinkedField",
    "name": "allTasks",
    "plural": true,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "title",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "description",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "status",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "TodoListAllTasksQuery",
    "selections": (v0/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "TodoListAllTasksQuery",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "0a40d6e458aa010524be435a52f06445",
    "id": null,
    "metadata": {},
    "name": "TodoListAllTasksQuery",
    "operationKind": "query",
    "text": "query TodoListAllTasksQuery {\n  allTasks {\n    id\n    title\n    description\n    status\n  }\n}\n"
  }
};
})();

(node as any).hash = "496ffd2dc6561f41eae584b5fdfa52d1";

export default node;
