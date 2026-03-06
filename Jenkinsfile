pipeline {
  agent any

  options {
    buildDiscarder(logRotator(numToKeepStr: '20'))
    timeout(time: 30, unit: 'MINUTES')
    timestamps()
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'npm install'
        sh 'npx playwright install chromium --with-deps'
      }
    }

    stage('E2E Tests') {
      steps {
        sh 'npx playwright test'
      }
      post {
        always {
          testNG reportFilenamePattern: '**/testng-results.xml'
          archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
          archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
          archiveArtifacts artifacts: 'TEST_REPORT.md', allowEmptyArchive: true
          archiveArtifacts artifacts: 'TEST_CASES_SUMMARY.md', allowEmptyArchive: true
          archiveArtifacts artifacts: 'test-report.csv', allowEmptyArchive: true
        }
      }
    }
  }

  post {
    always {
      echo "E2E test run finished. Check TEST_REPORT.md and playwright-report for details."
    }
    failure {
      echo "Some tests failed. See TEST_REPORT.md for failed count and ISSUES.md for application issues."
    }
  }
}
