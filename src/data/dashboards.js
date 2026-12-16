/* Every live demo on the site. Besides the demo itself, each entry carries
   what a recruiter needs in ten seconds:
   - `demonstrates`: the skills the demo shows, three short lines
   - `tryThis`: interactions that actually exist in the demo, in order
   - `related`: optional project slug whose case study goes deeper
   - `map`: true when the demo draws OpenStreetMap tiles
   Same rules as client work: no production figures and no client names.
   The data inside every demo is synthetic. */
const dashboards = [
  {
    id: 'fmcg-sales-performance',
    name: 'FMCG Sales Performance',
    description: 'Interactive BI dashboard for FMCG distribution across Java: trailing-12-month revenue, YoY growth, category mix, and top SKUs, with a region filter. Synthetic demo data; the web sibling of the author\'s FMCG Excel dashboard.',
    tech: ['React', 'Recharts', 'BI', 'Data Visualization'],
    map: false,
    related: 'fmcg-excel-dashboard',
    demonstrates: [
      "KPI design: trailing-12-month revenue, YoY growth and average order value",
      "Cross-filtering: one region choice recomputes every chart",
      "The BI logic of my Excel dashboard, rebuilt for the web",
    ],
    tryThis: [
      "Click a bar in Revenue by region to filter the whole dashboard",
      "Switch regions in the top bar and watch YoY growth and the category mix move",
      "Compare this year with last year in the revenue trend",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Transaction Data',
        description: 'Sales transactions across 5 categories, 4 regions, and 24 months'
      },
      {
        step: 2,
        title: 'Aggregation',
        description: 'Revenue, units, and order metrics rolled up per period and segment'
      },
      {
        step: 3,
        title: 'KPI & Trend Modeling',
        description: 'Trailing-12-month KPIs and year-over-year comparison'
      },
      {
        step: 4,
        title: 'Interactive Dashboard',
        description: 'Region-filterable React dashboard with live-recomputed charts'
      }
    ]
  },
  {
    id: 'customer-churn-monitor',
    name: 'Customer Churn Monitor',
    description: 'Retention analytics dashboard for a telco subscriber base: churn by tenure, contract, and internet service, plus deployed-model performance and at-risk segments. Numbers echo the author\'s telco-churn-prediction study (ROC-AUC 0.84).',
    tech: ['React', 'Recharts', 'Machine Learning', 'Analytics'],
    map: false,
    related: 'telco-churn-prediction',
    demonstrates: [
      "Turning a model into a monitoring tool: churn drivers next to model metrics",
      "Cohort analysis by tenure, contract and internet service",
      "Model-scored at-risk segments a retention team can act on",
    ],
    tryThis: [
      "Click a contract type to filter every panel to that segment",
      "Read the tenure cohorts to see when in a customer’s life churn concentrates",
      "Watch the model panel switch to segment-level AUC as you filter",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Customer Data',
        description: '7,043 subscribers with tenure, contract, and service attributes'
      },
      {
        step: 2,
        title: 'Churn Modeling',
        description: 'Logistic Regression scoring each customer\'s churn probability'
      },
      {
        step: 3,
        title: 'Segmentation',
        description: 'Cohort and driver analysis surfacing high-risk segments'
      },
      {
        step: 4,
        title: 'Monitoring Dashboard',
        description: 'Segment-filterable dashboard tracking churn drivers and model metrics'
      }
    ]
  },
  {
    id: 'seismic-activity-monitor',
    name: 'Seismic Activity Monitor',
    description: 'Geospatial earthquake monitor for the Sunda Arc and Banda Sea: a Leaflet map of events colored by depth and sized by magnitude, with magnitude/depth distributions and strongest-event tracking. Companion to the author\'s indonesia-earthquake-analysis study.',
    tech: ['React', 'Leaflet / OSM', 'Recharts', 'Geospatial'],
    map: true,
    related: 'indonesia-earthquake-analysis',
    demonstrates: [
      "Geospatial rendering: depth-coloured, magnitude-scaled markers",
      "Domain-correct analysis: Gutenberg-Richter magnitude bins and depth classes",
      "A filter that keeps the map, charts and rankings in sync",
    ],
    tryThis: [
      "Raise the magnitude filter and watch the map thin out to the major events",
      "Click one of the strongest events to locate it on the map",
      "Read the depth classes alongside the map",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Event Catalog',
        description: 'USGS-style M4.5+ seismic catalog along the Sunda subduction zone'
      },
      {
        step: 2,
        title: 'Classification',
        description: 'Events bucketed by depth class and Gutenberg-Richter magnitude bins'
      },
      {
        step: 3,
        title: 'Spatial Rendering',
        description: 'Leaflet map with depth-colored, magnitude-scaled markers'
      },
      {
        step: 4,
        title: 'Interactive Monitor',
        description: 'Magnitude-filterable dashboard with map, charts, and event ranking'
      }
    ]
  },
  {
    id: 'national-stability-index',
    name: 'National Stability Index (NPI)',
    description:
      "News-event stability monitoring at national scale: a composite index, a 30-day trend, category and severity breakdowns, an event map and a searchable Indonesian-language event feed. A React port of a monitoring dashboard from my Data Scientist role, rebuilt on Leaflet with synthetic events.",
    tech: ['Python', 'ETL Pipeline', 'React', 'Elasticsearch'],
    map: true,
    demonstrates: [
      "ETL output turned into an operational view: index, trend, breakdowns and feed",
      "Linked filters: category and severity narrow the map and the feed together",
      "Indonesian-language event data handled end to end",
    ],
    tryThis: [
      "Click a category or a severity level to filter the map and the feed",
      "Search the feed by city or province, for example “Jakarta”",
      "Click an event on the map or in the feed to open its detail",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Data Source',
        description: 'Raw unstructured data collection from multiple national-scale sources'
      },
      {
        step: 2,
        title: 'ETL Processing',
        description: 'Python ETL parsing & normalization of unstructured data into structured formats'
      },
      {
        step: 3,
        title: 'Indexing',
        description: 'Elasticsearch indexing for fast query and retrieval'
      },
      {
        step: 4,
        title: 'Visualization',
        description: 'React dashboard with real-time queries and interactive monitoring'
      }
    ]
  },
  {
    id: 'netra-security-monitoring',
    name: 'NETRA Security Monitoring',
    description:
      "Strategic-interdependence console: geolocated signals on a layered map, severity filters, a searchable signal feed, and a country watchlist that opens tabbed strategic, relational, systemic and regional profiles. A port of an internal intelligence console, rebuilt on Leaflet with synthetic signals.",
    tech: ['React', 'Leaflet / OSM', 'Elasticsearch', 'Geospatial'],
    map: true,
    demonstrates: [
      "Layered geospatial UI with independently toggled map layers",
      "Search and severity filtering over a signal feed",
      "Drill-down from a watchlist into a tabbed country profile",
    ],
    tryThis: [
      "Toggle severity levels to declutter the map",
      "Search signals by title, location or actor, then open one",
      "Pick a country on the watchlist and switch between its profile tabs",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Data Ingestion',
        description: 'Multi-source security data collection and Elasticsearch ingestion'
      },
      {
        step: 2,
        title: 'Query Layer',
        description: 'Lucene query layer for fast filtering and aggregation'
      },
      {
        step: 3,
        title: 'Spatial Rendering',
        description: 'Mapbox GL spatial rendering + Sankey flow analysis'
      },
      {
        step: 4,
        title: 'Interactive Dashboard',
        description: 'Interactive React dashboard with real-time geospatial visualization'
      }
    ]
  },
  {
    id: 'karhutla-fire-risk',
    name: 'Karhutla (Fire Risk Prediction)',
    description:
      "Zone-level forest and land fire-risk prediction for Riau: a two-tier score (weighted base drivers plus a real-time hotspot and weather modifier), filters by regency, risk class and peatland, a per-zone history and forecast timeline, and a fire-spread simulation. Follows the approach of my Google Earth Engine and NASA POWER model; zones and scores here are synthetic.",
    tech: ['Google Earth Engine', 'NASA POWER', 'Python', 'Predictive Modeling'],
    map: true,
    demonstrates: [
      "Explainable risk scoring: every zone shows the drivers behind its score",
      "Features engineered from satellite and meteorological sources",
      "Scenario tooling: a spread simulation and a history-to-forecast timeline",
    ],
    tryThis: [
      "Filter to peatland zones, then open the highest-ranked one",
      "Read its Tier 1 drivers and Tier 2 real-time modifier",
      "Run the spread simulation, then step through the zone’s timeline",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Data Acquisition',
        description: 'NASA POWER meteorological API + GEE satellite imagery collection'
      },
      {
        step: 2,
        title: 'Data Processing',
        description: 'Python data processing and feature engineering'
      },
      {
        step: 3,
        title: 'Model Training',
        description: 'Predictive risk model training and validation'
      },
      {
        step: 4,
        title: 'Risk Mapping',
        description: 'Geospatial risk map visualization with regional coverage'
      }
    ]
  },
  {
    id: 'geopolitical-simulation',
    name: 'Geopolitical Simulation Viz',
    description:
      "What-if simulator for geopolitical shocks: pick a scenario, set shock intensity and time horizon, and see projected impacts against a baseline, the transmission path on a map, the actors in play and the assumptions behind it. Draws on my work integrating multi-agent simulation output into analysis layers; the scenario library is synthetic.",
    tech: ['PostgreSQL', 'Python', 'Interactive Charting'],
    map: true,
    demonstrates: [
      "Interactive what-if modelling: intensity and horizon drive the projection live",
      "Assumptions and interpretation shown beside the numbers, not hidden",
      "Map and chart together tell how a shock spreads",
    ],
    tryThis: [
      "Pick a scenario from the library",
      "Drag shock intensity and switch the horizon between T+14, T+30 and T+60 days",
      "Toggle the assumptions to see what the projection rests on",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Simulation Engine',
        description: 'Multi-agent simulation engine generating raw simulation logs'
      },
      {
        step: 2,
        title: 'Data Integration',
        description: 'PostgreSQL integration for structured storage'
      },
      {
        step: 3,
        title: 'Transformation',
        description: 'Python transformation and aggregation of simulation data'
      },
      {
        step: 4,
        title: 'Trend Visualization',
        description: 'Interactive trend visualizations with dynamic charting'
      }
    ]
  },
  {
    id: 'weather-modification',
    name: 'Weather Modification Analytics',
    description:
      "Cloud-seeding operations view: a tasking map of sorties around a target catchment, cloud-cell suitability, seeded-versus-control rainfall, and an operations narrative generated from the tasking data. Reflects the automated weather-data workflows from my data analyst role; every sortie and reading is synthetic.",
    tech: ['Python', 'Google Colab', 'Data Automation'],
    map: true,
    related: 'cloud-seeding-hunter',
    demonstrates: [
      "An operations dashboard for field teams: map, log and status in one view",
      "Experimental framing: seeded rainfall against a control",
      "Narrative text generated from the data, not written by hand",
    ],
    tryThis: [
      "Click a sortie on the map or in the log to open its detail",
      "Toggle the sortie, target and flight-path layers",
      "Compare seeded and control rainfall across the day",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Raw Data',
        description: 'Raw hourly weather observations from field stations'
      },
      {
        step: 2,
        title: 'Automated Cleaning',
        description: 'Google Colab automated cleaning and quality checks'
      },
      {
        step: 3,
        title: 'Analysis',
        description: 'Python transformation & statistical analysis'
      },
      {
        step: 4,
        title: 'Reporting',
        description: 'Dynamic visualizations & trend reports for operations'
      }
    ]
  },
  {
    id: 'dki-jakarta-air-quality',
    name: 'DKI Jakarta Air Quality',
    description:
      "Air-quality monitoring across Jabodetabek: stations ranked by AQI on a map, a station detail with its pollutant breakdown, a long-run PM2.5 trend and the daily PM2.5 cycle. Echoes the air-quality map album from my research-assistant role; station readings here are synthetic.",
    tech: ['Excel', 'Data Processing', 'GIS Visualization'],
    map: true,
    demonstrates: [
      "Environmental data literacy: AQI bands, pollutants and PM2.5",
      "Time series at two scales: the multi-year trend and the 24-hour cycle",
      "Map and station list kept in sync on selection",
    ],
    tryThis: [
      "Click a station on the map or in the list",
      "Read its pollutant breakdown against the AQI bands",
      "Compare the annual PM2.5 trend with the daily cycle",
    ],
    pipeline: [
      {
        step: 1,
        title: 'Data Collection',
        description: 'Multi-year hourly records from monitoring stations'
      },
      {
        step: 2,
        title: 'Processing',
        description: 'Excel processing & structuring of raw time-series data'
      },
      {
        step: 3,
        title: 'Trend Analysis',
        description: 'Statistical trend analysis across temporal and spatial dimensions'
      },
      {
        step: 4,
        title: 'GIS Mapping',
        description: 'GIS mapping across the monitoring network'
      }
    ]
  }
]

export default dashboards
