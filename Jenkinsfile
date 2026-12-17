pipeline {
    agent {
        docker {
            image 'node:20-alpine'
            args '-e HOME=/tmp'
            reuseNode true
        }
        stages{
            stage('Build') {
                steps {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
            stage('build'){
                steps {
                    sh 'docker build -t my-app .'
                }
            }
            post {
                always {
                    sh 'docker rmi my-app || true'
                    sh 'echo "ci finished"'
                }
            }    
        }   

    }
}