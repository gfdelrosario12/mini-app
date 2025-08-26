"use client";

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Circle, 
  Edit2, 
  Trash2, 
  Plus, 
  ExternalLink, 
  X, 
  Share2,
  User,
  MessageCircle,
  Shield,
  Save,
  Bell,
  LogOut
} from 'lucide-react';

// Mock MiniKit hooks for demonstration - replace with actual MiniKit imports
const useMiniKit = () => ({ isFrameReady: true });
const useOpenUrl = () => ({ openUrl: (url: string | URL | undefined) => window.open(url, '_blank') });
const useClose = () => ({ close: () => console.log('Closing app...') });
const useComposeCast = () => ({ composeCast: (text: any) => console.log('Composing cast:', text) });
const useViewProfile = () => ({ viewProfile: (fid: any) => console.log('Viewing profile:', fid) });
const useViewCast = () => ({ viewCast: (hash: any) => console.log('Viewing cast:', hash) });
const useAuthenticate = () => ({ 
  authenticate: () => console.log('Authenticating...'),
  isAuthenticated: true,
  user: { fid: '12345', displayName: 'John Doe' }
});
const usePrimaryButton = () => ({ 
  setPrimaryButton: (config: any) => console.log('Setting primary button:', config),
  clearPrimaryButton: () => console.log('Clearing primary button')
});
const useAddFrame = () => ({ addFrame: () => console.log('Adding frame to favorites...') });
const useNotification = () => ({ 
  requestNotification: (message: any, delay: number | undefined) => {
    setTimeout(() => alert(`Notification: ${message}`), delay);
  }
});

