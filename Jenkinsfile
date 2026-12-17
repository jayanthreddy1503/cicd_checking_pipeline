pipeline {
    agent any

    options {
        skipDefaultCheckout(false)
    }

    stages {
        stage('Validate Compose') {
            steps {
                sh 'docker compose config'
            }
        }

        stage('Install API Dependencies') {
            steps {
                dir('api') {
                    sh 'npm install'
                }
            }
        }

        stage('Build Images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose up -d'
            }
        }
    }

    post {
        always {
            sh 'docker compose down --remove-orphans --volumes || true'
            echo 'CI finished'
        }
    }
}