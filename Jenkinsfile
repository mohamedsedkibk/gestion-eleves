pipeline {
    agent any

    environment {
      IMAGE= 'gestion-eleves'
      CONTAINER = 'gestion-eleves-test'
        PORT = '8090'
    } 
    stages{
         stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Setup') {
            steps {
                bat 'docker --version'
                bat 'node --version'
                bat 'if not exist artifacts mkdir artifacts'
            }
        }
       stage('Build') {
            steps {
                bat 'docker build -t %IMAGE% .'
            }
        } 
        stage('Run') {
            steps {
                bat 'docker run -d --name %CONTAINER% -p %PORT%:3000 %IMAGE%'
                sleep 5
            }
        }
        stage('Smoke Test') {
            steps {
                bat 'node scripts/smoke.js http://localhost:%PORT%'
            }
        }
         stage('Archive Artifacts') {
            steps {
                bat 'docker logs %CONTAINER% > artifacts\\app-logs.txt 2>&1'
                bat 'echo Job %JOB_NAME% - Build %BUILD_NUMBER% - Image %IMAGE% > artifacts\\rapport.txt'
                archiveArtifacts artifacts: 'artifacts/**'
            }
        }

    }
     post {
        always {
            bat 'docker rm -f %CONTAINER% || exit /b 0'
        }
        failure {
            archiveArtifacts artifacts: 'artifacts/**', allowEmptyArchive: true
        }
    }
}