const TodoApp = () => {
  // MiniKit hooks integration
  const { isFrameReady } = useMiniKit();
  const { openUrl } = useOpenUrl();
  const { close } = useClose();
  const { composeCast } = useComposeCast();
  const { viewProfile } = useViewProfile();
  const { viewCast } = useViewCast();
  const { authenticate, isAuthenticated, user } = useAuthenticate();
  const { setPrimaryButton, clearPrimaryButton } = usePrimaryButton();
  const { addFrame } = useAddFrame();
  const { requestNotification } = useNotification();

  // App state
  const [tasks, setTasks] = useState([
    { 
      id: 1, 
      text: 'Design new landing page', 
      completed: false, 
      createdAt: new Date(),
      owner: 'designer_alice',
      castHash: 'cast123',
      priority: 'high'
    },
    { 
      id: 2, 
      text: 'Review code changes', 
      completed: true, 
      createdAt: new Date(Date.now() - 86400000),
      owner: 'dev_bob',
      castHash: 'cast456',
      priority: 'medium'
    }
  ]);
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [filter, setFilter] = useState('all');

  // Initialize MiniKit primary button when frame is ready
  useEffect(() => {
    if (isFrameReady) {
      setPrimaryButton({
        text: 'Quick Add',
        action: () => {
          if (newTask.trim()) {
            handleAddTask();
          }
        }
      });
    }
    
    return () => clearPrimaryButton();
  }, [isFrameReady, newTask]);

  // Task management functions
  const handleAddTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask,
        completed: false,
        createdAt: new Date(),
        owner: user?.displayName || 'Anonymous',
        castHash: `cast_${Date.now()}`,
        priority: 'medium'
      };
      setTasks([...tasks, task]);
      setNewTask('');
      
      // Schedule notification reminder for new task
      requestNotification(`Reminder: ${task.text}`, 5000);
    }
  };

  const handleToggleTask = (id) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        const updatedTask = { ...task, completed: !task.completed };
        
        // Share completed tasks via MiniKit cast composer
        if (updatedTask.completed) {
          composeCast(`✅ Just completed: "${updatedTask.text}" #productivity`);
        }
        
        return updatedTask;
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleEditTask = (id: number, newText: string) => {
    if (newText.trim()) {
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, text: newText } : task
      ));
    }
    setEditingId(null);
    setEditingText('');
  };

  const startEditing = (task: { id: any; text: any; completed?: boolean; createdAt?: Date; owner?: string; castHash?: string; priority?: string; }) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;

  // Show loading state if frame not ready
  if (!isFrameReady) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading MiniKit...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header with authentication and frame controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Todo Pro</h1>
                <p className="text-sm text-gray-500">Powered by MiniKit</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {/* useAddFrame - Save app to favorites */}
              <button
                onClick={addFrame}
                className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                title="Save to favorites"
              >
                <Save className="h-5 w-5" />
              </button>
              
              {/* useAuthenticate - User profile */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => viewProfile(user.fid)}
                    className="flex items-center space-x-2 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span className="text-sm">{user.displayName}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={authenticate}
                  className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Shield className="h-4 w-4" />
                  <span>Sign In</span>
                </button>
              )}
              
              {/* useClose - Exit app */}
              <button
                onClick={close}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Close app"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Progress indicator */}
          <div className="bg-gray-200 rounded-full h-2 mb-4">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: totalCount > 0 ? `${(completedCount / totalCount) * 100}%` : '0%' }}
            />
          </div>
          <p className="text-sm text-gray-600">
            {completedCount} of {totalCount} tasks completed
          </p>
        </div>

        {/* Task input with usePrimaryButton integration */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex space-x-3">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
              placeholder="Add a new task..."
              className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <button
              onClick={handleAddTask}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add</span>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            💡 Tip: Use the "Quick Add" primary button or press Enter
          </p>
        </div>

        {/* Filter tabs */}
        <div className="bg-white rounded-xl shadow-lg p-2 mb-6">
          <div className="flex space-x-1">
            {[
              { key: 'all', label: 'All Tasks' },
              { key: 'active', label: 'Active' },
              { key: 'completed', label: 'Completed' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === tab.key
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Task list */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <CheckCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {filter === 'completed' ? 'No completed tasks yet' : 'No tasks to show'}
              </h3>
              <p className="text-gray-500">
                {filter === 'active' ? 'All caught up! 🎉' : 'Start by adding your first task above'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`bg-white rounded-xl shadow-lg p-4 transition-all duration-200 ${
                  task.completed ? 'opacity-75' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Task completion toggle */}
                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className={`mt-1 p-1 rounded-full transition-colors ${
                      task.completed
                        ? 'text-green-600 hover:text-green-700'
                        : 'text-gray-400 hover:text-indigo-600'
                    }`}
                  >
                    {task.completed ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>

                  <div className="flex-1">
                    {editingId === task.id ? (
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleEditTask(task.id, editingText);
                            }
                            if (e.key === 'Escape') {
                              setEditingId(null);
                            }
                          }}
                          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          autoFocus
                        />
                        <button
                          onClick={() => handleEditTask(task.id, editingText)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className={`font-medium ${
                          task.completed ? 'line-through text-gray-500' : 'text-gray-900'
                        }`}>
                          {task.text}
                        </p>
                        
                        {/* Task metadata with MiniKit integrations */}
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                          <span>Created: {task.createdAt.toLocaleDateString()}</span>
                          
                          {/* useViewProfile - View task owner */}
                          <button
                            onClick={() => viewProfile(task.owner)}
                            className="flex items-center space-x-1 hover:text-indigo-600 transition-colors"
                          >
                            <User className="h-3 w-3" />
                            <span>{task.owner}</span>
                          </button>
                          
                          {/* useViewCast - View related cast */}
                          <button
                            onClick={() => viewCast(task.castHash)}
                            className="flex items-center space-x-1 hover:text-indigo-600 transition-colors"
                          >
                            <MessageCircle className="h-3 w-3" />
                            <span>Cast</span>
                          </button>
                          
                          {/* useOpenUrl - Open external link example */}
                          <button
                            onClick={() => openUrl(`https://example.com/task/${task.id}`)}
                            className="flex items-center space-x-1 hover:text-indigo-600 transition-colors"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>Details</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Task actions */}
                  {editingId !== task.id && (
                    <div className="flex items-center space-x-2">
                      {/* useComposeCast - Share task */}
                      <button
                        onClick={() => composeCast(`Working on: "${task.text}" #productivity #minikit`)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Share task"
                      >
                        <Share2 className="h-4 w-4" />
                      </button>
                      
                      {/* useNotification - Set reminder */}
                      <button
                        onClick={() => requestNotification(`Reminder: ${task.text}`, 3000)}
                        className="p-2 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors"
                        title="Set reminder"
                      >
                        <Bell className="h-4 w-4" />
                      </button>
                      
                      {/* Edit task */}
                      <button
                        onClick={() => startEditing(task)}
                        className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Edit task"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      
                      {/* Delete task */}
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete task"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with MiniKit integration info */}
        <div className="mt-8 text-center text-xs text-gray-500 space-y-2">
          <p>🔗 All MiniKit hooks integrated:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'useMiniKit', 'useOpenUrl', 'useClose', 'useComposeCast',
              'useViewProfile', 'useViewCast', 'useAuthenticate', 'usePrimaryButton',
              'useAddFrame', 'useNotification'
            ].map((hook) => (
              <span key={hook} className="px-2 py-1 bg-gray-100 rounded text-xs">
                {hook}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;