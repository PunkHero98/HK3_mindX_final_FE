import { Eye } from "lucide-react";

export const teacherColumns = [
  {
    accessorKey: "code",
    header: () => <div className="text-mono font-semibold">Mã giáo viên</div>,
    cell: ({ row }) => {
      return <div className="font-mono">{row.original.code}</div>;
    },
  },
  {
    accessorKey: "userId",
    header: () => <div className="text-mono font-semibold">Giáo viên</div>,
    cell: ({ row }) => {
      if (!row.original.userId) {
        return (
          <div className="text-muted-foreground italic">
            Người dùng đã bị xóa
          </div>
        );
      }
      return (
        <div className="flex items-center gap-3">
          <img
            src="https://www.alleycat.org/wp-content/uploads/2019/03/FELV-cat.jpg"
            alt=""
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-foreground">
              {row.original.userId?.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {row.original.userId?.email}
            </span>
            <span className="text-sm text-muted-foreground">
              {row.original.userId?.phoneNumber}
            </span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "degrees",
    header: () => <div className="text-mono font-semibold">Trình độ</div>,
    cell: ({ row }) => {
      const degrees = row.original.degrees;
      if (!degrees || degrees.length === 0) {
        return <div className="text-muted-foreground">N/A</div>;
      }
      return (
        <div className="flex flex-col">
          <span className="text-sm">Bậc: {degrees[0]?.type}</span>
          <span className="text-sm text-muted-foreground">
            Ngành: {degrees[0]?.major}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "teacherPositionsId",
    header: () => <div className="text-mono font-semibold">Chức vụ</div>,
    cell: ({ row }) => {
      const positions = row.original.teacherPositionsId;
      if (!positions || positions.length === 0) {
        return <div className="text-muted-foreground">N/A</div>;
      }
      return <span className="text-sm">{positions[0]?.name}</span>;
    },
  },
  {
    accessorKey: "userId.address",
    header: () => <div className="text-mono font-semibold">Địa chỉ</div>,
    cell: ({ row }) => {
      return (
        <div className="text-sm max-w-xs truncate">
          {row.original.userId?.address}
        </div>
      );
    },
  },
  {
    accessorKey: "isActive",
    header: () => <div className="text-mono font-semibold">Trạng thái</div>,
    cell: ({ row }) => {
      return row.original.isActive ? (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Đang công tác
        </span>
      ) : (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
          Không công tác
        </span>
      );
    },
  },
  {
    id: "actions",
    header: () => <div className="text-mono font-semibold">Hành động</div>,
    cell: () => {
      return (
        <button className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium transition-colors">
          <Eye className="w-4 h-4" />
          Chi tiết
        </button>
      );
    },
  },
];
