pipeline {
    agent any

    environment {
      IMAGE= 'gestion-eleves'
      CONTAINER = 'gestion-eleves-test'
        PORT = '8090'
        VERSION= "${env.TAG_NAME ? env.TAG_NAME.substring(1) : 'dev'}"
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
            parallel {
                stage('Node 22') {
                    steps {
                        bat 'docker build --build-arg NODE_VERSION=22 --build-arg APP_VERSION=%VERSION% -t %IMAGE%:node22 .'
                    }
                }
                stage('Node 24') {
                    steps {
                        bat 'docker build --build-arg NODE_VERSION=24 --build-arg APP_VERSION=%VERSION% -t %IMAGE%:node24 .'
                    }
                }
            }
        }
        stage('Run') {
            steps {
                bat 'docker run -d --name %CONTAINER% -p %PORT%:3000 %IMAGE%:node24'
                sleep 5
                  
            }
        }
        stage('Smoke Test') {
            steps {
                bat 'node scripts/smoke.js http://localhost:%PORT%'
            }
        }
        stage('Image versionnee') {
            when { buildingTag() }
            steps {
                bat 'docker tag %IMAGE%:node24 %IMAGE%:%VERSION%'
            }
        }
         stage('Archive Artifacts') {
            steps {
                bat 'docker logs %CONTAINER% > artifacts\\app-logs.txt 2>&1'
                bat 'echo Job %JOB_NAME% - Build %BUILD_NUMBER% - Image %IMAGE% - Version %VERSION% > artifacts\\rapport.txt'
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