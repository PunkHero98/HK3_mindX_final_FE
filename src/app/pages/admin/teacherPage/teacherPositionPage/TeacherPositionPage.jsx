import { PlusCircle, RefreshCcw, X, Save } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "@tanstack/react-form";
import PositionDataTable from "./positionDataTable.jsx";
import { positionColumns } from "./positionsColumn.jsx";
import {
  getTeacherPositions,
  createTeacherPosition,
} from "../../../../../api/teacherPosition.api";
import { toast, ToastContainer } from "react-toastify";

export default function TeacherPositionPage() {
  console.log("positionColumns:", positionColumns);

  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingPosition, setEditingPosition] = useState(null);

  // Query client để invalidate cache
  const queryClient = useQueryClient();

  // Form với useForm
  const form = useForm({
    defaultValues: {
      name: "",
      code: "",
      des: "",
      isActive: true,
    },
    onSubmit: async (values) => {
      try {
        console.log("Submitting position data:", values);

        await createTeacherPosition({
          name: values.value.name,
          code: values.value.code,
          des: values.value.des,
          isActive: values.value.isActive,
        });

        // Refresh data sau khi tạo thành công
        await queryClient.invalidateQueries({
          queryKey: ["teacherPositions"],
        });

        alert(
          editingPosition ? "Cập nhật thành công!" : "Thêm mới thành công!"
        );
        handleCloseDrawer();
      } catch (error) {
        console.error("Error submitting position:", error);
        alert("Có lỗi xảy ra!");
      }
    },
  });

  const { data, isLoading, error, isSuccess, refetch } = useQuery({
    queryKey: ["teacherPositions"],
    queryFn: getTeacherPositions,
    enabled: true,
    keepPreviousData: true,
  });
  if (isSuccess) {
    console.log(data.data);
    toast.success("Dữ liệu vị trí đã được tải thành công!", {
      autoClose: 1000,
    });
  }
  if (isLoading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-destructive-foreground">
          Error loading positions
        </div>
      </div>
    );

  // Open drawer for new position
  const handleAddNew = () => {
    setEditingPosition(null);
    form.reset();
    setIsDrawerOpen(true);
  };

  // Close drawer
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setEditingPosition(null);
  };

  return (
    <>
      <ToastContainer />
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Position Management
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage and view all positions in the system
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refetch()}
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
              onClick={handleAddNew}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              <PlusCircle className="h-4 w-4" /> Add New Position
            </button>
          </div>
        </div>
        {data.data && data.data.length > 0 ? (
          <PositionDataTable columns={positionColumns} positions={data.data} />
        ) : (
          <div className="text-center py-8 text-muted-foreground bg-card border border-border rounded-lg">
            No positions found
          </div>
        )}
      </div>

      {/* Drawer with Framer Motion */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
              onClick={handleCloseDrawer}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-[400px] bg-card border-l border-border shadow-xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    {editingPosition ? "Chỉnh sửa vị trí" : "Thêm vị trí mới"}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Điền thông tin vị trí công việc
                  </p>
                </div>
                <button
                  onClick={handleCloseDrawer}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form Content */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  form.handleSubmit();
                }}
                className="flex-1 flex flex-col"
              >
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Name Field */}
                  <form.Field
                    name="name"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Tên vị trí là bắt buộc";
                        if (value.length < 2)
                          return "Tên vị trí phải có ít nhất 2 ký tự";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Tên vị trí *
                        </label>
                        <input
                          type="text"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring text-foreground placeholder:text-muted-foreground"
                          placeholder="Nhập tên vị trí"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive-foreground mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>

                  {/* Code Field */}
                  <form.Field
                    name="code"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Mã vị trí là bắt buộc";
                        if (value.length < 2)
                          return "Mã vị trí phải có ít nhất 2 ký tự";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Mã vị trí *
                        </label>
                        <input
                          type="text"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring text-foreground placeholder:text-muted-foreground"
                          placeholder="Nhập mã vị trí"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive-foreground mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>

                  {/* Description Field */}
                  <form.Field name="des">
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Mô tả
                        </label>
                        <textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          rows={4}
                          className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring text-foreground placeholder:text-muted-foreground resize-none"
                          placeholder="Nhập mô tả vị trí"
                        />
                      </div>
                    )}
                  </form.Field>

                  {/* Is Active Field */}
                  <form.Field name="isActive">
                    {(field) => (
                      <div>
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={field.state.value}
                            onChange={(e) =>
                              field.handleChange(e.target.checked)
                            }
                            className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring focus:ring-2"
                          />
                          <span className="text-sm font-medium text-foreground">
                            Vị trí đang hoạt động
                          </span>
                        </label>
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-border bg-muted/50">
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="px-4 py-2 text-secondary-foreground bg-secondary border border-border rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    Hủy bỏ
                  </button>
                  <form.Subscribe
                    selector={(state) => [state.canSubmit, state.isSubmitting]}
                  >
                    {([canSubmit, isSubmitting]) => (
                      <button
                        type="submit"
                        disabled={!canSubmit || isSubmitting}
                        className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
                      >
                        <Save className="h-4 w-4" />
                        {isSubmitting
                          ? "Đang xử lý..."
                          : editingPosition
                          ? "Cập nhật"
                          : "Thêm mới"}
                      </button>
                    )}
                  </form.Subscribe>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
