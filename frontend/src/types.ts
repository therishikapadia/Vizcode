export type ExecutionStep = {
  step: number;
  line: string;
  variables: Record<string, any>;
  output: string;
  description: string;
};

export type TestCase = {
  input: string;
  expected_output: string;
};

export type ExecutionTrace = {
  steps: ExecutionStep[];
  test_cases: TestCase[];
  error: string | null;
};
