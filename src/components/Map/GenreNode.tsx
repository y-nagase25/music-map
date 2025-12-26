import { Handle, type NodeProps, Position } from "@xyflow/react";
import { memo } from "react";

const GenreNode = ({ data, selected }: NodeProps) => {
	return (
		<div
			style={{
				padding: "10px 20px",
				borderRadius: "50px",
				background: selected ? "#ff0072" : "#1a1a1a",
				color: "#fff",
				border: "2px solid #333",
				fontSize: "12px",
				textAlign: "center",
				cursor: "pointer",
				transition: "all 0.3s ease",
				boxShadow: selected ? "0 0 10px #ff0072" : "none",
				minWidth: "150px",
			}}
		>
			<Handle
				type="target"
				position={Position.Top}
				style={{ background: "#555" }}
			/>
			<div style={{ fontWeight: "bold" }}>{data.label as string}</div>
			<Handle
				type="source"
				position={Position.Bottom}
				style={{ background: "#555" }}
			/>
		</div>
	);
};

export default memo(GenreNode);
