import { Eye } from "lucide-react";

export const positionColumns = [
  {
    id: "index",
    header: () => (
      <div className="text-mono font-semibold text-foreground">STT</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-sm text-muted-foreground">{row.index + 1}</div>
      );
    },
  },
  {
    accessorKey: "code",
    header: () => (
      <div className="text-mono font-semibold text-foreground">Mã</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="font-mono text-foreground">{row.original.code}</div>
      );
    },
  },
  {
    accessorKey: "name",
    header: () => (
      <div className="text-mono font-semibold text-foreground">Tên</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="font-mono text-foreground">{row.original.name}</div>
      );
    },
  },
  {
    accessorKey: "isActive",
    header: () => (
      <div className="text-mono font-semibold text-foreground">Trạng thái</div>
    ),
    cell: ({ row }) => {
      return row.original.isActive ? (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
          Hoạt động
        </span>
      ) : (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive border border-destructive/20">
          Không hoạt động
        </span>
      );
    },
  },
  {
    accessorKey: "des",
    header: () => (
      <div className="text-mono font-semibold text-foreground">Mô tả</div>
    ),
    cell: ({ row }) => {
      const description = row.original.des;
      return (
        <span className="text-sm text-muted-foreground">{description}</span>
      );
    },
  },
  {
    id: "actions",
    header: () => (
      <div className="text-mono font-semibold text-foreground">Actions</div>
    ),
    cell: () => {
      return (
        <button className="inline-flex items-center gap-1 text-primary hover:text-primary/80 hover:underline text-sm font-medium transition-colors">
          <Eye className="w-4 h-4" />
          Chi tiết
        </button>
      );
    },
  },
];
