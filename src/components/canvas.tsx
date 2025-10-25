import React, { useRef } from "react";
import { Layout, Block } from "../utils/schema";

type Props = {
  layout: Layout;
  setLayout: (l: Layout) => void;
  selectedId?: string;
  setSelectedId: (id?: string) => void;
};

export default function Canvas({ layout, setLayout, selectedId, setSelectedId }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onDrop(ev: React.DragEvent) {
    ev.preventDefault();
    const type = ev.dataTransfer.getData("block/type"); // "heading" | "paragraph" | "line" | "image"
    const rect = ref.current!.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;

    const id = "b"+Math.random().toString(36).slice(2,8);
    const base: Partial<Block> = { } as any;

    let newBlock: Block;
    if (type === "heading") newBlock = { id, type: "heading", x, y, text: "Heading", fontSize: 20 };
    else if (type === "paragraph") newBlock = { id, type: "paragraph", x, y, width: 400, text: "Type here...", fontSize: 12 };
    else if (type === "line") newBlock = { id, type: "line", x1: x, y1: y, x2: x+200, y2: y, thickness: 1 };
    else throw new Error("Unsupported type");

    setLayout({ ...layout, blocks: [...layout.blocks, newBlock] });
    setSelectedId(id);
  }

  return (
    <div
      ref={ref}
      onDragOver={(e)=>e.preventDefault()}
      onDrop={onDrop}
      style={{ width: "794px", height: "1123px", border: "1px solid #ccc", position: "relative", background: "white" }}
    >
      {layout.blocks.map(b => (
        <div
          key={b.id}
          onClick={()=>setSelectedId(b.id)}
          style={{
            position:"absolute",
            left: ("x" in b ? (b as any).x : (b as any).x1) + "px",
            top: ("y" in b ? (b as any).y : (b as any).y1) + "px",
            outline: selectedId===b.id ? "2px dashed #333" : "none",
            cursor:"move"
          }}
          draggable
          onDragEnd={(e)=>{
            const rect = ref.current!.getBoundingClientRect();
            const dx = e.clientX - rect.left;
            const dy = e.clientY - rect.top;
            setLayout({
              ...layout,
              blocks: layout.blocks.map(old=>{
                if (old.id!==b.id) return old;
                if (old.type==="line") return {...old, x1: dx, y1: dy, x2: dx+((old as any).x2-(old as any).x1), y2: dy};
                if ("x" in old) return {...old, x: dx, y: dy} as any;
                return old;
              })
            });
          }}
        >
          {b.type==="heading" && <div style={{ fontWeight:600 }}>{(b as any).text}</div>}
          {b.type==="paragraph" && <div style={{ width:(b as any).width+"px" }}>{(b as any).text}</div>}
          {b.type==="line" && <div style={{ width: ((b as any).x2-(b as any).x1)+"px", height:"1px", background:"#000" }}/>}
          {b.type==="image" && <img src={(b as any).dataUrl} alt="" style={{ width:(b as any).width, height:(b as any).height }}/>}
        </div>
      ))}
    </div>
  );
}
