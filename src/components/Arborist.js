// React
import { useRef, useState } from "react";
import React from 'react';

// React Arborist
import { NodeApi, NodeRendererProps, Tree, TreeApi } from "react-arborist";

// MUI
import Stack from '@mui/material/Stack';

// Custom components
import Node from "./Node";

// React Icons
import { TbFolderPlus } from "react-icons/tb";
import { AiOutlineFileAdd } from "react-icons/ai";

const Arborist = ({python_data}) => {
  const [term, setTerm] = useState("");
  const [active, setActive] = useState(null);
  const treeRef = useRef(null);

  const createFileFolder = (
    <>
      <button
        onClick={() => treeRef.current.createInternal()}
        title="New Folder..."
      >
        <TbFolderPlus />
      </button>
      <button onClick={() => treeRef.current.createLeaf()} title="New File...">
        <AiOutlineFileAdd />
      </button>
    </>
  );

  return (
    <div>
      <Stack direction="row">
        <Stack>
          <div className="folderFileActions">{createFileFolder}</div>
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <Tree
            ref={treeRef}
            initialData={python_data}
            // width={360}
            // height={1000}
            selection={active?.id}
            onActivate={(node) => setActive(node.data)}
            indent={24}
            rowHeight={32}
            // openByDefault={false}
            searchTerm={term}
            searchMatch={(node, term) =>
              node.data.name.toLowerCase().includes(term.toLowerCase())
            }
          >
            {Node}
          </Tree>
        </Stack>
        <Stack>
          {/*<div>
            <label>Active:</label>
            <div>{active?.name ?? "(none)"}</div>
          </div>*/}
        </Stack>
      </Stack>
    </div>
  );
};

export default Arborist;
