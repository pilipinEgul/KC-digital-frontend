'use client';

import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';

export default function EmployeeProfilePage() {
  return (
    <>
      <PageHeader title="Profile" description="Your employee account details." />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Account details</CardTitle>
        </CardHeader>
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <Field label="Full name" htmlFor="name">
            <Input id="name" defaultValue="Alex Rivera" />
          </Field>
          <Field label="Employee ID" htmlFor="eid">
            <Input id="eid" defaultValue="KC-0421" />
          </Field>
          <Field label="Department" htmlFor="dept">
            <Input id="dept" defaultValue="Creative Services" />
          </Field>
          <Field label="Work email" htmlFor="email">
            <Input id="email" type="email" defaultValue="alex@kc.example" />
          </Field>
          <div className="sm:col-span-2">
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Card>
    </>
  );
}
