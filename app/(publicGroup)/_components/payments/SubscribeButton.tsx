"use client"

import { Button } from '@/components/ui/button'
import React, { useActionState, useEffect } from 'react'
import { toast } from 'sonner';
import { subscribePremium } from '../../_actions/subscribePremium';

const SubscribeButton = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [ state, action, pending ] = useActionState(subscribePremium, null);

  useEffect(() => {
    if(!state)return;
    if(!state.success){
        toast.success(state.success || "Failed to start checkout");
    }
  }, [state]);
  return (
    <form action={action}>
        <Button type='submit' disabled={pending} className='w-full'>
            {pending ? "Redirecting..." : "Subscribe Now"}
        </Button>
    </form>
  )
}

export default SubscribeButton
