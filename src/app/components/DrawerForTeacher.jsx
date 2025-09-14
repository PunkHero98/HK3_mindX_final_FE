import { useForm } from "@tanstack/react-form";
import { useQuery } from "@tanstack/react-query";
import { getTeacherPositionsCode } from "../../api/teacherPosition.api";
import { createNewTeacher } from "../../api/teacher.api";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import {
  Plus,
  X,
  Upload,
  Trash2,
  GraduationCap,
  User,
  Briefcase,
  ChevronDown,
  Check,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Multi Select Position Component
function MultiSelectPosition({
  positions = [],
  selectedPositions = [],
  onChange,
  placeholder = "Chọn vị trí...",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Lọc danh sách positions theo search term
  const filteredPositions = positions.filter(
    (position) =>
      position.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      position.code?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdown = event.target.closest(".position-selector");
      if (!dropdown) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Toggle chọn position
  const togglePosition = (position) => {
    const isSelected = selectedPositions.some((p) => p._id === position._id);

    if (isSelected) {
      // Bỏ chọn
      const newSelected = selectedPositions.filter(
        (p) => p._id !== position._id
      );
      onChange(newSelected);
    } else {
      // Thêm vào danh sách chọn
      const newSelected = [...selectedPositions, position];
      onChange(newSelected);
    }
  };

  // Xóa một position được chọn
  const removePosition = (positionId) => {
    const newSelected = selectedPositions.filter((p) => p._id !== positionId);
    onChange(newSelected);
  };

  return (
    <div className="position-selector relative">
      {/* Input hiển thị */}
      <div
        className="min-h-[42px] w-full border border-border rounded-lg bg-background cursor-pointer focus-within:ring-2 focus-within:ring-primary focus-within:border-primary"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-wrap items-center gap-1 p-2">
          {/* Hiển thị các position đã chọn */}
          {selectedPositions.map((position) => (
            <span
              key={position._id}
              className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-sm"
            >
              <span>
                {position.name} ({position.code})
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removePosition(position._id);
                }}
                className="text-primary hover:text-primary/80"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {/* Placeholder */}
          {selectedPositions.length === 0 && (
            <span className="text-muted-foreground">{placeholder}</span>
          )}

          {/* Nút dropdown */}
          <div className="ml-auto">
            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-background border border-border rounded-lg shadow-lg max-h-60 overflow-hidden">
          {/* Search input */}
          <div className="p-2 border-b border-border">
            <input
              type="text"
              placeholder="Tìm kiếm vị trí..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* Danh sách positions */}
          <div className="max-h-48 overflow-y-auto">
            {filteredPositions.length === 0 ? (
              <div className="p-3 text-muted-foreground text-center text-sm">
                Không tìm thấy vị trí nào
              </div>
            ) : (
              filteredPositions.map((position) => {
                const isSelected = selectedPositions.some(
                  (p) => p._id === position._id
                );

                return (
                  <div
                    key={position._id}
                    className={`flex items-center justify-between p-3 hover:bg-muted cursor-pointer ${
                      isSelected ? "bg-primary/5" : ""
                    }`}
                    onClick={() => togglePosition(position)}
                  >
                    <div className="flex-1">
                      <div className="font-medium text-foreground">
                        {position.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Mã: {position.code}
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-primary" />}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AddNewTeacherForm({ setOpenDrawer, openDrawer }) {
  // Degrees state - match API structure
  const { data, refetch } = useQuery({
    queryKey: ["teacherPositionsCode"],
    queryFn: getTeacherPositionsCode,
    enabled: false,
  });

  useEffect(() => {
    if (openDrawer) {
      // Fetch teacher positions when the drawer opens
      refetch();
    }
  }, [openDrawer, refetch]);

  const [degrees, setDegrees] = useState([
    {
      type: "",
      school: "",
      major: "",
      year: new Date().getFullYear(),
      isGraduated: false,
    },
  ]);

  // Selected positions state for multi-select
  const [selectedPositions, setSelectedPositions] = useState([]);

  const [isActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      // Teacher main fields
      isActive: true,
      isDeleted: false,

      // User information (nested object)
      userId: {
        email: "",
        address: "",
        dob: "",
        name: "",
        identity: "",
        phoneNumber: "",
        role: "TEACHER", // Default role
        isDeleted: false,
      },

      // Relations
      teacherPositionsId: [],
      degrees: [],
    },
    onSubmit: async (value) => {
      try {
        setIsSubmitting(true);

        // Validate required fields
        if (selectedPositions.length === 0) {
          alert("Vui lòng chọn ít nhất một vị trí công tác");
          return;
        }

        if (degrees.length === 0 || !degrees[0].type) {
          alert("Vui lòng nhập thông tin học vị");
          return;
        }

        // Prepare data for API submission - chỉ lấy data cần thiết
        const submitData = {
          // Teacher main fields
          isActive: isActive,
          isDeleted: false,
          startDate: new Date().toISOString(),
          // User information
          userId: {
            email: value.value.userId.email,
            address: value.value.userId.address,
            dob: value.value.userId.dob,
            name: value.value.userId.name,
            identity: value.value.userId.identity,
            phoneNumber: value.value.userId.phoneNumber,
            role: value.value.userId.role,
            isDeleted: false,
          },

          // Relations
          degrees: degrees.filter(
            (degree) => degree.type && degree.major && degree.school
          ),
          teacherPositionsId: selectedPositions.map((pos) => pos._id),
        };

        // Call API
        const response = await createNewTeacher(submitData);

        if (response && response.success) {
          toast.success("Thêm giáo viên thành công!");
          setOpenDrawer(false); // Đóng drawer

          // Reset form nếu cần
          form.reset();
          setSelectedPositions([]);
          setDegrees([
            {
              type: "",
              school: "",
              major: "",
              year: new Date().getFullYear(),
              isGraduated: false,
            },
          ]);
        } else {
          throw new Error(
            response?.message || "Có lỗi xảy ra khi thêm giáo viên"
          );
        }
      } catch (error) {
        console.error("Error creating teacher:", error);
        toast.error(`Lỗi: ${error.message}`);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const addDegree = () => {
    setDegrees([
      ...degrees,
      {
        type: "",
        major: "",
        isGraduated: false,
        school: "",
        year: new Date().getFullYear(),
        isActive: true,
      },
    ]);
  };

  const removeDegree = (index) => {
    setDegrees(degrees.filter((_, i) => i !== index));
  };

  const updateDegree = (index, field, value) => {
    const updatedDegrees = degrees.map((degree, i) =>
      i === index ? { ...degree, [field]: value } : degree
    );
    setDegrees(updatedDegrees);
  };

  const handlePositionChange = (positions) => {
    setSelectedPositions(positions);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ToastContainer />
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Thêm Giáo Viên Mới
            </h2>
            <p className="text-sm text-muted-foreground">
              Điền thông tin chi tiết của giáo viên
            </p>
          </div>
        </div>
        <button
          onClick={() => setOpenDrawer(false)}
          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="p-6 space-y-8"
        >
          {/* Profile Section */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center gap-2 mb-6">
              <User className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">
                Thông tin cá nhân
              </h3>
            </div>

            <div className="flex gap-6">
              {/* Avatar Section */}
              <div className="flex flex-col items-center gap-4 w-48">
                <div className="w-32 h-32 border-2 border-dashed border-border rounded-lg bg-muted/30 flex items-center justify-center overflow-hidden">
                  <img
                    className="w-full h-full object-cover rounded-lg"
                    src="https://www.alleycat.org/wp-content/uploads/2019/03/FELV-cat.jpg"
                    alt="Teacher Preview"
                  />
                </div>
                <button
                  type="button"
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                >
                  <Upload className="h-4 w-4" />
                  Tải ảnh lên
                </button>
                <input type="file" accept="image/*" className="hidden" />
              </div>

              {/* Personal Info Fields */}
              <div className="flex-1 grid grid-cols-2 gap-4">
                {/* Name Field */}
                <div className="col-span-2">
                  <form.Field
                    name="userId.name"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Họ tên là bắt buộc";
                        if (value.length < 3)
                          return "Họ tên phải có ít nhất 3 ký tự";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Họ và tên *
                        </label>
                        <input
                          type="text"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                          placeholder="Nhập họ và tên đầy đủ"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Phone Field */}
                <div>
                  <form.Field
                    name="userId.phoneNumber"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Số điện thoại là bắt buộc";
                        if (value.length < 10)
                          return "Số điện thoại phải có ít nhất 10 số";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Số điện thoại *
                        </label>
                        <input
                          type="tel"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                          placeholder="0123456789"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Date of Birth Field */}
                <div>
                  <form.Field
                    name="userId.dob"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Ngày sinh là bắt buộc";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Ngày sinh *
                        </label>
                        <input
                          type="date"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Email Field */}
                <div>
                  <form.Field
                    name="userId.email"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Email là bắt buộc";
                        if (!emailRegex.test(value))
                          return "Email không hợp lệ";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                          placeholder="teacher@example.com"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Identity Card Field */}
                <div>
                  <form.Field
                    name="userId.identity"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Số CMND/CCCD là bắt buộc";
                        if (value.length < 9)
                          return "Số CMND/CCCD phải có ít nhất 9 ký tự";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Số CMND/CCCD *
                        </label>
                        <input
                          type="text"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                          placeholder="123456789"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Role Field */}
                <div>
                  <form.Field
                    name="userId.role"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Vai trò là bắt buộc";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Vai trò *
                        </label>
                        <select
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                        >
                          <option value="">Chọn vai trò</option>
                          <option value="STUDENT">Học sinh</option>
                          <option value="TEACHER">Giáo viên</option>
                          <option value="ADMIN">Quản trị viên</option>
                        </select>
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Address Field */}
                <div className="col-span-2">
                  <form.Field
                    name="userId.address"
                    validators={{
                      onChange: ({ value }) => {
                        if (!value) return "Địa chỉ là bắt buộc";
                        if (value.length < 10)
                          return "Địa chỉ phải có ít nhất 10 ký tự";
                        return undefined;
                      },
                    }}
                  >
                    {(field) => (
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Địa chỉ *
                        </label>
                        <textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-none"
                          placeholder="Nhập địa chỉ đầy đủ"
                        />
                        {field.state.meta.errors && (
                          <p className="text-xs text-destructive mt-1">
                            {field.state.meta.errors[0]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>
              </div>
            </div>
          </div>

          {/* Work Position Section */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">
                Thông tin công tác
              </h3>
            </div>

            <form.Field name="teacherPositionsId">
              {() => (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Vị trí công tác *
                  </label>
                  {data && data.data.length > 0 ? (
                    <div className="space-y-4">
                      <MultiSelectPosition
                        positions={data.data}
                        selectedPositions={selectedPositions}
                        onChange={handlePositionChange}
                        placeholder="Chọn vị trí công tác..."
                      />

                      {/* Hiển thị thông tin vị trí đã chọn */}
                      {selectedPositions.length > 0 && (
                        <div className="p-3 bg-muted/30 rounded-lg">
                          <p className="text-sm font-medium text-foreground mb-2">
                            Đã chọn {selectedPositions.length} vị trí:
                          </p>
                          <div className="space-y-1">
                            {selectedPositions.map((position, index) => (
                              <div
                                key={position._id}
                                className="text-sm text-muted-foreground"
                              >
                                {index + 1}.{" "}
                                <span className="font-medium text-foreground">
                                  {position.name}
                                </span>
                                <span className="ml-2">({position.code})</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Đang tải danh sách vị trí...
                    </p>
                  )}
                </div>
              )}
            </form.Field>
          </div>

          {/* Degrees Section */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">
                  Học vị & Bằng cấp
                </h3>
              </div>
              <button
                type="button"
                onClick={addDegree}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                <Plus className="h-4 w-4" />
                Thêm học vị
              </button>
            </div>

            <div className="space-y-4">
              {degrees.map((degree, index) => (
                <div
                  key={index}
                  className="border border-border rounded-lg p-4 bg-muted/30"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-foreground">
                      Học vị #{index + 1}
                    </h4>
                    {degrees.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeDegree(index)}
                        className="p-1 text-destructive hover:bg-destructive/10 rounded transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Loại bằng *
                      </label>
                      <select
                        value={degree.type}
                        onChange={(e) =>
                          updateDegree(index, "type", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                      >
                        <option value="">Chọn loại bằng</option>
                        <option value="Trung cấp">Trung cấp</option>
                        <option value="Cao đẳng">Cao đẳng</option>
                        <option value="Cử nhân">Cử nhân</option>
                        <option value="Kỹ sư">Kỹ sư</option>
                        <option value="Thạc sĩ">Thạc sĩ</option>
                        <option value="Tiến sĩ">Tiến sĩ</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Chuyên ngành *
                      </label>
                      <input
                        type="text"
                        value={degree.major}
                        onChange={(e) =>
                          updateDegree(index, "major", e.target.value)
                        }
                        placeholder="Ví dụ: Toán học, Văn học..."
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Trường đào tạo *
                      </label>
                      <input
                        type="text"
                        value={degree.school}
                        onChange={(e) =>
                          updateDegree(index, "school", e.target.value)
                        }
                        placeholder="Tên trường đại học/cao đẳng"
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Năm tốt nghiệp *
                      </label>
                      <input
                        type="number"
                        value={degree.year}
                        onChange={(e) =>
                          updateDegree(index, "year", parseInt(e.target.value))
                        }
                        placeholder="2020"
                        min="1950"
                        max={new Date().getFullYear()}
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <input
                          type="checkbox"
                          checked={degree.isGraduated}
                          onChange={(e) =>
                            updateDegree(index, "isGraduated", e.target.checked)
                          }
                          className="rounded border-border text-primary focus:ring-primary focus:ring-2"
                        />
                        Đã tốt nghiệp
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </form>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end gap-3 p-6 border-t border-border bg-card">
        <button
          type="button"
          onClick={() => setOpenDrawer(false)}
          className="px-4 py-2 text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          onClick={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
        >
          <User className="h-4 w-4" />
          {isSubmitting ? "Đang lưu..." : "Lưu giáo viên"}
        </button>
      </div>
    </div>
  );
}
