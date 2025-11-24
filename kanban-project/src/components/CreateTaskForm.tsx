import { PlusIcon } from "@radix-ui/react-icons";
import {
  Badge,
  Box,
  Button,
  Dialog,
  Flex,
  RadioGroup,
  Text,
  TextArea,
  TextField,
} from "@radix-ui/themes";
import { FormEventHandler } from "react";

import { z } from "zod";

const CreateTaskSchema = z.object({
  title: z.string(),
  description: z.string(),
  status: z.enum(["todo", "doing", "done"]),
  priority: z.enum(["low", "medium", "high"]),
});

export const CreateTaskFor: React.FC = () => {
  const handleSubmit: FormEventHandler<HTMLFormElement> = async (ev) => {
    ev.preventDefault();

    const formData = new FormData(ev.currentTarget);
    const title = formData.get("title");
    const description = formData.get("description");
    const status = formData.get("status");
    const priority = formData.get("priority");

    ev.currentTarget.reset();

    const taskData = CreateTaskSchema.parse({
      title,
      description,
      status,
      priority,
    });
    alert(JSON.stringify(taskData));
  };
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button>
          <PlusIcon />
          Nova tarefa
        </Button>
      </Dialog.Trigger>
      <Dialog.Content maxWidth="32rem">
        <Dialog.Title>Nova Tarefa</Dialog.Title>
        <Dialog.Description size="2" mb={"4"}>
          Adicione novas tarefas para o quadro.
        </Dialog.Description>
        <form onSubmit={handleSubmit}>
          <Flex direction="column" gap="4">
            <Box maxWidth="32rem">
              <Box mb="2">
                <Text as="label" htmlFor="title">
                  Título
                </Text>
              </Box>

              <TextField.Root
                placeholder="Defina um título"
                name="title"
                id="title"
              ></TextField.Root>
            </Box>
            <Box maxWidth="32rem">
              <Box mb="2">
                <Text as="label" htmlFor="title">
                  Título
                </Text>
              </Box>

              <TextArea
                placeholder="Descreva a tarefa"
                name="description"
                id="description"
                required
              />
            </Box>

            <Flex gap={"8"}>
              <Box>
                <Text as="div" mb={"2"}>
                  Situação
                </Text>
                <RadioGroup.Root name="status" defaultValue="todo">
                  <Badge color="gray">
                    <RadioGroup.Item value="todo">Para Fazer</RadioGroup.Item>
                  </Badge>
                  <Badge color="yellow">
                    <RadioGroup.Item value="doing">
                      Em Progresso
                    </RadioGroup.Item>
                  </Badge>
                  <Badge color="green">
                    <RadioGroup.Item value="done">Concluída</RadioGroup.Item>
                  </Badge>
                </RadioGroup.Root>
              </Box>
              <Box>
                <Text as="div" mb={"2"}>
                  Prioridade
                </Text>
                <RadioGroup.Root name="priority" defaultValue="low">
                  <Badge color="sky">
                    <RadioGroup.Item value="low">Baixa</RadioGroup.Item>
                  </Badge>
                  <Badge color="amber">
                    <RadioGroup.Item value="medium">Média</RadioGroup.Item>
                  </Badge>
                  <Badge color="tomato">
                    <RadioGroup.Item value="high">Alta</RadioGroup.Item>
                  </Badge>
                </RadioGroup.Root>
              </Box>
            </Flex>

            <Flex gap="2" justify={"end"}>
              <Dialog.Close>
                <Button color="gray" variant="soft">
                  Cancelar
                </Button>
              </Dialog.Close>
              <Button type="submit">Criar Tarefa</Button>
            </Flex>
          </Flex>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};
