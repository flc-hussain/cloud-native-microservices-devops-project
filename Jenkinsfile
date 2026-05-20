pipeline {
    agent any

    environment {
        DOCKERHUB_USERNAME = 'hussain922'
        IMAGE_TAG = 'v1'
        KUBE_NAMESPACE = 'development'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'
                sh 'cd src/user-service && npm install'
                sh 'cd src/product-service && npm install'
                sh 'cd src/order-service && npm install'
                sh 'cd src/notification-service && npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests...'
                sh 'cd src/user-service && npm test'
                sh 'cd src/product-service && npm test'
                sh 'cd src/order-service && npm test'
                sh 'cd src/notification-service && npm test'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker images...'
                sh 'docker build -t $DOCKERHUB_USERNAME/user-service:$IMAGE_TAG ./src/user-service'
                sh 'docker build -t $DOCKERHUB_USERNAME/product-service:$IMAGE_TAG ./src/product-service'
                sh 'docker build -t $DOCKERHUB_USERNAME/order-service:$IMAGE_TAG ./src/order-service'
                sh 'docker build -t $DOCKERHUB_USERNAME/notification-service:$IMAGE_TAG ./src/notification-service'
                sh 'docker build -t $DOCKERHUB_USERNAME/frontend:$IMAGE_TAG ./src/frontend'
            }
        }

        stage('Docker Push') {
            steps {
                echo 'Pushing Docker images to Docker Hub...'
                sh 'docker push $hussain922/user-service:$IMAGE_TAG'
                sh 'docker push $hussain922/product-service:$IMAGE_TAG'
                sh 'docker push $hussain922/order-service:$IMAGE_TAG'
                sh 'docker push $hussain922/notification-service:$IMAGE_TAG'
                sh 'docker push $hussain922/frontend:$IMAGE_TAG'
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                echo 'Deploying to Kubernetes development namespace...'
                sh 'kubectl apply -f k8s/namespaces.yaml'
                sh 'kubectl apply -f k8s/configmap.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/secret.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/user-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/product-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/order-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/notification-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/frontend-deployment.yaml -n $KUBE_NAMESPACE'
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Verifying Kubernetes deployment...'
                sh 'kubectl get pods -n $KUBE_NAMESPACE'
                sh 'kubectl get svc -n $KUBE_NAMESPACE'
                sh 'kubectl rollout status deployment/user-service -n $KUBE_NAMESPACE'
                sh 'kubectl rollout status deployment/product-service -n $KUBE_NAMESPACE'
                sh 'kubectl rollout status deployment/order-service -n $KUBE_NAMESPACE'
                sh 'kubectl rollout status deployment/notification-service -n $KUBE_NAMESPACE'
                sh 'kubectl rollout status deployment/frontend -n $KUBE_NAMESPACE'
            }
        }

        stage('Notification') {
            steps {
                echo 'Pipeline completed successfully. Deployment is successful.'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: CI/CD pipeline completed.'
        }

        failure {
            echo 'FAILED: Use kubectl rollout undo deployment/<deployment-name> -n development for rollback.'
        }
    }
}