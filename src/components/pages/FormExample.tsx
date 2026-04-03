import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form, FormTextField } from '@/molecules/form';
import { Button } from '@/atoms/inputs';
import { Flex } from '@/atoms/layout';

export function FormExample() {
  const [data, setData] = useState<unknown>();
  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
    },
  });
  return (
    <>
      <Form formUtils={form} onSubmit={(data) => setData(data)}>
        <Flex p={2} gap={2} column>
          <FormTextField name="name" label="Name" fullWidth />
          <FormTextField name="email" label="Email" fullWidth required />
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Flex>
      </Form>
      Submitted Data: {JSON.stringify(data)}
    </>
  );
}
