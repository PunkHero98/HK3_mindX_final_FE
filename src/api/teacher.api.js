export async function getAllTeacher(page = 0, limit = 5) {
  try {
    const res = await fetch(
      `${
        import.meta.env.VITE_BACKEND_HTTP
      }/teachers/getAll?page=${page}&limit=${limit}`
    );
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching teachers:", error);
    throw error;
  }
}

export async function createNewTeacher(teacherData) {
  try {
    console.log("API: Sending teacher data:", teacherData);

    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_HTTP}/teachers/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(teacherData),
      }
    );

    const responseData = await res.json();
    console.log("API: Response received:", responseData);

    if (!res.ok) {
      throw new Error(
        responseData.message || `HTTP error! status: ${res.status}`
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error creating teacher:", error);
    throw error;
  }
}
