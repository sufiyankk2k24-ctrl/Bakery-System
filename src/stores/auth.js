import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { supabase } from '../services/supabase.js';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);

  // Initialize from Supabase natively
  supabase.auth.getSession().then(({ data: { session } }) => {
    if (session?.user) {
      user.value = session.user;
    }
  });

  supabase.auth.onAuthStateChange((_event, session) => {
    if (session?.user) {
      user.value = session.user;
    } else {
      user.value = null;
    }
  });

  const isAuthenticated = computed(() => !!user.value);
  const isAdmin = computed(() => user.value?.user_metadata?.role === 'admin' || user.value?.role === 'admin');
  const isCustomer = computed(() => user.value?.user_metadata?.role === 'customer' || user.value?.role === 'customer' || !user.value);
  const userRole = computed(() => user.value?.user_metadata?.role || user.value?.role || 'guest');
  const userSubRole = computed(() => user.value?.user_metadata?.subRole || user.value?.subRole || 'Customer');

  const login = async (email, password, role = 'customer') => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) throw error;
    return { success: true };
  };

  const register = async (name, email, password, phone, role = 'customer') => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, phone, role, subRole: role === 'admin' ? 'Manager' : 'Customer' }
      }
    });
    if (error) throw error;
    return { success: true };
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn('Signout failed', err);
    }
    user.value = null;
  };

  return {
    user,
    isAuthenticated,
    isAdmin,
    isCustomer,
    userRole,
    userSubRole,
    login,
    register,
    logout
  };
});
