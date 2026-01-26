import React, { useState, useMemo, useCallback } from 'react';
import Layout from '../components/Layout';

// Type definitions
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: string;
}

interface TodoCounts {
  total: number;
  active: number;
  completed: number;
}

type FilterType = 'all' | 'active' | 'completed';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

interface FilterButtonsProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: TodoCounts;
}

// 自定义 Hook：管理 localStorage
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`读取 ${key} 失败:`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value: T) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`保存 ${key} 失败:`, error);
    }
  }, [key]);

  return [storedValue, setValue];
}

// TodoItem 组件
function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps): React.JSX.Element {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = useCallback(() => {
    if (isEditing && editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(!isEditing);
  }, [isEditing, editText, todo.text, todo.id, onEdit]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  }, [handleEdit, todo.text]);

  return (
    <div
      className={`flex items-center space-x-3 p-3 border rounded-lg transition-all duration-200 ${todo.completed
          ? 'bg-gray-50 border-gray-200'
          : 'bg-white border-gray-300 hover:border-blue-300 hover:shadow-sm'
        }`}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0 ${todo.completed
            ? 'bg-green-600 border-green-600 text-white'
            : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
          }`}
        aria-label={todo.completed ? '标记为未完成' : '标记为已完成'}
      >
        {todo.completed && <i className="fas fa-check text-xs"></i>}
      </button>

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={handleKeyPress}
            className="w-full p-1 border border-blue-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
        ) : (
          <>
            <p
              className={`${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'} cursor-pointer`}
              onDoubleClick={() => !todo.completed && setIsEditing(true)}
              title={!todo.completed ? '双击编辑' : ''}
            >
              {todo.text}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {todo.createdAt}
            </p>
          </>
        )}
      </div>

      <div className="flex items-center space-x-2 flex-shrink-0">
        {!todo.completed && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 hover:text-blue-700 transition-colors p-1"
            aria-label="编辑"
            title="编辑"
          >
            <i className="fas fa-edit"></i>
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-500 hover:text-red-700 transition-colors p-1"
          aria-label="删除"
          title="删除"
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
}

// FilterButtons 组件
function FilterButtons({ filter, onFilterChange, counts }: FilterButtonsProps): React.JSX.Element {
  const filters: Array<{ key: FilterType; label: string; count: number }> = [
    { key: 'all', label: '全部', count: counts.total },
    { key: 'active', label: '未完成', count: counts.active },
    { key: 'completed', label: '已完成', count: counts.completed }
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === key
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
        >
          {label} ({count})
        </button>
      ))}
    </div>
  );
}

function TodoList(): React.JSX.Element {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  // 使用 useMemo 优化计算
  const { filteredTodos, counts } = useMemo(() => {
    const completedCount = todos.filter(todo => todo.completed).length;
    const activeCount = todos.length - completedCount;

    const filtered = todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });

    return {
      filteredTodos: filtered,
      counts: {
        total: todos.length,
        active: activeCount,
        completed: completedCount
      }
    };
  }, [todos, filter]);

  // 使用 useCallback 优化函数引用
  const addTodo = useCallback(() => {
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toLocaleString()
      };
      setTodos([newTodo, ...todos]);
      setInputValue('');
    }
  }, [inputValue, todos, setTodos]);

  const toggleTodo = useCallback((id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, [todos, setTodos]);

  const deleteTodo = useCallback((id: number) => {
    if (window.confirm('确定要删除这个待办事项吗？')) {
      setTodos(todos.filter(todo => todo.id !== id));
    }
  }, [todos, setTodos]);

  const editTodo = useCallback((id: number, newText: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  }, [todos, setTodos]);

  const clearCompleted = useCallback(() => {
    if (counts.completed > 0 && window.confirm(`确定要清除 ${counts.completed} 个已完成的事项吗？`)) {
      setTodos(todos.filter(todo => !todo.completed));
    }
  }, [todos, setTodos, counts.completed]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  }, [addTodo]);

  return (
    <Layout title="待办清单" icon="fas fa-tasks">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6">
          {/* 输入区域 */}
          <div className="mb-6">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="添加新的待办事项..."
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <button
                onClick={addTodo}
                disabled={!inputValue.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="添加待办事项"
              >
                <i className="fas fa-plus"></i>
              </button>
            </div>
          </div>

          {/* 筛选和操作区域 */}
          <div className="mb-6">
            <div className="mb-4">
              <FilterButtons
                filter={filter}
                onFilterChange={setFilter}
                counts={counts}
              />
            </div>

            {counts.completed > 0 && (
              <button
                onClick={clearCompleted}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
              >
                <i className="fas fa-trash mr-2"></i>
                清除已完成 ({counts.completed})
              </button>
            )}
          </div>

          {/* 待办列表 */}
          <div className="space-y-2">
            {filteredTodos.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <i className="fas fa-clipboard-list text-4xl mb-4"></i>
                <p>
                  {filter === 'all' && '暂无待办事项，开始添加你的第一个任务吧！'}
                  {filter === 'active' && '太棒了！所有任务都已完成 🎉'}
                  {filter === 'completed' && '还没有完成的任务'}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 统计信息 */}
          {todos.length > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-200 text-sm text-gray-500 text-center">
              共 {todos.length} 个任务，已完成 {counts.completed} 个，剩余 {counts.active} 个
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default TodoList;