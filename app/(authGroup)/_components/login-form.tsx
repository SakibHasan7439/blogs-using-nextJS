"use client"

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { LoginAction } from '../_actions/loginAction'
import { useActionState, useEffect } from 'react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'


const LoginForm = () => {
  const router = useRouter();

  const [state, action, pending] = useActionState(LoginAction, false);

  useEffect(() => {
    if(!state) return;
    if(state.success){
        // toast.success(state.message || "Login successful");
        // router.push("/dashboard");
    }
    toast.error(state.message || "Login failed");
  }, [state]);

  return (
    <form action={action} className='space-y-4'>
        <Card className='p-5 space-y-4'>
            <Input type='email' name='email' placeholder='email' required />
            <Input type='password' name='password' placeholder='password' required />
            <Button type='submit' className='cursor-pointer'>
                {
                    pending ? "Submitting" : "Login"
                }
            </Button>
        </Card>
    </form>
  )
}

export default LoginForm;
