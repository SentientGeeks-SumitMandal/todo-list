/**
 * @generated SignedSource<<534398d414187ca1c659d1e158e7556a>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type CreateTaskInput = {
  description?: string | null | undefined;
  title: string;
};
export type AddTodoCreateTaskMutation$variables = {
  input: CreateTaskInput;
};
export type AddTodoCreateTaskMutation$data = {
  readonly createTask: {
    readonly description: string | null | undefined;
    readonly id: number;
    readonly status: string;
    readonly title: string;
  };
};
export type AddTodoCreateTaskMutation = {
  response: AddTodoCreateTaskMutation$data;
  variables: AddTodoCreateTaskMutation$variables;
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
    "name": "createTask",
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
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "AddTodoCreateTaskMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "AddTodoCreateTaskMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "3b3f00393731c72071ef34edd92d3693",
    "id": null,
    "metadata": {},
    "name": "AddTodoCreateTaskMutation",
    "operationKind": "mutation",
    "text": "mutation AddTodoCreateTaskMutation(\n  $input: CreateTaskInput!\n) {\n  createTask(input: $input) {\n    id\n    title\n    description\n    status\n  }\n}\n"
  }
};
})();

(node as any).hash = "1a340b6b010604c13e92065ab35c70fe";

export default node;
