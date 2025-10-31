/**
 * BigQuery Configuration for Analytics
 */

export const bigQueryConfig = {
  // BigQuery Project Configuration
  projectId: process.env.BIGQUERY_PROJECT_ID || 'souqspaces-analytics',
  keyFilename: process.env.BIGQUERY_KEY_FILE || './bigquery-key.json',
  
  // Dataset Configuration
  dataset: {
    name: 'analytics',
    location: 'US',
    description: 'SouqSpaces Analytics Dataset',
  },

  // Tables Configuration
  tables: {
    events: {
      name: 'events',
      schema: [
        { name: 'eventId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'type', type: 'STRING', mode: 'REQUIRED' },
        { name: 'marketId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'userId', type: 'STRING', mode: 'NULLABLE' },
        { name: 'listingId', type: 'STRING', mode: 'NULLABLE' },
        { name: 'sellerId', type: 'STRING', mode: 'NULLABLE' },
        { name: 'metadata', type: 'JSON', mode: 'NULLABLE' },
        { name: 'timestamp', type: 'TIMESTAMP', mode: 'REQUIRED' },
      ],
      partitioning: {
        type: 'TIME',
        field: 'timestamp',
      },
      clustering: {
        fields: ['marketId', 'type', 'userId'],
      },
    },

    userBehavior: {
      name: 'user_behavior',
      schema: [
        { name: 'userId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'marketId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'totalActions', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'viewedListings', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'contactedListings', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'savedListings', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'purchases', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'preferredCategories', type: 'STRING', mode: 'REPEATED' },
        { name: 'firstAction', type: 'TIMESTAMP', mode: 'NULLABLE' },
        { name: 'lastAction', type: 'TIMESTAMP', mode: 'NULLABLE' },
        { name: 'updatedAt', type: 'TIMESTAMP', mode: 'REQUIRED' },
      ],
    },

    listingPerformance: {
      name: 'listing_performance',
      schema: [
        { name: 'listingId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'marketId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'sellerId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'views', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'contacts', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'saves', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'sales', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'uniqueUsers', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'conversionRate', type: 'FLOAT64', mode: 'NULLABLE' },
        { name: 'avgPrice', type: 'FLOAT64', mode: 'NULLABLE' },
        { name: 'createdAt', type: 'TIMESTAMP', mode: 'REQUIRED' },
        { name: 'updatedAt', type: 'TIMESTAMP', mode: 'REQUIRED' },
      ],
    },

    sellerPerformance: {
      name: 'seller_performance',
      schema: [
        { name: 'sellerId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'marketId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'totalListings', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'activeListings', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'totalViews', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'totalContacts', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'totalSales', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'avgPrice', type: 'FLOAT64', mode: 'NULLABLE' },
        { name: 'conversionRate', type: 'FLOAT64', mode: 'NULLABLE' },
        { name: 'rating', type: 'FLOAT64', mode: 'NULLABLE' },
        { name: 'responseTime', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'updatedAt', type: 'TIMESTAMP', mode: 'REQUIRED' },
      ],
    },

    marketMetrics: {
      name: 'market_metrics',
      schema: [
        { name: 'marketId', type: 'STRING', mode: 'REQUIRED' },
        { name: 'date', type: 'DATE', mode: 'REQUIRED' },
        { name: 'totalEvents', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'uniqueUsers', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'uniqueListings', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'totalViews', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'totalContacts', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'totalSales', type: 'INTEGER', mode: 'NULLABLE' },
        { name: 'avgPrice', type: 'FLOAT64', mode: 'NULLABLE' },
        { name: 'gmv', type: 'FLOAT64', mode: 'NULLABLE' }, // Gross Merchandise Value
        { name: 'conversionRate', type: 'FLOAT64', mode: 'NULLABLE' },
        { name: 'updatedAt', type: 'TIMESTAMP', mode: 'REQUIRED' },
      ],
    },
  },

  // Event Types
  eventTypes: {
    LISTING_VIEWED: 'listing.viewed',
    LISTING_CONTACTED: 'listing.contacted',
    LISTING_SAVED: 'listing.saved',
    LISTING_SOLD: 'listing.sold',
    LISTING_CREATED: 'listing.created',
    LISTING_UPDATED: 'listing.updated',
    LISTING_DELETED: 'listing.deleted',
    LISTING_EXPIRED: 'listing.expired',
    
    USER_REGISTERED: 'user.registered',
    USER_LOGGED_IN: 'user.logged_in',
    USER_PROFILE_UPDATED: 'user.profile_updated',
    
    PAYMENT_INITIATED: 'payment.initiated',
    PAYMENT_COMPLETED: 'payment.completed',
    PAYMENT_FAILED: 'payment.failed',
    
    REVIEW_CREATED: 'review.created',
    REVIEW_UPDATED: 'review.updated',
    
    MESSAGE_SENT: 'message.sent',
    MESSAGE_READ: 'message.read',
  },

  // Retention Policies
  retention: {
    events: 90, // days
    userBehavior: 365,
    listingPerformance: 365,
    sellerPerformance: 365,
    marketMetrics: 730, // 2 years
  },

  // Query Configuration
  query: {
    location: 'US',
    useQueryCache: true,
    useLegacySql: false,
    timeoutMs: 30000,
  },

  // Streaming Configuration
  streaming: {
    enabled: true,
    batchSize: 100,
    batchTimeoutMs: 5000,
  },
};

/**
 * Get BigQuery configuration
 */
export function getBigQueryConfig() {
  return bigQueryConfig;
}

/**
 * Get table schema
 */
export function getTableSchema(tableName: string) {
  return bigQueryConfig.tables[tableName]?.schema || [];
}

/**
 * Get event type constant
 */
export function getEventType(eventKey: string): string {
  return bigQueryConfig.eventTypes[eventKey] || eventKey;
}
