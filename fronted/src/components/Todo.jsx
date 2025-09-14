import React, { useEffect, useState } from "react";
import { Plus, Trash2, CheckCircle2, Circle, Calendar, Target, Sparkles, BookOpen, AlertCircle, Search, Filter } from "lucide-react";

const Todo = () => {
  const [values, setValues] = useState({
    todo: "",
  });
  
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all"); // all, completed, pending
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock email from localStorage
  const email = "user@example.com"; // In real app: JSON.parse(localStorage.getItem("nextStep"))?.email

  // Mock data for demonstration
  useEffect(() => {
    // Simulate initial data fetch
    const mockTodos = [
      { _id: "1", todo: "Complete React component design patterns", completed: false, createdAt: new Date().toISOString() },
      { _id: "2", todo: "Review JavaScript ES6+ features", completed: true, createdAt: new Date(Date.now() - 86400000).toISOString() },
      { _id: "3", todo: "Practice CSS Grid and Flexbox layouts", completed: false, createdAt: new Date(Date.now() - 172800000).toISOString() },
      { _id: "4", todo: "Build portfolio website", completed: false, createdAt: new Date(Date.now() - 259200000).toISOString() },
      { _id: "5", todo: "Learn Node.js backend development", completed: true, createdAt: new Date(Date.now() - 345600000).toISOString() },
    ];
    setTodos(mockTodos);
    setFilteredTodos(mockTodos);
  }, []);

  // Filter todos based on search and filter criteria
  useEffect(() => {
    let filtered = todos;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(todo =>
        todo.todo.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply completion filter
    if (filter === "completed") {
      filtered = filtered.filter(todo => todo.completed);
    } else if (filter === "pending") {
      filtered = filtered.filter(todo => !todo.completed);
    }

    setFilteredTodos(filtered);
  }, [todos, searchTerm, filter]);

  function ChangeHandler(e) {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });
  }

  const CreateTodos = async (e) => {
    e.preventDefault();
    if (!values.todo.trim()) return;

    setIsSubmitting(true);
    const { todo } = values;

    try {
      // Simulate API call
      setTimeout(() => {
        const newTodo = {
          _id: Date.now().toString(),
          todo: todo,
          completed: false,
          createdAt: new Date().toISOString()
        };
        
        setTodos(prev => [newTodo, ...prev]);
        setValues({ todo: "" });
        setIsSubmitting(false);
        console.log("Todo created successfully");
      }, 500);
    } catch (error) {
      console.log("Error in createTodos", error);
      setIsSubmitting(false);
    }
  };

  const DeleteTodo = async (todoId) => {
    try {
      // Simulate API call
      setTimeout(() => {
        setTodos(prev => prev.filter(todo => todo._id !== todoId));
        console.log("Todo deleted successfully");
      }, 300);
    } catch (error) {
      console.log("Error deleting todo", error);
    }
  };

  const ToggleTodo = async (todoId) => {
    try {
      // Simulate API call
      setTimeout(() => {
        setTodos(prev => prev.map(todo => 
          todo._id === todoId 
            ? { ...todo, completed: !todo.completed }
            : todo
        ));
        console.log("Todo toggled successfully");
      }, 200);
    } catch (error) {
      console.log("Error toggling todo", error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;
  const completionPercentage = todos.length > 0 ? (completedCount / todos.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 min-h-screen p-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 pt-8">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-2xl shadow-2xl">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30 animate-pulse"></div>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Learning Notes & Tasks
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Keep track of important points and tasks in your learning journey
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Tasks</p>
                  <p className="text-3xl font-bold text-white">{todos.length}</p>
                </div>
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Completed</p>
                  <p className="text-3xl font-bold text-green-400">{completedCount}</p>
                </div>
                <div className="p-3 bg-green-500/20 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Progress</p>
                  <p className="text-3xl font-bold text-purple-400">{completionPercentage.toFixed(0)}%</p>
                </div>
                <div className="p-3 bg-purple-500/20 rounded-xl">
                  <Sparkles className="w-6 h-6 text-purple-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Add Todo Form */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sticky top-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <Plus className="w-5 h-5 text-purple-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Add New Task</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="relative">
                    <textarea
                      name="todo"
                      value={values.todo}
                      onChange={ChangeHandler}
                      placeholder="Enter an important point or task you want to remember..."
                      rows={4}
                      className="w-full p-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 resize-none transition-all duration-300"
                    />
                    <div className="absolute bottom-3 right-3">
                      <div className={`text-xs px-2 py-1 rounded-full transition-colors duration-200 ${
                        values.todo.length > 100 ? 'bg-red-500/20 text-red-300' : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {values.todo.length}/200
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={CreateTodos}
                    disabled={!values.todo.trim() || isSubmitting}
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      values.todo.trim() && !isSubmitting
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg hover:shadow-purple-500/25 transform hover:scale-105'
                        : 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Adding...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Add Task
                      </>
                    )}
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-sm font-medium">Overall Progress</span>
                    <span className="text-purple-300 text-sm">{completedCount}/{todos.length}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${completionPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Todo List */}
            <div className="lg:col-span-2">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
                {/* List Header */}
                <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 p-6 border-b border-white/10">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-purple-400" />
                      Your Tasks
                    </h2>
                    
                    <div className="flex gap-3 w-full sm:w-auto">
                      {/* Search */}
                      <div className="relative flex-1 sm:flex-initial">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search tasks..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full sm:w-48 pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-sm"
                        />
                      </div>
                      
                      {/* Filter */}
                      <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-sm"
                      >
                        <option value="all" className="bg-slate-800">All</option>
                        <option value="pending" className="bg-slate-800">Pending</option>
                        <option value="completed" className="bg-slate-800">Completed</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Todo Items */}
                <div className="p-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
                  {filteredTodos.length > 0 ? (
                    <div className="space-y-4">
                      {filteredTodos.map((todo) => (
                        <div
                          key={todo._id}
                          className={`group p-5 rounded-xl border transition-all duration-300 hover:shadow-lg ${
                            todo.completed
                              ? 'bg-green-500/10 border-green-500/30 hover:border-green-500/50'
                              : 'bg-white/5 border-white/10 hover:border-purple-500/30 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <button
                              onClick={() => ToggleTodo(todo._id)}
                              className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 mt-1 ${
                                todo.completed
                                  ? 'bg-green-500 border-green-500 shadow-lg shadow-green-500/30'
                                  : 'border-gray-400 hover:border-purple-400 hover:bg-purple-400/10'
                              }`}
                            >
                              {todo.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-white" />
                              ) : (
                                <Circle className="w-4 h-4 text-transparent" />
                              )}
                            </button>
                            
                            <div className="flex-1 min-w-0">
                              <p className={`text-base leading-relaxed transition-all duration-200 ${
                                todo.completed
                                  ? 'text-green-300 line-through opacity-75'
                                  : 'text-gray-300 group-hover:text-white'
                              }`}>
                                {todo.todo}
                              </p>
                              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(todo.createdAt)}
                              </p>
                            </div>
                            
                            <button
                              onClick={() => DeleteTodo(todo._id)}
                              className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      {searchTerm || filter !== "all" ? (
                        <>
                          <Search className="w-16 h-16 text-gray-500 mb-4" />
                          <p className="text-xl text-gray-400 mb-2">No tasks found</p>
                          <p className="text-gray-500">Try adjusting your search or filter</p>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-16 h-16 text-gray-500 mb-4" />
                          <p className="text-xl text-gray-400 mb-2">No tasks yet</p>
                          <p className="text-gray-500">Add your first task to get started!</p>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(147, 51, 234, 0.5);
          border-radius: 3px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(147, 51, 234, 0.7);
        }
      `}</style>
    </div>
  );
};

export default Todo;