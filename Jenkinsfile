pipeline {
    agent any

    environment {
        AWS_REGION       = 'ap-south-2'
        ECR              = '301301199907.dkr.ecr.ap-south-2.amazonaws.com'
        WEB_REPO         = '301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-app'
        API_REPO         = '301301199907.dkr.ecr.ap-south-2.amazonaws.com/my-api'
        DEV_CLUSTER      = 'dev-cluster'          // replace if you use a different dev cluster name
        PROD_CLUSTER     = 'my-cluster'
        FRONTEND_SERVICE = 'my-app-task-service'
        BACKEND_SERVICE  = 'my-api-task-service'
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
            }
        }

        stage('Push to ECR') {
            when {
                expression {
                    def branchName = env.BRANCH_NAME ?: env.GIT_BRANCH?.replaceFirst('^(refs/remotes/)?origin/', '')
                    branchName == 'main' || branchName == 'develop'
                }
            }
            steps {
                sh '''
                    aws ecr get-login-password --region ${AWS_REGION} | docker login --username AWS --password-stdin ${ECR}
                    docker tag ${API_REPO}:${BUILD_NUMBER} ${API_REPO}:latest
                    docker tag ${WEB_REPO}:${BUILD_NUMBER} ${WEB_REPO}:latest
                    docker push ${API_REPO}:${BUILD_NUMBER}
                    docker push ${WEB_REPO}:${BUILD_NUMBER}
                    docker push ${API_REPO}:latest
                    docker push ${WEB_REPO}:latest
                '''
            }
        }

        stage('Deploy to Dev ECS') {
            when {
                expression {
                    def branchName = env.BRANCH_NAME ?: env.GIT_BRANCH?.replaceFirst('^(refs/remotes/)?origin/', '')
                    branchName == 'develop'
                }
            }
            steps {
                sh '''
                    aws ecs update-service --cluster ${DEV_CLUSTER} --service ${FRONTEND_SERVICE} --force-new-deployment --region ${AWS_REGION}
                    aws ecs update-service --cluster ${DEV_CLUSTER} --service ${BACKEND_SERVICE} --force-new-deployment --region ${AWS_REGION}
                '''
            }
        }

        stage('Deploy to Prod ECS') {
            when {
                expression {
                    def branchName = env.BRANCH_NAME ?: env.GIT_BRANCH?.replaceFirst('^(refs/remotes/)?origin/', '')
                    branchName == 'main'
                }
            }
            steps {
                input message: 'Deploy to Production ECS?'
                sh '''
                    aws ecs update-service --cluster ${PROD_CLUSTER} --service ${FRONTEND_SERVICE} --force-new-deployment --region ${AWS_REGION}
                    aws ecs update-service --cluster ${PROD_CLUSTER} --service ${BACKEND_SERVICE} --force-new-deployment --region ${AWS_REGION}
                '''
            }
        }
    }

    post {
        failure {
            echo "CI failed for branch: ${env.BRANCH_NAME ?: env.GIT_BRANCH?.replaceFirst('^(refs/remotes/)?origin/', '')}"
        }
        always {
            echo "CI finished for branch: ${env.BRANCH_NAME ?: env.GIT_BRANCH?.replaceFirst('^(refs/remotes/)?origin/', '')}"
        }
    }
}
