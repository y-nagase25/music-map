"use client";

import { useCallback, useState } from 'react';
import {
    ReactFlow,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    Edge,
    Background,
    Controls,
    MiniMap,
    Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import GenreNode from './GenreNode';
import { genres } from '@/data/genres';
import { getLayoutedElements } from '@/utils/layout';
import { GenreDetail } from './GenreDetail';

const nodeTypes = {
    genre: GenreNode,
};

const { nodes: initialNodes, edges: initialEdges } = getLayoutedElements(genres);

const MusicMap = () => {
    const [nodes, _setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [selectedGenre, setSelectedGenre] = useState<Node | null>(null);

    const onConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        [setEdges],
    );

    const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
        setSelectedGenre(node);
    }, []);

    const onPaneClick = useCallback(() => {
        setSelectedGenre(null);
    }, []);

    const selectedNodeData = selectedGenre ? (selectedGenre.data as { label: string; description: string }) : null;

    return (
        <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background color="#222" gap={16} />
                <Controls />
                <MiniMap
                    nodeColor="#ff0072"
                    maskColor="rgba(0, 0, 0, 0.7)"
                    style={{ background: '#111' }}
                />
            </ReactFlow>
            <GenreDetail genre={selectedNodeData} onClose={() => setSelectedGenre(null)} />
        </div>
    );
};

export default MusicMap;
