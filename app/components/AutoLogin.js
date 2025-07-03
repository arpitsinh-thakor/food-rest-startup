'use client'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { logout, setUser } from '../store/features/userSlice'

const AutoLogin = ({children}) => {

    const dispath = useDispatch()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if(!token) {return}

        const validateToken = async () => {
            try {
                const response = await fetch('/api/auth/validate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    }
                })
                if(!response.ok) {throw new Error('Token validation failed')}

                const data = await response.json()
                if(data.valid) {
                    dispath(setUser(data.user))
                } else {
                    localStorage.removeItem('token')
                }
            }
            catch (error) {
                console.error('Error validating token:', error)
                dispath(logout())
            }
        }

        validateToken()
    }, [])

  return (
    <>
        {children}
    </>
  )
}

export default AutoLogin