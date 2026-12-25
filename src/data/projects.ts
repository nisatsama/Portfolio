export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  type: "client" | "service" | "database" | "queue" | "sandbox" | "external";
}

export interface ArchitectureConnection {
  from: string;
  to: string;
  label: string;
  protocol?: string;
}

export interface ArchitectureDiagram {
  type: "pipeline" | "distributed" | "client-server" | "event-driven";
  description: string;
  nodes: ArchitectureNode[];
  connections: ArchitectureConnection[];
  flowSteps: string[];
}

export interface ProjectTechStack {
  languageAndFramework: string[];
  databaseAndMessaging: string[];
  infrastructureAndTesting: string[];
  all: string[];
}

export interface EngineeringNotes {
  title: string;
  description: string;
  architecturalPatterns: string[];
  dataFlow: string[];
  concurrencyAndConsistency: string[];
  securityImplementation: string[];
  failureHandling: string[];
  designTradeoffs: string[];
  knownLimitations?: string[];
}

export interface Project {
  id: string;
  number: string;
  name: string;
  title: string;
  category:
    | "FLAGSHIP BACKEND"
    | "DISTRIBUTED SYSTEMS"
    | "FULL-STACK BACKEND"
    | "REAL-TIME FULL-STACK"
    | "FULL-STACK APPLICATION"
    | "AI INTEGRATION";
  group: "primary" | "fullstack" | "additional";
  isFlagship?: boolean;
  tagline: string;
  problemStatement: string;
  whyBuilt: string;
  stack: ProjectTechStack;
  implementationHighlights: string[];
  verifiedCapabilities: string[];
  engineeringNotes: EngineeringNotes;
  architectureDiagram: ArchitectureDiagram;
  githubUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "hookforge",
    number: "01",
    name: "HookForge",
    title: "Distributed Webhook Delivery Infrastructure",
    category: "FLAGSHIP BACKEND",
    group: "primary",
    isFlagship: true,
    tagline:
      "A multi-tenant webhook delivery platform built with Java 21 and Spring Boot. Provides durable event ingestion, asynchronous Kafka-based processing, endpoint-specific delivery tracking, persistent retries, failure recovery, and a React developer console.",
    problemStatement:
      "Applications integrating with third-party services need a reliable way to deliver event notifications despite network failures, endpoint downtime, and consumer errors. HookForge provides a centralized webhook delivery infrastructure that handles event persistence, routing, delivery attempts, retries, and operational visibility.",
    whyBuilt:
      "Built to explore distributed backend reliability and event-driven architecture, focusing on the Transactional Outbox pattern, Kafka-based asynchronous processing, concurrent delivery coordination, tenant isolation, cryptographic request signing, and recovery of failed or abandoned deliveries.",
    stack: {
      languageAndFramework: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "React",
        "TypeScript",
      ],
      databaseAndMessaging: [
        "PostgreSQL",
        "Apache Kafka",
        "Flyway",
      ],
      infrastructureAndTesting: [
        "Docker",
        "Docker Compose",
        "JUnit 5",
        "Mockito",
        "Testcontainers",
        "Tailwind CSS",
      ],
      all: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "PostgreSQL",
        "Apache Kafka",
        "React",
        "TypeScript",
        "Docker",
        "JUnit 5",
        "Mockito",
        "Testcontainers",
      ],
    },
    implementationHighlights: [
      "Transactional Outbox pattern for durable event persistence and reliable Kafka publishing",
      "Asynchronous event distribution through Apache Kafka and consumer-based delivery processing",
      "Concurrent delivery coordination using PostgreSQL row-level locking and processing ownership",
      "Persistent retry scheduling, abandoned-task recovery, and manual delivery replay",
      "Tenant-scoped API-key authentication, HMAC-SHA256 request signing, and AES-GCM secret encryption",
      "React and TypeScript developer console for endpoint management, event inspection, delivery history, and operational metrics",
    ],
    verifiedCapabilities: [
      "Transactional Outbox Publishing: Persists events durably in PostgreSQL before publishing asynchronously to Apache Kafka.",
      "Asynchronous Kafka Processing: Distributes webhook events to consumer-based delivery workers.",
      "Concurrent Delivery Coordination: Uses PostgreSQL row-level locking and processing ownership across workers.",
      "Retry & Recovery Pipeline: Supports persistent retry scheduling, abandoned-task recovery, and manual delivery replay.",
      "Tenant Isolation & Security: Enforces tenant-scoped API-key authentication, HMAC-SHA256 request signing, and AES-GCM secret encryption.",
      "Developer Console: React and TypeScript console for endpoint management, event inspection, delivery history, and operational metrics.",
    ],
    engineeringNotes: {
      title: "Architecture & Engineering Decisions",
      description:
        "Designed around the Transactional Outbox pattern, Kafka-based asynchronous delivery, and PostgreSQL row-level locking for reliable multi-tenant webhook delivery.",
      architecturalPatterns: [
        "Transactional Outbox Pattern: Guarantees durable event persistence alongside outbox records before Kafka publishing.",
        "Event-Driven Processing: Decouples ingestion from outbound HTTP delivery via Apache Kafka consumers.",
        "Multi-Tenant Isolation: Scopes API keys, endpoints, and delivery history per tenant.",
      ],
      dataFlow: [
        "1. Client submits webhook event using tenant-scoped API-key authentication.",
        "2. Spring Boot persists the event and outbox record transactionally in PostgreSQL.",
        "3. Outbox publisher emits the event asynchronously to Apache Kafka.",
        "4. Delivery consumer claims endpoint deliveries using PostgreSQL row-level locking.",
        "5. Payload is signed with HMAC-SHA256 and dispatched; status, retries, and history are recorded.",
      ],
      concurrencyAndConsistency: [
        "PostgreSQL row-level locking and processing ownership coordinate concurrent delivery workers.",
        "Flyway manages repeatable schema migrations for events, endpoints, and delivery tracking.",
      ],
      securityImplementation: [
        "Tenant-scoped API-key authentication via Spring Security.",
        "HMAC-SHA256 cryptographic request signing for outbound webhook payloads.",
        "AES-GCM secret encryption for stored endpoint signing secrets.",
      ],
      failureHandling: [
        "Persistent retry scheduling handles transient endpoint downtime and consumer errors.",
        "Abandoned-task recovery reclaims stuck deliveries and supports manual delivery replay.",
      ],
      designTradeoffs: [
        "Uses PostgreSQL row-level locking and an outbox table for durability and consistency at the cost of additional polling and coordination overhead.",
      ],
    },
    architectureDiagram: {
      type: "event-driven",
      description:
        "Multi-tenant event-driven webhook delivery pipeline pairing Transactional Outbox persistence with Apache Kafka consumers and PostgreSQL locking",
      nodes: [
        { id: "console", label: "React Console", sublabel: "TypeScript Developer UI", type: "client" },
        { id: "api", label: "Ingestion API", sublabel: "Spring Boot & Security", type: "service" },
        { id: "postgres", label: "PostgreSQL", sublabel: "Outbox & Delivery State", type: "database" },
        { id: "kafka", label: "Apache Kafka", sublabel: "Async Event Distribution", type: "queue" },
        { id: "worker", label: "Delivery Workers", sublabel: "HMAC Signing & Retries", type: "service" },
        { id: "target", label: "Tenant Endpoints", sublabel: "External HTTPS Targets", type: "external" },
      ],
      connections: [
        { from: "console", to: "api", label: "Manage Endpoints & Replay", protocol: "HTTPS / REST" },
        { from: "api", to: "postgres", label: "Persist Event & Outbox", protocol: "JDBC / JPA" },
        { from: "postgres", to: "kafka", label: "Outbox Publish", protocol: "Kafka Protocol" },
        { from: "kafka", to: "worker", label: "Consume Events", protocol: "Consumer Group" },
        { from: "worker", to: "target", label: "Signed Webhook POST", protocol: "HTTPS / HMAC-SHA256" },
      ],
      flowSteps: [
        "Tenant client ingests an event through the authenticated Spring Boot API",
        "Event and outbox entry are persisted atomically in PostgreSQL",
        "Outbox records are published asynchronously to Apache Kafka topics",
        "Delivery consumers claim tasks using PostgreSQL row-level locking",
        "Workers dispatch HMAC-SHA256 signed requests and manage persistent retries or recovery",
      ],
    },
    liveUrl: "https://hook-forge-ten.vercel.app/",
    githubUrl: "https://github.com/nisatsama/hookforge",
  },
  {
    id: "shelfsense",
    number: "02",
    name: "ShelfSense",
    title: "Retail Inventory Intelligence & Demand Forecasting Platform",
    category: "FULL-STACK APPLICATION",
    group: "primary",
    tagline:
      "A full-stack retail inventory management and intelligence platform built with Java Spring Boot, React, PostgreSQL, and Python ML. Supports multi-location inventory operations, stock reservations, procurement, inventory transfers, historical-sales-based demand forecasting, and replenishment recommendations.",
    problemStatement:
      "Retailers need to coordinate inventory across warehouses, distribution centres, and stores while preventing inconsistent stock updates, managing procurement, and anticipating future demand. ShelfSense brings these workflows together through transactional inventory management, demand forecasting, and replenishment intelligence.",
    whyBuilt:
      "Built to explore real-world retail operations and backend engineering, combining transactional inventory management, concurrency control, procurement workflows, and an independently deployed Python forecasting service integrated with a Java Spring Boot application.",
    stack: {
      languageAndFramework: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "React",
        "TypeScript",
        "Python",
        "FastAPI",
      ],
      databaseAndMessaging: [
        "PostgreSQL 16",
        "Hibernate",
        "Flyway",
      ],
      infrastructureAndTesting: [
        "Docker",
        "Docker Compose",
        "Nginx",
        "JUnit 5",
        "Mockito",
        "Pandas",
        "NumPy",
        "scikit-learn",
        "Joblib",
        "Tailwind CSS",
      ],
      all: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Python",
        "FastAPI",
        "Pandas",
        "NumPy",
        "scikit-learn",
        "Joblib",
        "Docker",
        "JUnit 5",
        "Flyway",
      ],
    },
    implementationHighlights: [
      "Multi-location inventory management across warehouses, distribution centres, and retail stores",
      "Transactional inventory ledger with stock adjustments, reservations, transfers, and procurement workflows",
      "Optimistic and pessimistic locking with database constraints to maintain inventory consistency and prevent invalid stock allocations",
      "Purchase order management, supplier tracking, partial goods receipts, and inventory replenishment workflows",
      "Independent Python FastAPI forecasting service using historical sales data, feature engineering, and a HistGradientBoosting model",
      "Spring Boot integration with the forecasting service and persisted demand forecasts",
      "Replenishment recommendations based on forecast demand, safety stock, reorder points, and supplier lead times",
    ],
    verifiedCapabilities: [
      "Multi-Location Inventory: Coordinates stock across warehouses, distribution centres, and retail stores.",
      "Transactional Inventory Ledger: Tracks stock adjustments, reservations, transfers, and procurement workflows.",
      "Concurrency Control: Uses optimistic and pessimistic locking alongside PostgreSQL constraints to prevent invalid stock allocations.",
      "Procurement Workflows: Supports purchase order management, supplier tracking, partial goods receipts, and replenishment.",
      "Demand Forecasting Service: Independent Python FastAPI service built with Pandas, NumPy, scikit-learn (HistGradientBoosting), and Joblib.",
      "Replenishment Intelligence: Generates recommendations using forecast demand, safety stock, reorder points, and supplier lead times.",
    ],
    engineeringNotes: {
      title: "Architecture & Engineering Decisions",
      description:
        "Pairs a transactional Java Spring Boot inventory core with an independently deployed Python FastAPI forecasting microservice backed by PostgreSQL 16.",
      architecturalPatterns: [
        "Service Decomposition: Separates core transactional inventory operations (Spring Boot) from ML demand forecasting (FastAPI).",
        "Transactional Ledger Pattern: Captures stock adjustments, reservations, and transfers consistently in PostgreSQL.",
        "Reverse Proxy & Containerization: Orchestrated with Docker Compose and Nginx.",
      ],
      dataFlow: [
        "1. Retail operations interact with the React & TypeScript frontend behind Nginx.",
        "2. Spring Boot API executes transactional stock adjustments, reservations, transfers, and purchase orders.",
        "3. PostgreSQL 16 enforces constraints with optimistic and pessimistic locking.",
        "4. Spring Boot invokes the Python FastAPI forecasting service with historical sales data.",
        "5. Persisted forecasts combine with safety stock, reorder points, and lead times to compute replenishment recommendations.",
      ],
      concurrencyAndConsistency: [
        "Optimistic and pessimistic locking prevent conflicting concurrent updates to stock balances.",
        "PostgreSQL database constraints safeguard against invalid stock allocations.",
      ],
      securityImplementation: [
        "Spring Security protects inventory management, procurement, and replenishment endpoints.",
      ],
      failureHandling: [
        "Transactional rollback boundaries protect ledger consistency across multi-step inventory transfers and partial goods receipts.",
      ],
      designTradeoffs: [
        "Deploying the Python FastAPI forecasting engine separately from Spring Boot adds inter-service integration overhead while allowing ML tooling (Pandas, scikit-learn) to stay isolated.",
      ],
    },
    architectureDiagram: {
      type: "distributed",
      description:
        "Full-stack inventory platform integrating Java Spring Boot transactional workflows with a Python FastAPI HistGradientBoosting forecasting service",
      nodes: [
        { id: "ui", label: "React Frontend", sublabel: "TypeScript & Tailwind", type: "client" },
        { id: "nginx", label: "Nginx Proxy", sublabel: "Routing & Entrypoint", type: "service" },
        { id: "spring", label: "Spring Boot API", sublabel: "Inventory & Procurement", type: "service" },
        { id: "postgres", label: "PostgreSQL 16", sublabel: "Ledger, Forecasts & Locks", type: "database" },
        { id: "ml", label: "FastAPI ML Service", sublabel: "HistGradientBoosting", type: "service" },
      ],
      connections: [
        { from: "ui", to: "nginx", label: "Inventory & Forecast Views", protocol: "HTTPS" },
        { from: "nginx", to: "spring", label: "API Requests", protocol: "REST / JSON" },
        { from: "spring", to: "postgres", label: "Transactional Ledger & Locks", protocol: "JDBC / Flyway" },
        { from: "spring", to: "ml", label: "Request Demand Forecast", protocol: "HTTP / JSON" },
      ],
      flowSteps: [
        "Users manage multi-location stock, transfers, and purchase orders through the React dashboard",
        "Spring Boot persists inventory movements in PostgreSQL 16 using optimistic and pessimistic locks",
        "Forecast requests are sent to the independent Python FastAPI service",
        "HistGradientBoosting model generates historical-sales-based demand forecasts",
        "Spring Boot persists forecasts and computes replenishment recommendations using safety stock and lead times",
      ],
    },
    liveUrl: "https://shelf-sense-wine.vercel.app/",
    githubUrl: "https://github.com/nisatsama/ShelfSense",
  },
  {
    id: "supportflow",
    number: "03",
    name: "SupportFlow SLA",
    title: "Helpdesk Ticket Management & SLA Management Platform",
    category: "FULL-STACK BACKEND",
    group: "primary",
    tagline:
      "A full-stack helpdesk platform built with Spring Boot and React, supporting role-based ticket workflows, authentication, and customer-support communication.",
    problemStatement:
      "Customer support operations require rigorous role boundaries, authenticated communication channels, and centralized ticket state management to prevent lost requests and disorganized customer communications.",
    whyBuilt:
      "Built to demonstrate production-grade Spring Security JWT integration with clean React state management, relational ticket tracking, and role-based access control.",
    stack: {
      languageAndFramework: ["Java", "Spring Boot", "Spring Security", "React.js"],
      databaseAndMessaging: ["PostgreSQL", "Spring Data JPA", "Hibernate"],
      infrastructureAndTesting: ["REST APIs", "Tailwind CSS", "JWT (JSON Web Tokens)"],
      all: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "React",
        "PostgreSQL",
        "JWT",
        "Tailwind CSS",
        "REST APIs",
      ],
    },
    implementationHighlights: [
      "USER and ADMIN role-based access control (RBAC)",
      "Stateless JWT authentication integrated with Spring Security filter chain",
      "Structured ticket lifecycle management (Create, Prioritize, Resolve, Close)",
      "Data isolation restricting regular users to their own ticket threads",
    ],
    verifiedCapabilities: [
      "Role-Based Authorization (RBAC): Strict separation of USER and ADMIN permissions enforced via Spring Security annotations.",
      "Stateless JWT Authentication: Secure login flow producing signed bearer tokens validated per HTTP request.",
      "Ticket Lifecycle Management: Structured status progression (Open, Pending, Resolved, Closed) and priority indexing.",
      "User Ticket Isolation: Endpoints verify request principal so non-admin users only access tickets they authored.",
      "Admin Oversight Workflows: Administrators can view all system tickets, adjust priorities, and reassign statuses.",
      "Conversation Message Threads: Back-and-forth communication history linked directly to ticket entity IDs.",
      "Relational Data Integrity: PostgreSQL foreign keys linking users, tickets, and conversation records.",
    ],
    engineeringNotes: {
      title: "Architecture & Engineering Decisions",
      description:
        "Focuses on stateless API security and role-based data partitioning. Enforces role verification at both the HTTP security filter layer and method security level.",
      architecturalPatterns: [
        "Stateless Client-Server: React client communicates via REST APIs with Authorization Bearer headers.",
        "Filter Chain Interception: Custom OncePerRequestFilter validates JWT signatures and sets authentication in SecurityContext.",
        "Layered Architecture: Clear separation across Controllers, Services, Repositories, and Entity models.",
      ],
      dataFlow: [
        "1. User/Admin logs in with credentials; Spring Security authenticates against PostgreSQL users table and returns signed JWT.",
        "2. React frontend stores token securely and attaches it to subsequent Axios/fetch request headers.",
        "3. OncePerRequestFilter validates token signature, expiration, and extracts user role authorities.",
        "4. Controller routes request to TicketService; service enforces user ownership rules before database query.",
        "5. Paginated ticket responses or updated ticket states are returned to React frontend.",
      ],
      concurrencyAndConsistency: [
        "Database transactions with Hibernate @Transactional boundaries ensure atomic status and comment updates.",
        "Stateless design ensures multiple server instances can validate tokens without shared session replication.",
      ],
      securityImplementation: [
        "BCrypt password hashing for user credential storage in PostgreSQL.",
        "Method-level authorization using @PreAuthorize ensures admin-only mutations cannot be called by standard users.",
        "CORS and CSRF policies configured according to stateless API standards.",
      ],
      failureHandling: [
        "Global ControllerAdvice captures authentication exceptions, resource-not-found, and validation errors returning standardized error responses.",
      ],
      designTradeoffs: [
        "Stateless JWTs prevent immediate revocation before expiration without token blacklisting, which was accepted in favor of zero server session memory overhead.",
      ],
      knownLimitations: [
        "Focuses on core ticket workflow and RBAC; automated SLA timer background daemon is not active in current repository version.",
      ],
    },
    architectureDiagram: {
      type: "client-server",
      description:
        "Full-stack architecture pairing React client with Spring Security JWT filter and PostgreSQL persistence",
      nodes: [
        { id: "react", label: "React Frontend", sublabel: "UI & JWT Storage", type: "client" },
        { id: "filter", label: "JWT Auth Filter", sublabel: "Spring Security Chain", type: "service" },
        { id: "controller", label: "Ticket Controller", sublabel: "REST API Endpoints", type: "service" },
        { id: "service", label: "Ticket & User Service", sublabel: "RBAC Logic (User/Admin)", type: "service" },
        { id: "postgres", label: "PostgreSQL Database", sublabel: "Users, Tickets & Threads", type: "database" },
      ],
      connections: [
        { from: "react", to: "filter", label: "Bearer Token Requests", protocol: "HTTPS / REST" },
        { from: "filter", to: "controller", label: "Populated SecurityContext", protocol: "Internal" },
        { from: "controller", to: "service", label: "Execute Workflow", protocol: "Method Call" },
        { from: "service", to: "postgres", label: "Spring Data JPA / SQL", protocol: "JDBC / TCP" },
      ],
      flowSteps: [
        "React client sends authenticated REST request with JWT Bearer token",
        "Spring Security OncePerRequestFilter validates token signature and injects User/Admin authorities",
        "Controller delegates request to service layer enforcing role-based ticket visibility",
        "Spring Data JPA reads/updates ticket entities and conversation threads in PostgreSQL",
      ],
    },
    githubUrl:
      "https://github.com/nisatsama/SupportFlow-SLA-Driven-Customer-Support-Platform",
  },
  {
    id: "codecollab",
    number: "04",
    name: "CodeCollab",
    title: "Real-Time Collaborative Coding Platform",
    category: "REAL-TIME FULL-STACK",
    group: "fullstack",
    tagline:
      "A real-time collaborative coding platform featuring shared editor sessions, WebSocket communication, group chat, and containerized multi-language code execution.",
    problemStatement:
      "Remote programming interviews and peer reviews struggle with synchronization latency, race conditions in shared editor buffers, and the security hazards of running untrusted participant code directly on host servers.",
    whyBuilt:
      "Engineered to master full-duplex WebSocket protocols with Socket.IO, Monaco Editor buffer reconciliation, and ephemeral container sandboxing for safe code execution.",
    stack: {
      languageAndFramework: ["React.js", "Node.js", "Express.js", "Socket.IO"],
      databaseAndMessaging: ["WebSockets", "In-Memory Session Store"],
      infrastructureAndTesting: ["Docker (CLI Container Sandboxing)", "Monaco Editor", "Tailwind CSS"],
      all: [
        "React.js",
        "Node.js",
        "Express.js",
        "Socket.IO",
        "WebSockets",
        "Docker",
        "Monaco Editor",
        "Tailwind CSS",
      ],
    },
    implementationHighlights: [
      "Real-time dual-way code synchronization using Socket.IO room broadcasts",
      "VS Code-grade code editing experience powered by integrated Monaco Editor",
      "Unique room code generation and instant joining workflow",
      "Isolated multi-language execution sandbox using lightweight Docker containers",
    ],
    verifiedCapabilities: [
      "Real-Time Editor Synchronization: Keystrokes broadcast to peers in the same room using Socket.IO event channels.",
      "Monaco Editor Integration: Professional IDE editor experience with syntax highlighting and indentation.",
      "Room-Based Collaboration: Isolated room codes allowing multiple developer groups to collaborate simultaneously.",
      "In-Memory Session State: Server retains current buffer state per active room so newly joining participants sync instantly.",
      "Integrated Real-Time Group Chat: Chat channel allows participants to discuss code changes without leaving the window.",
      "Docker Execution Sandbox: User code is executed inside ephemeral Docker containers supporting Java, Python, JavaScript, and C++.",
      "Execution Output Terminal: Displays stdout, stderr, and run duration back to all room participants.",
    ],
    engineeringNotes: {
      title: "Architecture & Engineering Decisions",
      description:
        "Balances low-latency keystroke broadcasting with strict security boundaries for executing arbitrary code.",
      architecturalPatterns: [
        "Publish-Subscribe over WebSockets: Socket.IO rooms act as event channels for buffer updates and chat.",
        "Ephemeral Container Sandboxing: Code execution spawns isolated disposable containers with memory/CPU caps.",
        "In-Memory State Cache: Room buffer maintained on server to provide instant snapshot to new joiners.",
      ],
      dataFlow: [
        "1. Participant connects to room via unique room identifier over WebSocket handshake.",
        "2. Server responds with current buffer text and language mode from in-memory room map.",
        "3. Local Monaco Editor change events emit debounced 'code-change' packets to the server.",
        "4. Server broadcasts change to other sockets joined to that room namespace.",
        "5. When 'Run' is triggered, backend writes code file and invokes isolated Docker run command with strict timeouts.",
        "6. stdout/stderr stream returns to client terminal window.",
      ],
      concurrencyAndConsistency: [
        "Socket.IO room broadcasting delivers updates with single-digit millisecond latency.",
        "Debounced emissions avoid flooding socket connections during rapid typing.",
      ],
      securityImplementation: [
        "Code execution is strictly isolated inside non-privileged Docker containers without host network access.",
        "Execution processes are bounded by memory constraints and execution time limits (e.g. 5 seconds) to prevent infinite loops.",
      ],
      failureHandling: [
        "Socket disconnects notify room members; automatic reconnection attempts re-establish session buffer.",
        "Container timeouts terminate runaway processes cleanly without crashing the Node.js server.",
      ],
      designTradeoffs: [
        "In-memory session state enables maximum speed and simplicity, though rooms reset when the Node.js process restarts.",
      ],
      knownLimitations: [
        "Designed for single-node deployment; horizontal multi-server scaling would require Redis Socket.IO adapter.",
      ],
    },
    architectureDiagram: {
      type: "client-server",
      description:
        "Full-duplex WebSocket architecture coordinating Monaco Editor rooms with Dockerized execution sandboxes",
      nodes: [
        { id: "editor1", label: "Developer Client A", sublabel: "Monaco Editor & Chat", type: "client" },
        { id: "editor2", label: "Developer Client B", sublabel: "Monaco Editor & Chat", type: "client" },
        { id: "server", label: "Node.js / Express Server", sublabel: "Socket.IO Room Coordinator", type: "service" },
        { id: "memory", label: "In-Memory Room Store", sublabel: "Active Document Buffers", type: "database" },
        { id: "sandbox", label: "Docker Execution Sandbox", sublabel: "Isolated Container (Java/Python/C++)", type: "sandbox" },
      ],
      connections: [
        { from: "editor1", to: "server", label: "Keystrokes / Chat", protocol: "WebSocket (Socket.IO)" },
        { from: "editor2", to: "server", label: "Keystrokes / Chat", protocol: "WebSocket (Socket.IO)" },
        { from: "server", to: "memory", label: "Sync Buffer", protocol: "Internal RAM" },
        { from: "server", to: "sandbox", label: "docker run --rm -m 256M", protocol: "CLI Spawn" },
        { from: "sandbox", to: "server", label: "stdout / stderr", protocol: "Process Pipe" },
      ],
      flowSteps: [
        "Clients establish persistent WebSocket connections into a shared room ID",
        "Keystrokes in Monaco Editor are synchronized in real time to all room participants",
        "Server caches the current code buffer in memory for seamless participant onboarding",
        "User triggers code execution; server spawns a CPU-capped, network-disabled Docker container",
        "Execution output streams back to the client terminal console",
      ],
    },
    githubUrl: "https://github.com/nisatsama/CodeCollab",
  },
  {
    id: "travelogia",
    number: "05",
    name: "Travelogia",
    title: "Full-Stack Travel Booking Platform",
    category: "FULL-STACK APPLICATION",
    group: "fullstack",
    tagline:
      "A full-stack travel discovery and booking application with authentication, destination exploration, personalized favorites, and booking management.",
    problemStatement:
      "Travel discovery portals frequently suffer from disconnected booking states, lack of personalized wishlist curation, and unorganized itinerary navigation for travelers planning complex trips.",
    whyBuilt:
      "Developed to build a complete end-to-end full-stack MERN product showcasing document database modeling, JWT session security, and responsive travel catalogue navigation.",
    stack: {
      languageAndFramework: ["React.js", "Node.js", "Express.js"],
      databaseAndMessaging: ["MongoDB", "Mongoose ODM"],
      infrastructureAndTesting: ["JWT", "bcrypt.js", "Tailwind CSS"],
      all: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "bcrypt.js",
        "Tailwind CSS",
      ],
    },
    implementationHighlights: [
      "User authentication with salted bcrypt password hashing and JWT session tokens",
      "Protected routes in React preventing unauthorized access to booking dashboards",
      "Destination catalog with keyword search, price filtering, and category selection",
      "Booking management system tracking historical and confirmed traveler reservations",
    ],
    verifiedCapabilities: [
      "Secure User Authentication: Salted password hashing via bcrypt.js and stateless JWT authorization.",
      "Client-Side Route Protection: React router authentication guards protecting private dashboard routes.",
      "Destination Catalog Engine: Search filtering by keyword, price range, and destination categories.",
      "Interactive Booking System: Booking reservation forms with input validation and instant state updates.",
      "Personalized Favorites Drawer: Authenticated users can bookmark upcoming destinations to their profile.",
      "User Booking History: Structured dashboard displaying confirmed travel itineraries and reservation details.",
      "Document Schema Relationships: Mongoose schemas linking users, destinations, and booking records.",
    ],
    engineeringNotes: {
      title: "Architecture & Engineering Decisions",
      description:
        "Structured around clean RESTful principles and MongoDB document collections. Separates concerns across routes, controllers, and Mongoose models.",
      architecturalPatterns: [
        "MERN Architecture: Decoupled React frontend communicating with Node.js Express backend.",
        "Document Data Modeling: Embeds itinerary details while referencing user and booking documents.",
        "Middleware Security Pipeline: Express middleware intercepts protected routes for token verification.",
      ],
      dataFlow: [
        "1. Traveler registers or logs in; backend validates bcrypt hash and issues JWT.",
        "2. React client stores token and fetches destination collection from MongoDB.",
        "3. Traveler searches/filters destinations and submits a booking reservation request.",
        "4. Auth middleware verifies JWT and attaches user ID to request body.",
        "5. BookingController validates dates, creates booking document, and appends reference to user profile.",
      ],
      concurrencyAndConsistency: [
        "Mongoose schema validation ensures required fields and valid date ranges are enforced before write.",
      ],
      securityImplementation: [
        "Bcrypt.js with salt rounds prevents credential exposure in database dumps.",
        "Token verification middleware ensures travelers cannot modify or inspect other users' bookings.",
      ],
      failureHandling: [
        "Standardized error responses handle duplicate emails, invalid credentials, and missing destination records.",
      ],
      designTradeoffs: [
        "MongoDB provides rapid schema evolution for rich destination packages, while relational constraints were traded off for document nesting.",
      ],
      knownLimitations: [
        "Payment gateway processing is currently modeled as mock transaction workflow.",
      ],
    },
    architectureDiagram: {
      type: "client-server",
      description:
        "Full-stack MERN architecture connecting React single-page app with Express API and MongoDB Atlas",
      nodes: [
        { id: "react", label: "React Frontend", sublabel: "Tailwind UI & Auth State", type: "client" },
        { id: "express", label: "Express.js REST API", sublabel: "Controllers & Routers", type: "service" },
        { id: "auth", label: "JWT Auth Middleware", sublabel: "Bcrypt & Token Verification", type: "service" },
        { id: "mongo", label: "MongoDB Database", sublabel: "Users, Destinations & Bookings", type: "database" },
      ],
      connections: [
        { from: "react", to: "express", label: "REST Queries & Actions", protocol: "HTTPS / JSON" },
        { from: "express", to: "auth", label: "Verify Principal", protocol: "Middleware" },
        { from: "auth", to: "mongo", label: "Mongoose ODM Queries", protocol: "MongoDB Wire" },
      ],
      flowSteps: [
        "User authenticates; server returns signed JWT token",
        "React SPA renders destination catalogue with search and filter state",
        "User creates booking; request passes through JWT authorization middleware",
        "Express controller saves reservation record into MongoDB with user references",
      ],
    },
    githubUrl: "https://github.com/nisatsama/Travelogia",
    
