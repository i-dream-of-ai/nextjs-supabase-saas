'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { forgotPassword } from '@/app/auth/actions';
import { useActionState } from 'react';
export default function ForgotPasswordForm() {
  const initialState = {
    message: '',
  };
  const [formState, formAction] = useActionState(forgotPassword, initialState);
  return (
    <>
      <form action={formAction}>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" name="email" required />
        </div>
        <Button className="mt-4 w-full" type="submit">
          Reset Password
        </Button>
        {formState?.message && (
          <p className="py-2 text-center text-sm text-red-500">{formState.message}</p>
        )}
      </form>
    </>
  );
}
