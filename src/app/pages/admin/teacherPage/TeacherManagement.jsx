import { useQuery } from "@tanstack/react-query";
import { getAllTeacher } from "../../../../api/teacher.api";
import TeacherDataTable from "./teacherDataTable.jsx";
import { teacherColumns } from "./teacherColumns.jsx";
import { PlusCircle, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AddNewTeacherForm from "../../../components/DrawerForTeacher.jsx";
import { toast, ToastContainer } from "react-toastify";
export default function TeacherManagement() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [pageFilter, setPageFilter] = useState({
    pageIndex: 0, // tanstack table dùng pageIndex (bắt đầu từ 0)
    pageSize: 5,
  });
  const { data, error, isLoading, isSuccess } = useQuery({
    queryKey: ["teachers", pageFilter.pageIndex, pageFilter.pageSize],
    queryFn: () => getAllTeacher(pageFilter.pageIndex + 1, pageFilter.pageSize),
    enabled: true,
    keepPreviousData: true,
  });
  if (isSuccess) {
    console.log(data.data);
    toast.success("Dữ liệu giáo viên đã được tải thành công!", {
      autoClose: 1000,
    });
  }

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/4 mb-6"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-destructive/15 border border-destructive/20 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-destructive mb-2">
            Error Loading Teachers
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {error.message || "Failed to fetch teachers data"}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <ToastContainer />
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Teacher Management
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage and view all teachers in the system
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPageFilter({ pageIndex: 0, pageSize: 5 })}
              className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <RefreshCcw className="h-4 w-4 animate-spin" /> Reloading...
                </>
              ) : (
                <>
                  <RefreshCcw className="h-4 w-4 " /> Reload
                </>
              )}
            </button>
            <button
              onClick={() => setOpenDrawer(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              <PlusCircle className="h-4 w-4" /> Add New Teacher
            </button>
          </div>
        </div>

        {data.data && data.data.length > 0 ? (
          <TeacherDataTable
            teachers={data.data}
            columns={teacherColumns}
            pagination={pageFilter}
            onPaginationChange={setPageFilter}
            pageCount={data.totalPages}
            totalCount={data.totalCount}
          />
        ) : (
          <div className="text-center py-12 bg-muted/50 rounded-lg">
            <p className="text-muted-foreground text-lg">No teachers found</p>
            <p className="text-sm text-muted-foreground mt-2">
              Start by adding your first teacher to the system
            </p>
          </div>
        )}
      </div>
      <AnimatePresence>
        {openDrawer && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 w-1/2 h-full bg-background shadow-lg border-l border-border z-50"
          >
            <AddNewTeacherForm
              setOpenDrawer={setOpenDrawer}
              openDrawer={openDrawer}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
