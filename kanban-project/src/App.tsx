import { Box, Flex, Heading } from "@radix-ui/themes";
import { CreateTaskFor } from "./components/CreateTaskForm";

function App() {
  return (
    <Box maxWidth="800px" mx="auto">
      <Box height="50px">
        <Flex align="center" gap="4" height="100%">
          <Heading as="h1" size="8" weight="light">
            React Kanban
          </Heading>
          <CreateTaskFor />
        </Flex>
      </Box>
      <Box>
        <Heading as="h2">Quadro de tarefas</Heading>
      </Box>
    </Box>
  );
}

export default App;
