pipeline {
    agent any
    environment {
        MY_CUSTOM_VAR = "hello"
        IMAGE_TAG     = "${env.BUILD_NUMBER}"   // uses Jenkins’ build number
    }
    stages {
        stage('Show Vars') {
            steps {
                echo "Build number is ${env.BUILD_NUMBER}"
                echo "Branch is ${env.BRANCH_NAME}"
                echo "Custom var: ${env.MY_CUSTOM_VAR}"
            }
        }
    }
}
