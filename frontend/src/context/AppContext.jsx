import React, { createContext, useContext, useReducer, useEffect } from 'react';
import apiService from '../services/api';

// Initial state
const initialState = {
  // Authentication
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,
  
  // Data
  posts: [],
  popularPosts: [],
  latestPosts: [],
  teamMembers: [],
  
  // UI State
  error: null,
  success: null,
};

// Action types
const ActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_SUCCESS: 'SET_SUCCESS',
  CLEAR_MESSAGES: 'CLEAR_MESSAGES',
  
  // Auth actions
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGOUT: 'LOGOUT',
  SET_USER: 'SET_USER',
  
  // Data actions
  SET_POSTS: 'SET_POSTS',
  SET_POPULAR_POSTS: 'SET_POPULAR_POSTS',
  SET_LATEST_POSTS: 'SET_LATEST_POSTS',
  SET_TEAM_MEMBERS: 'SET_TEAM_MEMBERS',
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload };
      
    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload, success: null };
      
    case ActionTypes.SET_SUCCESS:
      return { ...state, success: action.payload, error: null };
      
    case ActionTypes.CLEAR_MESSAGES:
      return { ...state, error: null, success: null };
      
    case ActionTypes.LOGIN_SUCCESS:
      // Save user and token to localStorage
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
      console.log('✅ Login successful, user data saved to localStorage');
      
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        error: null,
      };
      
    case ActionTypes.LOGOUT:
      // Clear localStorage
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
      };
      
    case ActionTypes.SET_USER:
      return { ...state, user: action.payload };
      
    case ActionTypes.SET_POSTS:
      return { ...state, posts: action.payload };
      
    case ActionTypes.SET_POPULAR_POSTS:
      return { ...state, popularPosts: action.payload };
      
    case ActionTypes.SET_LATEST_POSTS:
      return { ...state, latestPosts: action.payload };
      
    case ActionTypes.SET_TEAM_MEMBERS:
      return { ...state, teamMembers: action.payload };
      
    default:
      return state;
  }
};

// Create context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize authentication on app load
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || 'null');
      
      console.log('🔐 Auth initialization:', { hasToken: !!token, hasUser: !!user });
      
      if (token && user) {
        // We have both token and user in localStorage, so we're authenticated
        // Set the token in API service
        apiService.setToken(token);
        console.log('✅ User authenticated from localStorage');
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
        return;
      }
      
      if (token && !user) {
        // We have a token but no user data, try to fetch user data
        try {
          dispatch({ type: ActionTypes.SET_LOADING, payload: true });
          // Set token in API service first
          apiService.setToken(token);
          const response = await apiService.getMe();
          dispatch({ type: ActionTypes.SET_USER, payload: response.data.user });
        } catch (error) {
          console.error('Auth initialization failed:', error);
          dispatch({ type: ActionTypes.LOGOUT });
        } finally {
          dispatch({ type: ActionTypes.SET_LOADING, payload: false });
        }
      }
    };

    initAuth();
  }, []); // Remove state.token dependency to prevent infinite loops

  // Actions
  const actions = {
    // Authentication
    login: async (email, password) => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        const response = await apiService.login(email, password);
        
        // Set token in API service
        apiService.setToken(response.data.token);
        
        // Dispatch login success (this will also save to localStorage)
        dispatch({ 
          type: ActionTypes.LOGIN_SUCCESS, 
          payload: response.data 
        });
        
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      } finally {
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      }
    },

    register: async (name, email, password) => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        const response = await apiService.register(name, email, password);
        
        // Set token in API service
        apiService.setToken(response.data.token);
        
        // Dispatch login success (this will also save to localStorage)
        dispatch({ 
          type: ActionTypes.LOGIN_SUCCESS, 
          payload: response.data 
        });
        
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      } finally {
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      }
    },

    logout: async () => {
      try {
        await apiService.logout();
      } catch (error) {
        console.error('Logout error:', error);
      } finally {
        // Clear token from API service
        apiService.setToken(null);
        // Dispatch logout (this will also clear localStorage)
        dispatch({ type: ActionTypes.LOGOUT });
      }
    },

    // Data fetching
    fetchPosts: async (params = {}) => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        const response = await apiService.getPosts(params);
        dispatch({ type: ActionTypes.SET_POSTS, payload: response.data });
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      } finally {
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      }
    },

    fetchPost: async (id) => {
      try {
        const response = await apiService.getPost(id);
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    fetchPopularPosts: async () => {
      try {
        const response = await apiService.getPopularPosts();
        dispatch({ type: ActionTypes.SET_POPULAR_POSTS, payload: response.data });
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    fetchLatestPosts: async () => {
      try {
        const response = await apiService.getLatestPosts();
        dispatch({ type: ActionTypes.SET_LATEST_POSTS, payload: response.data });
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    fetchTeamMembers: async () => {
      try {
        const response = await apiService.getTeamMembers();
        dispatch({ type: ActionTypes.SET_TEAM_MEMBERS, payload: response.data });
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    submitContactForm: async (formData) => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        const response = await apiService.submitContactForm(formData);
        dispatch({ type: ActionTypes.SET_SUCCESS, payload: 'Message sent successfully!' });
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      } finally {
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      }
    },

    fetchContacts: async () => {
      try {
        const response = await apiService.getContacts();
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    // Post management
    createPost: async (postData) => {
      try {
        const response = await apiService.createPost(postData);
        await actions.fetchPosts(); // Refresh posts
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    updatePost: async (id, postData) => {
      try {
        const response = await apiService.updatePost(id, postData);
        await actions.fetchPosts(); // Refresh posts
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    deletePost: async (id) => {
      try {
        const response = await apiService.deletePost(id);
        await actions.fetchPosts(); // Refresh posts
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    // Team management
    createTeamMember: async (memberData) => {
      try {
        const response = await apiService.createTeamMember(memberData);
        await actions.fetchTeamMembers(); // Refresh team
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    updateTeamMember: async (id, memberData) => {
      try {
        const response = await apiService.updateTeamMember(id, memberData);
        await actions.fetchTeamMembers(); // Refresh team
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    deleteTeamMember: async (id) => {
      try {
        const response = await apiService.deleteTeamMember(id);
        await actions.fetchTeamMembers(); // Refresh team
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        throw error;
      }
    },

    // UI actions
    clearMessages: () => {
      dispatch({ type: ActionTypes.CLEAR_MESSAGES });
    },

    setError: (error) => {
      dispatch({ type: ActionTypes.SET_ERROR, payload: error });
    },
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
