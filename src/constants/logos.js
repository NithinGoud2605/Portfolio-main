/*
  Skill groups for the portfolio skills section, kept in step with the
  TECHNICAL SKILLS block of public/assets/Resume.pdf.
  Every `file` must exist in public/assets/Logos/.
*/

// 1. Languages
export const programmingLanguages = [
  { name: 'python', file: 'python.svg', display: 'Python' },
  { name: 'typescript', file: 'typescript.svg', display: 'TypeScript' },
  { name: 'javascript', file: 'javascript.svg', display: 'JavaScript' },
  { name: 'java', file: 'java.svg', display: 'Java' },
  { name: 'cpp', file: 'c++.svg', display: 'C++' },
  { name: 'sql', file: 'sql.svg', display: 'SQL' },
];

// 2. Frameworks
export const frameworks = [
  { name: 'react', file: 'react.svg', display: 'React' },
  { name: 'nextjs', file: 'nextjs.svg', display: 'Next.js' },
  { name: 'nodejs', file: 'nodejs.svg', display: 'Node.js' },
  { name: 'express', file: 'express.svg', display: 'Express' },
  { name: 'django', file: 'django.svg', display: 'Django' },
];

// 3. AI/ML
export const aiMlFrameworks = [
  { name: 'llm', file: 'llm.svg', display: 'LLM Integrations' },
  { name: 'agents', file: 'agents.svg', display: 'AI Agents' },
  { name: 'rag', file: 'rag.svg', display: 'RAG' },
  { name: 'langchain', file: 'langchain.svg', display: 'LangChain' },
  { name: 'scikit-learn', file: 'scikit-learn.svg', display: 'scikit-learn' },
  { name: 'xgboost', file: 'xgboost.svg', display: 'XGBoost' },
  { name: 'pytorch', file: 'pytorch.svg', display: 'PyTorch' },
  { name: 'tensorflow', file: 'tensorflow.svg', display: 'TensorFlow' },
];

// 4. Databases & Messaging
export const dataStreaming = [
  { name: 'postgresql', file: 'postgresql.svg', display: 'PostgreSQL' },
  { name: 'mongodb', file: 'mongodb.svg', display: 'MongoDB' },
  { name: 'mysql', file: 'mysql.svg', display: 'MySQL' },
  { name: 'redis', file: 'redis.svg', display: 'Redis' },
  { name: 'kafka', file: 'kafka.svg', display: 'Kafka' },
  { name: 'websockets', file: 'websocket.svg', display: 'WebSockets' },
  { name: 'socketio', file: 'socketio.svg', display: 'Socket.io' },
  { name: 'graphql', file: 'graphql.svg', display: 'GraphQL' },
];

// 5. Cloud & DevOps
export const cloudDevOpsTools = [
  { name: 'aws', file: 'aws.svg', display: 'AWS' },
  { name: 'docker', file: 'docker.svg', display: 'Docker' },
  { name: 'kubernetes', file: 'kubernetes.svg', display: 'Kubernetes' },
  { name: 'terraform', file: 'terraform.svg', display: 'Terraform' },
  { name: 'github-actions', file: 'github-actions.svg', display: 'GitHub Actions' },
  { name: 'rest', file: 'rest.svg', display: 'REST APIs' },
  { name: 'git', file: 'git.svg', display: 'Git' },
  { name: 'github', file: 'Github.svg', display: 'GitHub' },
];

// Master list used by floating-logo field
export const logos = [
  ...programmingLanguages,
  ...frameworks,
  ...aiMlFrameworks,
  ...dataStreaming,
  ...cloudDevOpsTools,
];
