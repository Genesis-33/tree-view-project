import { useState } from "react";
import TreeNodeComponent from "./TreeNode";
import { sampleData } from "../../data/treemockData";
import { TreeNode as TreeNodeType } from "../../typings/tree.types";
import "./TreeNode.css";
import React from "react";

let TreeView = () => {
  let [treeData, setTreeData] = useState<TreeNodeType[]>(sampleData);

  return (
    <div className="tree-container">
      <h2>Tree View Assignmnet</h2>
      {treeData.map((node) => (
        <TreeNodeComponent
          key={node.id}
          node={node}
          setTreeData={setTreeData}
        />
      ))}
    </div>
  );
};
export default TreeView;