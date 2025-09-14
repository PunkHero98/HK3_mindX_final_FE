export const getTeacherPositions = async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_HTTP}/positions/getAll`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching teacher positions:", error);
    throw error;
  }
};

export const getTeacherPositionsCode = async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_HTTP}/positions/getCode`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching teacher positions:", error);
    throw error;
  }
};

export const createTeacherPosition = async (positionData) => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_HTTP}/positions/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(positionData),
      }
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating teacher position:", error);
    throw error;
  }
};
