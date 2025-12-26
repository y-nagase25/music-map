import { type Edge, type Node, Position } from "@xyflow/react";
import dagre from "dagre";
import type { Genre } from "@/data/genres";

const nodeWidth = 172;
const nodeHeight = 36;

export const getLayoutedElements = (genres: Genre[]) => {
	const dagreGraph = new dagre.graphlib.Graph();
	dagreGraph.setDefaultEdgeLabel(() => ({}));

	dagreGraph.setGraph({ rankdir: "TB" });

	const nodes: Node[] = genres.map((genre) => ({
		id: genre.id,
		type: "genre", // We'll create a custom node type 'genre'
		data: { label: genre.label, description: genre.description },
		position: { x: 0, y: 0 }, // Initial position, will be set by dagre
	}));

	const edges: Edge[] = [];
	genres.forEach((genre) => {
		if (genre.parent) {
			edges.push({
				id: `${genre.parent}-${genre.id}`,
				source: genre.parent,
				target: genre.id,
				type: "smoothstep",
				animated: true,
			});
		}
		if (genre.influences) {
			genre.influences.forEach((influence) => {
				edges.push({
					id: `${influence}-${genre.id}`,
					source: influence,
					target: genre.id,
					style: { stroke: "#ff0072" },
					type: "smoothstep",
					animated: true,
				});
			});
		}
	});

	nodes.forEach((node) => {
		dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
	});

	edges.forEach((edge) => {
		dagreGraph.setEdge(edge.source, edge.target);
	});

	dagre.layout(dagreGraph);

	const layoutedNodes = nodes.map((node) => {
		const nodeWithPosition = dagreGraph.node(node.id);
		return {
			...node,
			targetPosition: Position.Top,
			sourcePosition: Position.Bottom,
			// We are shifting the dagre node position (anchor=center center) to the top left
			// so it matches the React Flow node anchor point (top left).
			position: {
				x: nodeWithPosition.x - nodeWidth / 2,
				y: nodeWithPosition.y - nodeHeight / 2,
			},
		};
	});

	return { nodes: layoutedNodes, edges };
};
