import { lazy } from "react";
import type { CategoryPath } from "../data/content/categories";

export const VISUALIZER_REGISTRY: Record<
  CategoryPath,
  Record<string, React.LazyExoticComponent<React.ComponentType>>
> = {
  architectures: {
    artex: lazy(() => import("@/visualizations/ArtexArchitectureViz")),
    "rust-migration": lazy(() => import("@/visualizations/RustMigrationViz")),
    instagram: lazy(() => import("@/visualizations/InstagramArchitectureViz")),
    shopify: lazy(() => import("@/visualizations/ShopifyArchitectureViz")),
    "sms-alimtalk-delivery": lazy(() => import("@/visualizations/MessageDeliveryArchitectureViz")),
  },
  workflows: {
    "creator-support-payments": lazy(() => import("@/visualizations/CreatorSupportViz")),
    "pdf-conversion": lazy(() => import("@/visualizations/PdfConversionViz")),
    "neural-machine-translation": lazy(() => import("@/visualizations/NeuralMachineTranslationViz")),
    "search-indexing": lazy(() => import("@/visualizations/SearchIndexingViz")),
    "card-payment": lazy(() => import("@/visualizations/CardPaymentViz")),
    "web-infrastructure-evolution": lazy(() => import("@/visualizations/WebInfrastructureEvolutionViz")),
    "discord-voice-chat": lazy(() => import("@/visualizations/DiscordVoiceChatViz")),
    "decision-model": lazy(() => import("@/visualizations/DecisionModelViz")),
    captcha: lazy(() => import("@/visualizations/CaptchaViz")),
    "mcp-tool-call": lazy(() => import("@/visualizations/McpToolCallViz")),
    "android-local-first-finance": lazy(
      () => import("@/visualizations/AndroidLocalFirstFinanceViz"),
    ),
    "react-architecture": lazy(
      () => import("@/visualizations/ReactArchitectureViz"),
    ),
    "framework-rendering": lazy(
      () => import("@/visualizations/FrameworkRenderingViz"),
    ),
    "google-dns": lazy(() => import("@/visualizations/GoogleDnsViz")),
    "rest-vs-grpc": lazy(() => import("@/visualizations/RestVsGrpcViz")),
    "oauth-flow": lazy(() => import("@/visualizations/OauthFlowViz")),
    "jwt-vs-session": lazy(() => import("@/visualizations/JwtVsSessionViz")),
    "realtime-protocols": lazy(
      () => import("@/visualizations/RealtimeProtocolsViz"),
    ),
    "websocket-chat-security": lazy(() => import("@/visualizations/WebsocketChatSecurityViz")),
    "https-handshake": lazy(() => import("@/visualizations/HttpsHandshakeViz")),
    "api-gateway": lazy(() => import("@/visualizations/ApiGatewayViz")),
    "load-balancing-consistent-hashing": lazy(
      () => import("@/visualizations/LoadBalancingConsistentHashingViz"),
    ),
    "db-replication-sharding": lazy(
      () => import("@/visualizations/DbReplicationShardingViz"),
    ),
    "distributed-transactions-2pc-saga": lazy(
      () => import("@/visualizations/DistributedTransactionsViz"),
    ),
    "message-queue-event-driven": lazy(
      () => import("@/visualizations/MessageQueueEventDrivenViz"),
    ),
    "event-driven-vs-polling": lazy(
      () => import("@/visualizations/EventDrivenVsPollingViz"),
    ),
    "cdn-cache-invalidation": lazy(
      () => import("@/visualizations/CdnCacheInvalidationViz"),
    ),
    "proxy-vs-reverse-proxy": lazy(
      () => import("@/visualizations/ProxyVsReverseProxyViz"),
    ),
    "monolith-vs-msa": lazy(() => import("@/visualizations/MonolithVsMsaViz")),
    "cap-theorem": lazy(() => import("@/visualizations/CapTheoremViz")),
    cicd: lazy(() => import("@/visualizations/CiCdViz")),
    "docker-before-after": lazy(() => import("@/visualizations/DockerViz")),
    "k8s-before-after": lazy(() => import("@/visualizations/K8sViz")),
    "global-post-retrieval": lazy(
      () => import("@/visualizations/GlobalPostRetrievalViz"),
    ),
    "db-indexing": lazy(() => import("@/visualizations/DbIndexingViz")),
    "virtual-threads": lazy(() => import("@/visualizations/VirtualThreadsViz")),
    "messenger-file-transfer": lazy(
      () => import("@/visualizations/MessengerFileTransferViz"),
    ),
  },
  failures: {
    "use-after-free": lazy(() => import("@/visualizations/UseAfterFreeViz")),
  },
  attacks: {
    "attack-evolution": lazy(() => import("@/visualizations/AttackEvolutionViz")),
    ransomware: lazy(() => import("@/visualizations/RansomwareViz")),
    "java-security-nov2026": lazy(() => import("@/visualizations/JavaSecurityNov2026Viz")),
    "cve-2026-43499": lazy(() => import("@/visualizations/GhostLockViz")),
    "redis-security-2026": lazy(() => import("@/visualizations/RedisSecurity2026Viz")),
    "nikke-supply-chain-attack": lazy(() => import("@/visualizations/NikkeSupplyChainViz")),
    "log4shell": lazy(() => import("@/visualizations/Log4ShellViz")),
    "php2shell": lazy(() => import("@/visualizations/Php2ShellViz")),
  },
  algorithms: {
    "huffman-coding": lazy(() => import("@/visualizations/HuffmanCodingViz")),
    "bloom-filter": lazy(() => import("@/visualizations/BloomFilterViz")),
    "sieve-of-eratosthenes": lazy(() => import("@/visualizations/SieveViz")),
    "bubble-sort": lazy(() => import("@/visualizations/BubbleSortViz")),
    "selection-sort": lazy(() => import("@/visualizations/SelectionSortViz")),
    "insertion-sort": lazy(() => import("@/visualizations/InsertionSortViz")),
    "merge-sort": lazy(() => import("@/visualizations/MergeSortViz")),
    "quick-sort": lazy(() => import("@/visualizations/QuickSortViz")),
    "heap-sort": lazy(() => import("@/visualizations/HeapSortViz")),
    "counting-sort": lazy(() => import("@/visualizations/CountingSortViz")),
    "radix-sort": lazy(() => import("@/visualizations/RadixSortViz")),
    "binary-search-lower-upper-bound": lazy(
      () => import("@/visualizations/BinarySearchBoundsViz"),
    ),
    "prefix-sum-segment-tree": lazy(
      () => import("@/visualizations/PrefixSumSegmentTreeViz"),
    ),
    "dfs-vs-bfs": lazy(() => import("@/visualizations/DfsVsBfsViz")),
    dijkstra: lazy(() => import("@/visualizations/DijkstraViz")),
    knapsack: lazy(() => import("@/visualizations/KnapsackViz")),
    "b-plus-tree": lazy(() => import("@/visualizations/BPlusTreeViz")),
    "cache-replacement": lazy(
      () => import("@/visualizations/CacheReplacementViz"),
    ),
    scheduling: lazy(() => import("@/visualizations/SchedulingViz")),
    trie: lazy(() => import("@/visualizations/TrieViz")),
  },
};
