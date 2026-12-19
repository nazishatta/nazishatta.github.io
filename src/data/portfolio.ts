export type ProjectCategory = 'research' | 'healthcare' | 'ai' | 'data-science' | 'data-engineering';

export interface PortfolioLink {
	label: string;
	url: string;
}

export interface PortfolioProject {
	title: string;
	description: string;
	category: string;
	groups: ProjectCategory[];
	thumbnail: string;
	technologies: string[];
	links: PortfolioLink[];
}

export const profileLinks = [
	{ label: 'GitHub', url: 'https://github.com/nazishatta', handle: 'github.com/nazishatta' },
	{ label: 'ORCID', url: 'https://orcid.org/0009-0001-7042-4728', handle: '0009-0001-7042-4728' },
	{ label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=0A291J0AAAAJ', handle: 'Scholar profile' },
	{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/nazishatta/', handle: 'linkedin.com/in/nazishatta' },
	{ label: 'Zenodo', url: 'https://doi.org/10.5281/zenodo.24875728', handle: 'Research software archive' },
];

export const education = [
	{
		degree: 'MS in Data Science',
		institution: 'The George Washington University',
		location: 'Washington, DC, USA',
		focus: 'Data Science',
	},
	{
		degree: 'BS in Software Engineering',
		institution: 'Government College University Faisalabad',
		location: 'Faisalabad, Pakistan',
		focus: 'Software Engineering',
	},
];

export const scholarlyWorks = [
	{
		type: 'Research project and software release',
		title: 'Where Do Accurate CNNs Fail?',
		subtitle: 'Post-Training Analysis and Novelty Detection Using Neural Network Self-Organizing Maps',
		status: 'Group capstone at George Washington University. Zenodo archives the code and results for version 1.0.0.',
		collaborators: 'Fyrooz Anika Khan; Nazish Atta; Amir Hossein Jafari',
		links: [
			{ label: 'Paper manuscript', url: 'https://github.com/nazishatta/fall-2026-group5/blob/main/research_paper/Latex/neurocomputing_paper.pdf' },
			{ label: 'Final poster', url: 'https://github.com/nazishatta/fall-2026-group5/blob/main/presentation/poster/Capstone_Group5_Final_Poster_48x36.pdf' },
			{ label: 'Software v1.0.0', url: 'https://doi.org/10.5281/zenodo.24875729' },
			{ label: 'All software versions', url: 'https://doi.org/10.5281/zenodo.24875728' },
		],
	},
	{
		type: 'Research presentation',
		title: 'Beyond Accuracy: Toward Trustworthy and Interpretable AI for Heart Rhythm Detection from ECG Signals',
		subtitle: 'Model sensitivity, false-negative analysis, calibration, and SHAP interpretability on PTB-XL Plus',
		status: 'Research poster presented at the 2026 CCAS Research Showcase at GWU. The repository lists the manuscript as in preparation.',
		collaborators: 'Nazish Atta',
		links: [
			{ label: 'Research repository', url: 'https://github.com/nazishatta/Beyond-Accuracy-ECG-Trustworthiness' },
			{ label: 'Calibration figure', url: 'https://github.com/nazishatta/Beyond-Accuracy-ECG-Trustworthiness/blob/main/Plots/plot4_calibration_curves.png' },
		],
	},
];

export const projects: PortfolioProject[] = [
	{
		title: 'Where Do Accurate CNNs Fail?',
		description: 'Group capstone studying CNN error regions, novelty detection, and guided retraining with self-organizing maps on MNIST and Fashion-MNIST.',
		category: 'Research software release',
		groups: ['research', 'ai', 'data-science'],
		thumbnail: 'som',
		technologies: ['PyTorch', 'CNNs', 'SOMs', 'Novelty detection'],
		links: [
			{ label: 'Repository', url: 'https://github.com/nazishatta/fall-2026-group5' },
			{ label: 'Zenodo v1.0.0', url: 'https://doi.org/10.5281/zenodo.24875729' },
			{ label: 'Paper', url: 'https://github.com/nazishatta/fall-2026-group5/blob/main/research_paper/Latex/neurocomputing_paper.pdf' },
		],
	},
	{
		title: 'Beyond Accuracy: ECG Trustworthiness',
		description: 'An ECG arrhythmia evaluation comparing discrimination, missed cases, probability calibration, and SHAP explanations.',
		category: 'Healthcare AI research',
		groups: ['research', 'healthcare', 'ai', 'data-science'],
		thumbnail: 'ecg',
		technologies: ['PTB-XL Plus', 'scikit-learn', 'XGBoost', 'SHAP'],
		links: [
			{ label: 'Repository', url: 'https://github.com/nazishatta/Beyond-Accuracy-ECG-Trustworthiness' },
		],
	},
	{
		title: 'Clinical AI Research Atlas',
		description: 'An exploratory research dashboard connecting publication trends, scientific text themes, and coauthorship patterns in a search-defined OpenAlex corpus. It is not a systematic review.',
		category: 'Research analytics',
		groups: ['research', 'healthcare', 'data-science'],
		thumbnail: 'atlas',
		technologies: ['OpenAlex', 'NLP', 'NMF', 'NetworkX', 'Streamlit'],
		links: [
			{ label: 'Live atlas', url: 'https://clinical-ai-research-atlas.streamlit.app/' },
			{ label: 'Repository', url: 'https://github.com/nazishatta/clinical-ai-research-atlas' },
		],
	},
	{
		title: 'HazardScope USA',
		description: 'An interactive hazard research observatory combining USGS, NOAA, NWS, FEMA, and weather sources with geospatial analysis and a documented seismic novelty research workspace. Not an emergency-warning system.',
		category: 'Geospatial data science',
		groups: ['research', 'ai', 'data-science'],
		thumbnail: 'hazard',
		technologies: ['Python', 'Streamlit', 'FastAPI', 'PyTorch', 'Geospatial analysis'],
		links: [
			{ label: 'Live dashboard', url: 'https://hazardscope-usa.streamlit.app/' },
			{ label: 'Repository', url: 'https://github.com/nazishatta/hazardscope-usa' },
			{ label: 'Presentation', url: 'https://github.com/nazishatta/hazardscope-usa/blob/main/Project_Slides/Final_Project_Presentation.pdf' },
		],
	},
	{
		title: 'U.S. Accident Severity MLOps',
		description: 'A team accident-severity modeling study extended with an independently built MLOps pipeline, model registry, FastAPI service, Streamlit interface, Docker image, and GitHub Actions workflow.',
		category: 'MLOps & predictive modeling',
		groups: ['data-engineering', 'ai', 'data-science'],
		thumbnail: 'mlops',
		technologies: ['LightGBM', 'MLflow', 'DVC', 'FastAPI', 'Docker'],
		links: [
			{ label: 'Deployment architecture', url: 'https://github.com/nazishatta/Accident-Severity-MLOps#deployment-architecture' },
			{ label: 'Repository', url: 'https://github.com/nazishatta/Accident-Severity-MLOps' },
		],
	},
	{
		title: 'PolicyMind AI',
		description: 'A policy-document intelligence application combining local embeddings, vector retrieval, a knowledge graph, query routing, and page-level citations. Confidence labels are heuristic, not calibrated probabilities.',
		category: 'Generative AI and explainable retrieval',
		groups: ['ai', 'data-science'],
		thumbnail: 'policy',
		technologies: ['RAG', 'GraphRAG', 'ChromaDB', 'NetworkX', 'Llama 3.1'],
		links: [
			{ label: 'Screenshots', url: 'https://github.com/nazishatta/PolicyMind-AI-RAG-Powered-Document-Intelligence-Platform#screenshots' },
			{ label: 'Repository', url: 'https://github.com/nazishatta/PolicyMind-AI-RAG-Powered-Document-Intelligence-Platform' },
		],
	},
	{
		title: 'Airbnb Analytics Pipeline',
		description: 'A metadata-driven dbt warehouse for Airbnb listings, hosts, and bookings, with incremental Bronze/Silver layers, generated Gold models, tests, and SCD Type 2 snapshots.',
		category: 'Analytics engineering',
		groups: ['data-engineering', 'data-science'],
		thumbnail: 'warehouse',
		technologies: ['dbt', 'Snowflake', 'AWS S3', 'SQL', 'Jinja'],
		links: [
			{ label: 'Repository', url: 'https://github.com/nazishatta/AIRBNB-DBT-SNOWFLAKE-AWS' },
		],
	},
	{
		title: 'Azure Real-Time Ride Streaming',
		description: 'A synthetic ride-event pipeline connecting Event Hubs ingestion, Data Factory and ADLS reference data, Databricks streaming transformations, and dimensional analytics models.',
		category: 'Data engineering',
		groups: ['data-engineering', 'data-science'],
		thumbnail: 'streaming',
		technologies: ['Azure Event Hubs', 'Databricks', 'PySpark', 'Delta Lake', 'ADLS Gen2'],
		links: [
			{ label: 'Repository', url: 'https://github.com/nazishatta/Azure-Real-Time-Ride-Streaming-Platform' },
		],
	},
	{
		title: 'Explainable Credit Card Fraud Detection',
		description: 'An offline, notebook-based fraud workflow using imbalance-aware modeling, threshold evaluation, SHAP, and a grounded rule-based investigation summary. Deployment is documented as future work.',
		category: 'Explainable machine learning',
		groups: ['ai', 'data-science'],
		thumbnail: 'fraud',
		technologies: ['scikit-learn', 'SMOTE', 'SHAP', 'pandas', 'Jupyter'],
		links: [
			{ label: 'Repository', url: 'https://github.com/nazishatta/Explainable-Credit-Card-Fraud-Detection-with-Machine-Learning-and-SHAP' },
		],
	},
	{
		title: 'Reddit AI Job Anxiety ML Pipeline',
		description: 'An individual ML contribution to a larger group study, processing a Reddit corpus with Spark, weak supervision, temporal evaluation, calibrated SVM, and intensity scoring.',
		category: 'Large-scale NLP',
		groups: ['ai', 'data-science', 'data-engineering'],
		thumbnail: 'nlp',
		technologies: ['Apache Spark', 'AWS S3', 'TF-IDF', 'scikit-learn', 'NLP'],
		links: [
			{ label: 'Repository', url: 'https://github.com/nazishatta/Reddit-AI-Job-Anxiety-ML' },
		],
	},
];

export const expertiseGroups = [
	{ title: 'Data Science & Statistics', items: ['Applied Statistics', 'Exploratory Analysis', 'Experimental Design', 'Predictive Modeling'] },
	{ title: 'AI & Machine Learning', items: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'Generative AI', 'LLM Applications'] },
	{ title: 'Trustworthy & Explainable AI', items: ['Model Calibration', 'Reliability Analysis', 'Explainable AI', 'SHAP', 'Novelty Detection', 'Error Analysis'] },
	{ title: 'Healthcare & Clinical AI', items: ['Clinical Prediction', 'ECG Analysis', 'Imbalanced Learning', 'Threshold Evaluation'] },
	{ title: 'Data Engineering & MLOps', items: ['Data Pipelines', 'PySpark', 'dbt', 'Cloud Data Platforms', 'Model Tracking', 'Deployment Workflows'] },
];

export const profileFacts = {
	contactEmail: 'nazish.atta@gwmail.gwu.edu',
};