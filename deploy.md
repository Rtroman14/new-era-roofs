## Login

gcloud auth application-default login
gcloud config set account ryan@roofera.ai
gcloud config set project roofera

gcloud run deploy new-era-roofs \
 --allow-unauthenticated \
 --region=us-central1 \
 --timeout=300s \
 --env-vars-file=.env.yaml