liveUrl:
  "https://travelogia-8m7e-7i8lc805v-nisat-s-projects.vercel.app/",

  },
  {
    id: "airesumeanalyser",
    number: "06",
    name: "AI Resume Analyzer",
    title: "AI-Powered Resume Analysis & ATS Feedback System",
    category: "AI INTEGRATION",
    group: "additional",
    tagline:
      "An AI-powered resume analysis application that extracts resume information and generates feedback on skills, strengths, weaknesses, and ATS-oriented improvements.",
    problemStatement:
      "Candidates applying for software engineering roles struggle to determine whether their resume content will parse correctly through Applicant Tracking Systems (ATS) or showcase relevant engineering keywords.",
    whyBuilt:
      "Created to explore generative AI model prompt engineering, server-side PDF document parsing, and structured feedback extraction using Google's Gemini models.",
    stack: {
      languageAndFramework: ["React.js", "Node.js", "Express.js"],
      databaseAndMessaging: ["MongoDB", "Mongoose"],
      infrastructureAndTesting: ["Gemini API", "PDF Processing (pdf-parse)", "JWT", "Tailwind CSS"],
      all: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Gemini API",
        "PDF Processing",
        "JWT",
      ],
    },
    implementationHighlights: [
      "Resume PDF file upload with server-side text extraction",
      "Automated technical skill extraction matching candidate competencies",
      "Gemini-powered evaluation highlighting key strengths and improvements",
      "ATS formatting and keyword recommendations",
    ],
    verifiedCapabilities: [
      "PDF Ingestion & Text Extraction: Ingests uploaded resume documents and extracts clean plain-text streams.",
      "Skill Identification: Analyzes extracted text to parse programming languages, frameworks, and database capabilities.",
      "Gemini Intelligence Engine: Prompts Gemini API with structured evaluation rubrics (readability, quantification, ATS friendliness).",
      "Strengths & Weaknesses Breakdown: Generates actionable suggestions for improving impact verbs, bullet points, and project presentation.",
      "Authenticated History Dashboard: Users can inspect past uploaded resumes and track evaluation feedback across revisions.",
      "MongoDB Result Caching: Stores generated analysis outputs in MongoDB to avoid redundant API token costs on revisit.",
    ],
    engineeringNotes: {
      title: "Architecture & Engineering Decisions",
      description:
        "Combines document processing pipelines with LLM evaluation schemas. Restricts model output to structured JSON formats for deterministic UI rendering.",
      architecturalPatterns: [
        "Pipeline Pattern: Ingestion -> Text Parsing -> Gemini Analysis -> Structured Response Rendering.",
        "Prompt Engineering: System instructions enforce strict grading rubrics and prevent hallucinated ratings.",
        "Document Result Storage: Analysis outcomes cached in MongoDB for instant user revisits.",
      ],
      dataFlow: [
        "1. Candidate uploads PDF resume via React file picker.",
        "2. Express server receives multipart form data and passes buffer to PDF text parser.",
        "3. Parsed text is structured into a contextual prompt with ATS scoring criteria.",
        "4. Server calls Gemini API to evaluate skill density, metric presence, and formatting.",
        "5. Response is stored in MongoDB and returned as structured JSON to the dashboard.",
      ],
      concurrencyAndConsistency: [
        "Multer memory storage limits upload file sizes to 5MB to protect server memory.",
      ],
      securityImplementation: [
        "JWT authentication isolates user resume history to authenticated accounts.",
        "Uploaded files processed in-memory without storing unparsed raw PDFs on unencrypted host disks.",
      ],
      failureHandling: [
        "Corrupted or scanned image PDFs without extractable text streams return clean user warnings instructing text-based uploads.",
      ],
      designTradeoffs: [
        "Requires text-based PDFs rather than OCR image scanning to ensure fast processing and low operational overhead.",
      ],
      knownLimitations: [
        "Evaluation quality depends on LLM response latency; cached results eliminate repeated wait times.",
      ],
    },
    architectureDiagram: {
      type: "pipeline",
      description:
        "Document ingestion and LLM evaluation pipeline parsing PDF resumes and generating structured ATS reviews",
      nodes: [
        { id: "react", label: "React Frontend", sublabel: "PDF Upload & Dashboard", type: "client" },
        { id: "express", label: "Express API", sublabel: "Multer Upload Handler", type: "service" },
        { id: "parser", label: "PDF Parse Engine", sublabel: "Text & Token Extraction", type: "service" },
        { id: "gemini", label: "Gemini API Engine", sublabel: "Structured Prompt Evaluation", type: "external" },
        { id: "mongo", label: "MongoDB Database", sublabel: "Analysis Cache & Users", type: "database" },
      ],
      connections: [
        { from: "react", to: "express", label: "Upload PDF", protocol: "Multipart / Form" },
        { from: "express", to: "parser", label: "Raw Buffer", protocol: "In-Memory Stream" },
        { from: "parser", to: "gemini", label: "Contextual Text Prompt", protocol: "HTTPS / REST" },
        { from: "gemini", to: "express", label: "Structured JSON Review", protocol: "JSON" },
        { from: "express", to: "mongo", label: "Cache Analysis Result", protocol: "Mongoose Wire" },
      ],
      flowSteps: [
        "User uploads PDF resume document through the web dashboard",
        "Server extracts clean plain text from document buffer using PDF parse pipeline",
        "Backend constructs structured prompt with rubrics and queries Gemini API",
        "Gemini generates actionable ATS improvements, skill extractions, and feedback",
        "Result is stored in MongoDB and rendered on the analysis dashboard",
      ],
    },
    githubUrl: "https://github.com/nisatsama/AIResumeAnalyser",
    liveUrl: "https://ai-resume-analyser-brown.vercel.app/",
  },
];
