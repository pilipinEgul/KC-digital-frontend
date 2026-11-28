'use client';

import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';

export default function SuperSettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Platform-wide preferences." />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>General</CardTitle>
        </CardHeader>
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <Field label="Platform name" htmlFor="pname">
            <Input id="pname" defaultValue="KC Digital Platform" />
          </Field>
          <Field label="Default timezone" htmlFor="tz">
            <Input id="tz" defaultValue="Asia/Manila" />
          </Field>
          <Field label="Default currency" htmlFor="cur">
            <Input id="cur" defaultValue="PHP (₱)" />
          </Field>
          <Field label="Support email" htmlFor="email">
            <Input id="email" type="email" defaultValue="support@kc.example" />
          </Field>
          <div className="sm:col-span-2">
            <Button type="submit">Save settings</Button>
          </div>
        </form>
      </Card>
    </>
  );
}
