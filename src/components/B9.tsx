import React, { Component } from "react";

type Task = {
  id: number;
  taskName: string;
  completed: boolean;
};

type InitialState = {
  tasks: Task[];
  newTaskName: string;
  editingId: number | null;
  editingName: string;
  showDeleteConfirm: boolean;
  deleteTaskId: number | null;
};

export default class B9 extends Component<object, InitialState> {
  constructor(props: object) {
    super(props);
    this.state = {
      tasks: [
        { id: 1, taskName: "Nhiem vu 1", completed: true },
        { id: 2, taskName: "Nhiem vu 2", completed: true },
        { id: 3, taskName: "Nhiem vu 3", completed: false },
      ],
      newTaskName: "",
      editingId: null,
      editingName: "",
      showDeleteConfirm: false,
      deleteTaskId: null,
    };
  }

  componentDidMount() {
    const data = localStorage.getItem("tasks_b9") || "[]";
    let tasks: Task[] = [];
    const result = JSON.parse(data);
    if (Array.isArray(result)) {
      tasks = result;
    }
    this.setState({ tasks });
  }

  componentDidUpdate(prevProps: object, prevState: InitialState) {
    if (prevState.tasks !== this.state.tasks) {
      localStorage.setItem("tasks_b9", JSON.stringify(this.state.tasks));
    }
  }

  handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ newTaskName: e.target.value });
  };

  handleAddTask = () => {
    const { newTaskName, tasks } = this.state;
    if (newTaskName.trim() === "") return;

    const newTask: Task = {
      id: Date.now(),
      taskName: newTaskName,
      completed: false,
    };

    this.setState({
      tasks: [...tasks, newTask],
      newTaskName: "",
    });
  };

  handleToggleComplete = (id: number) => {
    const updatedTasks = this.state.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.setState({ tasks: updatedTasks });
  };

  confirmDeleteTask = (id: number) => {
    this.setState({ showDeleteConfirm: true, deleteTaskId: id });
  };

  handleDeleteTask = () => {
    const { deleteTaskId, tasks } = this.state;
    const updatedTasks = tasks.filter((task) => task.id !== deleteTaskId);
    this.setState({
      tasks: updatedTasks,
      showDeleteConfirm: false,
      deleteTaskId: null,
    });
  };

  handleCancelDelete = () => {
    this.setState({ showDeleteConfirm: false, deleteTaskId: null });
  };

  handleEditTask = (id: number, name: string) => {
    this.setState({ editingId: id, editingName: name });
  };

  handleChangeEditingName = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ editingName: e.target.value });
  };

  handleSaveTask = (id: number) => {
    const updatedTasks = this.state.tasks.map((task) =>
      task.id === id ? { ...task, taskName: this.state.editingName } : task
    );
    this.setState({ tasks: updatedTasks, editingId: null, editingName: "" });
  };

  render() {
    const { tasks, newTaskName, editingId, editingName, showDeleteConfirm } =
      this.state;
    const completedCount = tasks.filter((t) => t.completed).length;

    return (
      <div>
        <h1>DANH SÁCH CÔNG VIỆC</h1>
        <input
          type="text"
          value={newTaskName}
          onChange={this.handleInputChange}
          placeholder="thêm công việc"
        />
        <button onClick={this.handleAddTask}>Thêm</button>

        <ul>
          {tasks.map((item) => (
            <li key={item.id}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => this.handleToggleComplete(item.id)}
              />
              {editingId === item.id ? (
                <>
                  <input
                    type="text"
                    value={editingName}
                    onChange={this.handleChangeEditingName}
                  />
                  <button onClick={() => this.handleSaveTask(item.id)}>
                    Cập nhật
                  </button>
                </>
              ) : (
                <>
                  <span
                    style={{
                      textDecoration: item.completed ? "line-through" : "none",
                    }}
                  >
                    {item.taskName}
                  </span>
                  <button
                    onClick={() => this.handleEditTask(item.id, item.taskName)}
                  >
                    Sửa
                  </button>
                </>
              )}
              <button onClick={() => this.confirmDeleteTask(item.id)}>
                Xóa
              </button>
            </li>
          ))}
        </ul>

        <p>
          Công việc hoàn thành: {completedCount} / {tasks.length}
        </p>

        {showDeleteConfirm && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: "white",
                padding: 20,
                borderRadius: 8,
                minWidth: 300,
              }}
            >
              <h3>Xác nhận</h3>
              <p>Bạn có xác nhận xóa công việc này không?</p>
              <div
                style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}
              >
                <button onClick={this.handleCancelDelete}>Hủy</button>
                <button
                  onClick={this.handleDeleteTask}
                  style={{ background: "red", color: "white" }}
                >
                  Xóa
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}
