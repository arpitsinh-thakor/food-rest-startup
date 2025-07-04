'use client'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { logout, setUser } from '../store/features/userSlice'
import { useSession } from 'next-auth/react'

const AutoLogin = ({children}) => {

    const dispath = useDispatch()
    const { data: session } = useSession()

    useEffect(() => {
        const token = localStorage.getItem('token')
        
        if(token){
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
                    localStorage.removeItem('token')
                    dispath(logout())
                }
            }

            validateToken()
        }

        else if(session && session.user) {
            const user = {
                id: session.user.id,
                email: session.user.email,
                firstName: session.user.firstName,
                lastName: session.user.lastName,
                isSeller: session.user.isSeller,
                isAdmin: session.user.isAdmin,
            }
            dispath(setUser(user))
        }
        else {
            dispath(logout())
        }
    }, [session])

  return (
    <>
        {children}
    </>
  )
}

export default AutoLogin