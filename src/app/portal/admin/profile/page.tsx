'use client';

import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';

export default function AdminProfilePage() {
  return (
    <>
      <PageHeader title="Profile" description="Your administrator account details." />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Account details</CardTitle>
        </CardHeader>
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <Field label="Full name" htmlFor="name">
            <Input id="name" defaultValue="Maria Santos" />
          </Field>
          <Field label="Role" htmlFor="role">
            <Input id="role" defaultValue="Administrator" />
          </Field>
          <Field label="Work email" htmlFor="email">
            <Input id="email" type="email" defaultValue="maria@kc.example" />
          </Field>
          <Field label="Phone" htmlFor="phone">
            <Input id="phone" defaultValue="+63 900 000 0000" />
          </Field>
          <div className="sm:col-span-2">
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Card>
    </>
  );
}
