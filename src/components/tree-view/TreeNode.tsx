import { useState } from "react";
import { TreeNode } from "../../typings/tree.types";
import "./TreeNode.css";
import React from "react";

type Props = {
  node: TreeNode;
  setTreeData: React.Dispatch<React.SetStateAction<TreeNode[]>>;
};

let updateTreeRecursive = (
  tree: TreeNode[],
  targetId: string,
  action: "ADD" | "EDIT" | "DELETE" | "MOVE",
  payload?: any,
  sourceId?: string
): TreeNode[] => {
  if (action === "DELETE") {
    return tree
      .filter((n) => n.id !== targetId)
      .map((n) => ({
        ...n,
        children: n.children ? updateTreeRecursive(n.children, targetId, action) : undefined,
      }));
  }

  if (action === "MOVE") {
    let newTree = updateTreeRecursive(tree, sourceId!, "DELETE");
    return updateTreeRecursive(newTree, targetId, "ADD", payload);
  }

  return tree.map((n) => {
    if (n.id === targetId) {
      if (action === "EDIT") return { ...n, name: payload };
      if (action === "ADD") return { ...n, children: [...(n.children || []), payload] };
    }
    if (n.children) {
      return { ...n, children: updateTreeRecursive(n.children, targetId, action, payload, sourceId) };
    }
    return n;
  });
};

let TreeNodeComponent = ({ node, setTreeData }: Props) => {
  let [isExpanded, setIsExpanded] = useState(false);
  let [isLoading, setIsLoading] = useState(false);
  let [isEditing, setIsEditing] = useState(false);
  let [editValue, setEditValue] = useState(node.name);

  let handleToggle = () => {
    if (isExpanded) {
      setIsExpanded(false);
      return;
    }
    if (node.children === undefined) {
      setIsLoading(true);
      setTimeout(() => {
        let newNode = { id: Date.now().toString(), name: "Lazy Loaded Child" };
        setTreeData((prev) => updateTreeRecursive(prev, node.id, "ADD", newNode));
        setIsLoading(false);
        setIsExpanded(true);
      }, 800);
    } else {
      setIsExpanded(true);
    }
  };

  let handleAdd = () => {
    let name = prompt("Enter node name:");
    if (name) {
      let newNode = { id: Date.now().toString(), name };
      setTreeData((prev) => updateTreeRecursive(prev, node.id, "ADD", newNode));
    }
  };

  let handleDelete = () => {
    if (window.confirm(`Delete "${node.name}" and its sub-nodes?`)) {
      setTreeData((prev) => updateTreeRecursive(prev, node.id, "DELETE"));
    }
  };

  let handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("nodeData", JSON.stringify(node));
  };

  let handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  let handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    let draggedNode = JSON.parse(e.dataTransfer.getData("nodeData"));
    if (draggedNode.id === node.id) return;
    setTreeData((prev) => updateTreeRecursive(prev, node.id, "MOVE", draggedNode, draggedNode.id));
  };

  return (
    <div 
      className="tree-node-wrapper"
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="tree-row">
        <span onClick={handleToggle} className="icon">
          {isLoading
            ? "⏳"
            : node.children === undefined ? "▶" : node.children.length > 0 ? isExpanded ? "▼" : "▶" : "•"}
        </span>

        {isEditing ? (
          <input 
            value={editValue} 
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={() => {
              setTreeData(prev => updateTreeRecursive(prev, node.id, "EDIT", editValue));
              setIsEditing(false);
            }}
            autoFocus 
          />
        ) : (
          <span onDoubleClick={() => setIsEditing(true)}>{node.name}</span>
        )}

        <div className="btn-group">
          <button onClick={handleAdd}>➕</button>
          <button onClick={handleDelete}>🚮Delete</button>
        </div>
      </div>

      {isExpanded && node.children && (
        <div className="children-container">
          {node.children.map((child) => (
            <TreeNodeComponent key={child.id} node={child} setTreeData={setTreeData} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNodeComponent;