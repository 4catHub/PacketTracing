import { artexArchitectureContent } from "./content/architectures/artex";
import { creatorSupportPaymentsContent } from "./content/workflows/creator-support-payments";
import { rustMigrationContent } from "./content/architectures/rust-migration";
import { instagramArchitectureContent } from "./content/architectures/instagram";
import { messageDeliveryArchitectureContent } from "./content/architectures/sms-alimtalk-delivery";
import { attackEvolutionContent } from "./content/attacks/attack-evolution";
import { ransomwareContent } from "./content/attacks/ransomware";
import { useAfterFreeContent } from "./content/failures/use-after-free";
import { javaSecurityNov2026Content } from "./content/attacks/java-security-nov2026";
import { pdfConversionContent } from "./content/workflows/pdf-conversion";
import { neuralMachineTranslationContent } from "./content/workflows/neural-machine-translation";
import { huffmanCodingContent } from "./content/algorithms/huffman-coding";
import { bloomFilterContent } from "./content/algorithms/bloom-filter";
import { searchIndexingContent } from "./content/workflows/search-indexing";
import { cardPaymentContent } from "./content/workflows/card-payment";
import { webInfrastructureEvolutionContent } from "./content/workflows/web-infrastructure-evolution";
import { discordVoiceChatContent } from "./content/workflows/discord-voice-chat";
import { decisionModelContent } from "./content/workflows/decision-model";
import { captchaContent } from "./content/workflows/captcha";
import { ContentItem } from "./content/content-types";
import { shopifyArchitectureContent } from "./content/architectures/shopify";
import { ghostLockContent } from "./content/attacks/cve-2026-43499";
import { php2shellContent } from "./content/attacks/php2shell";
import { redisSecurity2026Content } from "./content/attacks/redis-security-2026";
import { nikkeSupplyChainAttackContent } from "./content/attacks/nikke-supply-chain-attack";
import { log4shellContent } from "./content/attacks/log4shell";
import { mcpToolCallContent } from "./content/workflows/mcp-tool-call";
import { frameworkRenderingContent } from "./content/workflows/framework-rendering";
import { googleDnsContent } from "./content/workflows/google-dns";
import { restVsGrpcContent } from "./content/workflows/rest-vs-grpc";
import { cicdContent } from "./content/workflows/cicd";
import { dockerBeforeAfterContent } from "./content/workflows/docker-before-after";
import { k8sBeforeAfterContent } from "./content/workflows/k8s-before-after";
import { oauthFlowContent } from "./content/workflows/oauth-flow";
import { jwtVsSessionContent } from "./content/workflows/jwt-vs-session";
import { realtimeProtocolsContent } from "./content/workflows/realtime-protocols";
import { websocketChatSecurityContent } from "./content/workflows/websocket-chat-security";
import { httpsHandshakeContent } from "./content/workflows/https-handshake";
import { apiGatewayContent } from "./content/workflows/api-gateway";
import { messageQueueEventDrivenContent } from "./content/workflows/message-queue-event-driven";
import { eventDrivenVsPollingContent } from "./content/workflows/event-driven-vs-polling";
import { monolithVsMsaContent } from "./content/workflows/monolith-vs-msa";
import { capTheoremContent } from "./content/workflows/cap-theorem";
import { sieveOfEratosthenesContent } from "./content/algorithms/sieve-of-eratosthenes";
import { bubbleSortContent } from "./content/algorithms/bubble-sort";
import { selectionSortContent } from "./content/algorithms/selection-sort";
import { insertionSortContent } from "./content/algorithms/insertion-sort";
import { mergeSortContent } from "./content/algorithms/merge-sort";
import { quickSortContent } from "./content/algorithms/quick-sort";
import { heapSortContent } from "./content/algorithms/heap-sort";
import { countingSortContent } from "./content/algorithms/counting-sort";
import { radixSortContent } from "./content/algorithms/radix-sort";
import { dfsVsBfsContent } from "./content/algorithms/dfs-vs-bfs";
import { dijkstraContent } from "./content/algorithms/dijkstra";
import { prefixSumSegmentTreeContent } from "./content/algorithms/prefix-sum-segment-tree";
import { knapsackContent } from "./content/algorithms/knapsack";
import { globalPostRetrievalContent } from "./content/workflows/global-post-retrieval";
import { dbIndexingContent } from "./content/workflows/db-indexing";
import { proxyVsReverseProxyContent } from "./content/workflows/proxy-vs-reverse-proxy";
import { bPlusTreeContent } from "./content/algorithms/b-plus-tree";
import { cacheReplacementContent } from "./content/algorithms/cache-replacement";
import { scheduling } from "./content/algorithms/scheduling";
import { trieContent } from "./content/algorithms/trie";
import { binarySearchBoundsContent } from "./content/algorithms/binary-search-bounds";

import { virtualThreadsContent } from "./content/workflows/virtual-threads";
import { messengerFileTransferContent } from "./content/workflows/messenger-file-transfer";
import { reactArchitectureContent } from "./content/workflows/react-architecture";
import { loadBalancingConsistentHashingContent } from "./content/workflows/load-balancing-consistent-hashing";
import { cdnCacheInvalidationContent } from "./content/workflows/cdn-cache-invalidation";
import { androidLocalFirstFinanceContent } from "./content/workflows/android-local-first-finance";
import { dbReplicationShardingContent } from "./content/workflows/db-replication-sharding";
import { distributedTransactions2pcSagaContent } from "./content/workflows/distributed-transactions-2pc-saga";

export type {
  Category,
  ComplexityInfo,
  ContentItem,
} from "./content/content-types";

export const contentData: ContentItem[] = [
  artexArchitectureContent,
  creatorSupportPaymentsContent,
  rustMigrationContent,
  instagramArchitectureContent,
  messageDeliveryArchitectureContent,
  attackEvolutionContent,
  ransomwareContent,
  useAfterFreeContent,
  javaSecurityNov2026Content,
  pdfConversionContent,
  neuralMachineTranslationContent,
  huffmanCodingContent,
  bloomFilterContent,
  searchIndexingContent,
  cardPaymentContent,
  webInfrastructureEvolutionContent,
  discordVoiceChatContent,
  shopifyArchitectureContent,
  decisionModelContent,
  captchaContent,
  ghostLockContent,
  redisSecurity2026Content,
  nikkeSupplyChainAttackContent,
  log4shellContent,
  php2shellContent,
  mcpToolCallContent,
  androidLocalFirstFinanceContent,
  reactArchitectureContent,
  messengerFileTransferContent,
  virtualThreadsContent,
  frameworkRenderingContent,
  googleDnsContent,
  restVsGrpcContent,
  cicdContent,
  dockerBeforeAfterContent,
  k8sBeforeAfterContent,
  oauthFlowContent,
  jwtVsSessionContent,
  realtimeProtocolsContent,
  websocketChatSecurityContent,
  httpsHandshakeContent,
  apiGatewayContent,
  loadBalancingConsistentHashingContent,
  dbReplicationShardingContent,
  distributedTransactions2pcSagaContent,
  messageQueueEventDrivenContent,
  eventDrivenVsPollingContent,
  cdnCacheInvalidationContent,
  proxyVsReverseProxyContent,
  monolithVsMsaContent,
  capTheoremContent,
  sieveOfEratosthenesContent,
  bubbleSortContent,
  selectionSortContent,
  insertionSortContent,
  mergeSortContent,
  quickSortContent,
  heapSortContent,
  countingSortContent,
  radixSortContent,
  binarySearchBoundsContent,
  prefixSumSegmentTreeContent,
  dfsVsBfsContent,
  dijkstraContent,
  knapsackContent,
  globalPostRetrievalContent,
  dbIndexingContent,
  bPlusTreeContent,
  cacheReplacementContent,
  scheduling,
  trieContent,
];
