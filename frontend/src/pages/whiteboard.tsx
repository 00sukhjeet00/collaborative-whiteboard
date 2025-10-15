import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { io, Socket } from "socket.io-client";
import type { DrawData } from "../utils/types";

export default function Whiteboard() {
  const { id } = useParams<{ id: string }>();
  const socket = useRef<Socket | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("#000");
  const [size, setSize] = useState(2);
  const [users, setUsers] = useState<string[]>([]);

  useEffect(() => {
    socket.current = io("http://localhost:5000");
    socket.current.emit("join-room", id);

    socket.current.on("users", (userList: string[]) => setUsers(userList));

    socket.current.on("draw", (data: DrawData) => {
      drawOnCanvas(data, false);
    });

    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth - 100;
    canvas.height = window.innerHeight - 150;
    const context = canvas.getContext("2d");
    if (context) setCtx(context);

    return () => {
      socket.current?.disconnect();
    };
  }, [id]);

  const drawOnCanvas = (data: DrawData, emit = true) => {
    if (!ctx) return;
    const { x, y, color, size } = data;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();

    if (emit) socket.current?.emit("draw", { roomId: id, x, y, color, size });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    drawOnCanvas({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      color,
      size,
    });
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <input
          type="range"
          min="1"
          max="10"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
        <p>Active users: {users.length}</p>
      </div>

      <canvas
        ref={canvasRef}
        style={{
          border: "1px solid #333",
          marginTop: "10px",
          cursor: "crosshair",
        }}
        onMouseDown={() => setDrawing(true)}
        onMouseUp={() => setDrawing(false)}
        onMouseMove={handleMouseMove}
      />
    </div>
  );
}
