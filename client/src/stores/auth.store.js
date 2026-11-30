import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import loginService from '../services/login'
import userService from '../services/users'
const useAuthStore = create(
  persist(
    (set, get) => ({
      currentUser: null,

      actions: {
        login: async (credentials) => {
          const user = await loginService.login(credentials)

          set({
            currentUser: user,
          })

          return user
        },

        logout: () => {
          set({
            currentUser: null,
          })
        },
        updateProfile: async (userData) => {
          const updatedUser = await userService.updateUser(
            userData,
            get().currentUser.token
          )
          set({
            currentUser: {
            ...get().currentUser,
            ...updatedUser,
    },
          })
        },
      },
    }),
    {
      name: 'auth-storage',

      partialize: (state) => ({
        currentUser: state.currentUser,
      }),

    }
  )
)
export const useCurrentUser = () => useAuthStore(state => state.currentUser)
export const useAuthActions = () =>  useAuthStore(state => state.actions)

export default useAuthStore