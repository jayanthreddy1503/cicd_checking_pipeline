pipeline {
    agent any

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
                sh 'docker build -t my-app:${BUILD_NUMBER} .'
            }
        }
    }

    post {
        always {
            sh 'echo "CI finished"'
        }
    }
}
