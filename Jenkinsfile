pipeline {
    agent any
    environment {
        AWS_REGION='ap-south-2'
        ECR='301301199907.dkr.ecr.ap-south-2.amazonaws.com'
        WEB_REPO='301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-app'
        API_REPO='301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-api'
    
    }

    stages {
        stage('Test') {
            agent {
                docker {
                    image 'node:20-alpine'
                    args '-e HOME=/tmp'
                    reuseNode true
                }
            }

            steps {
              dir('api') {
                  sh 'npm install'
                  sh 'node --version'
                }
            }
        }

        stage('Build Image') {
            steps {
                sh 'docker build -t ${WEB_REPO}:${BUILD_NUMBER} .'
                sh 'docker build -t ${API_REPO}:${BUILD_NUMBER} ./api'
<<<<<<< HEAD
=======
            }
        }
        stage('push to ECR') {
            steps {
                sh '''
                    aws ecr get-login-password --region ap-south-2 | docker login --username AWS --password-stdin 301301199907.dkr.ecr.ap-south-2.amazonaws.com
                    aws ecr get-login-password --region ap-south-2 | docker login --username AWS --password-stdin 301301199907.dkr.ecr.ap-south-2.amazonaws.com
                    docker tag ${API_REPO}:${BUILD_NUMBER} 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-api:latest
                    docker tag ${WEB_REPO}:${BUILD_NUMBER} 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-app:latest
                    docker push 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-api:latest
                    docker push 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-app:latest
                '''
>>>>>>> e6afa73 (jenkinsfile to ECR repo)
            }
        }
    }
         stage('push to ECR') {
            steps {
                sh '''
                    aws ecr get-login-password --region ap-south-2 | docker login --username AWS --password-stdin 301301199907.dkr.ecr.ap-south-2.amazonaws.com
                    aws ecr get-login-password --region ap-south-2 | docker login --username AWS --password-stdin 301301199907.dkr.ecr.ap-south-2.amazonaws.com
                    docker tag ${API_REPO}:${BUILD_NUMBER} 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-api:latest
                    docker tag ${WEB_REPO}:${BUILD_NUMBER} 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-app:latest
                    docker push 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-api:latest
                    docker push 301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-app:latest
                '''
            }
        }

    post {
        always {
             echo "CI finished"
        }
    }
}
