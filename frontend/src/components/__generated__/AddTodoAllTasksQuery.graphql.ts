/**
 * @generated SignedSource<<680c1f2f3793484af5009bf82f69c58b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type AddTodoAllTasksQuery$variables = Record<PropertyKey, never>;
export type AddTodoAllTasksQuery$data = {
  readonly allTasks: ReadonlyArray<{
    readonly description: string | null | undefined;
    readonly id: number;
    readonly title: string;
  }>;
};
export type AddTodoAllTasksQuery = {
  response: AddTodoAllTasksQuery$data;
  variables: AddTodoAllTasksQuery$variables;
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
    "name": "AddTodoAllTasksQuery",
    "selections": (v0/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "AddTodoAllTasksQuery",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "1922363104ee63c3abe96869fc178856",
    "id": null,
    "metadata": {},
    "name": "AddTodoAllTasksQuery",
    "operationKind": "query",
    "text": "query AddTodoAllTasksQuery {\n  allTasks {\n    id\n    title\n    description\n  }\n}\n"
  }
};
})();

(node as any).hash = "146bcba22be00f8878c8ef35494288c5";

export default node;
