import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const TaskExecution = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const taskId = params.get("id");

  const [task, setTask] = useState(null);

  // Load task from localStorage
  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem("TECH_TASKS")) || [];
    const found = tasks.find((t) => String(t.id) === String(taskId));
    setTask(found);
  }, [taskId]);

  /* ===========================
     UPDATE STATUS HELPERS
  ============================ */

  const updateTaskStatus = (newStatus, extra = {}) => {
    const tasks = JSON.parse(localStorage.getItem("TECH_TASKS")) || [];

    const updatedTasks = tasks.map((t) =>
      String(t.id) === String(taskId)
        ? {
            ...t,
            status: newStatus,
            ...extra,
          }
        : t
    );

    localStorage.setItem("TECH_TASKS", JSON.stringify(updatedTasks));
    setTask(updatedTasks.find((t) => String(t.id) === String(taskId)));
  };

  if (!taskId) return <p>No task selected</p>;
  if (!task) return <p>Task not found</p>;

  return (
    <>
      {/* 🔙 BACK BUTTON */}
      <button onClick={() => navigate("/dashboard/tasks")} style={backBtn}>
        ⬅ Back to My Tasks
      </button>

      <h3>🛠 Task Execution</h3>

      <p><strong>Customer:</strong> {task.customerName}</p>
      <p><strong>House:</strong> {task.customerId}</p>
      <p><strong>Status:</strong> {task.status}</p>

      {/* START TASK */}
      {task.status === "ASSIGNED" && (
        <button
          onClick={() =>
            updateTaskStatus("IN_PROGRESS", { completionPercentage: 10 })
          }
        >
          ▶ Start Task
        </button>
      )}

      {/* COMPLETE TASK */}
      {task.status === "IN_PROGRESS" && (
        <button
          style={{ marginLeft: "12px" }}
          onClick={() =>
            updateTaskStatus("COMPLETED", {
              completionPercentage: 100,
              remarks: "Installation completed successfully",
              completedAt: new Date().toISOString(),
            })
          }
        >
          ✅ Complete Task
        </button>
      )}
    </>
  );
};

/* ===========================
   STYLES
=========================== */

const backBtn = {
  marginBottom: "16px",
  padding: "10px 14px",
  backgroundColor: "#262b30",
  color: "#f8fafa",
  border: "1px solid #343a40",
  borderRadius: "10px",
  cursor: "pointer",
};

export default TaskExecution;
