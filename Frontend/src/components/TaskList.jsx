function TaskList({ tasks, onUpdate, onDelete }) {

  console.log("Tasks received:", tasks);

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  return (
    <div>
      {safeTasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        safeTasks.map((task) => (
          <div key={task._id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>

            <button
              onClick={() =>
                onUpdate(task._id, {
                  status:
                    task.status === "Pending"
                      ? "Completed"
                      : "Pending",
                })
              }
            >
              Toggle Status
            </button>

            <button onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;