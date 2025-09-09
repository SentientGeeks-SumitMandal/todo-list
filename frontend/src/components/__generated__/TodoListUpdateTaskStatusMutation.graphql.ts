/**
 * @generated SignedSource<<b4809bd7f0ed472bdbf582d6af5a9313>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type UpdateTaskStatusInput = {
  id: number;
  status: string;
};
export type TodoListUpdateTaskStatusMutation$variables = {
  input: UpdateTaskStatusInput;
};
export type TodoListUpdateTaskStatusMutation$data = {
  readonly updateTaskStatus: {
    readonly id: number;
    readonly status: string;
  } | null | undefined;
};
export type TodoListUpdateTaskStatusMutation = {
  response: TodoListUpdateTaskStatusMutation$data;
  variables: TodoListUpdateTaskStatusMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "TaskItem",
    "kind": "LinkedField",
    "name": "updateTaskStatus",
    "plural": false,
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
        "name": "status",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "TodoListUpdateTaskStatusMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "TodoListUpdateTaskStatusMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "d53ff6548dab24a7f3962a4646430251",
    "id": null,
    "metadata": {},
    "name": "TodoListUpdateTaskStatusMutation",
    "operationKind": "mutation",
    "text": "mutation TodoListUpdateTaskStatusMutation(\n  $input: UpdateTaskStatusInput!\n) {\n  updateTaskStatus(input: $input) {\n    id\n    status\n  }\n}\n"
  }
};
})();

(node as any).hash = "9b774baba6e27c20148db84ba03d354f";

export default node;
