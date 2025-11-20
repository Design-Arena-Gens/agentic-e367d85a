# Ayurvedic Drug Discovery Agent

AI-powered platform for discovering therapeutic compounds from Ayurvedic sources with molecular target prediction and disease association analysis.

## Features

- **Data Ingestion**: Import Ayurvedic texts (Charaka, Sushruta) and connect to phytochemical databases (PubChem, ChEMBL, IMPPAT)
- **Knowledge Graph**: Visualize relationships between herbs, phytochemicals, molecular targets, and diseases
- **Target Prediction**: Machine learning models to predict molecular targets and disease associations
- **Report Generation**: Comprehensive reports with experimental recommendations
- **Ayurvedic Context**: Integration of traditional Ayurvedic concepts (Rasa, Guna, Dosha)

## Tech Stack

- Next.js 14 with TypeScript
- TailwindCSS for styling
- Recharts for data visualization
- RESTful API endpoints

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Architecture

1. **Data Ingestion Layer**: OCR, NER extraction, database connectors
2. **Knowledge Graph**: Entity-relationship storage and querying
3. **Prediction Engine**: ML/DL models for target and disease prediction
4. **Report Generator**: Automated report creation with experimental protocols

## API Endpoints

- `/api/predict` - Target and disease prediction
- `/api/extract` - Named entity recognition
- `/api/ontology` - Ayurvedic-modern term mapping
- `/api/knowledge-graph` - Graph queries

## License

MIT
