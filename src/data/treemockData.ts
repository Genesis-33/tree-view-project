// treemockData.ts
import { TreeNode } from "../typings/tree.types";

export let sampleData: TreeNode[] = [
  {
    id: "1",
    name: "Critical Incidents",
    children: [
      {
        id: "2",
        name: "System failure",
        children: [
          {
            id: "3",
            name: " Banking server Down",
          },
          {
            id: "4",
            name: "ATM Machine failure",
          },
        ],
      },
    ],
  },
  {
    id: "5",
    name: "Routine Maintenance",
    children: undefined,
  },
];
