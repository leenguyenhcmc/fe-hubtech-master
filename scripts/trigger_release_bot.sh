#!/bin/sh


usage() 
{
    echo "Syntax: ./trigger_release_bot.sh  <service location>  <image tag> <repo argo env> <author> <service>"
    echo "Ex: ./trigger_release_bot.sh ./release-bot abcxyz  hub-tech-jsc/helm/argo-application DevOps release-bot"
    echo "Ex: ./trigger_release_bot.sh ./release-bot abcxyz  hub-tech-jsc/helm/argo-application-dev DevOps release-bot"
}

#  check argc
if [ $# -lt 5 ]; then
    echo "Need parameters <service location>, <image tag>, <repo argo env>, <author> and <service>"
    usage
    exit 1
fi

SERVICE_LOCATION=$1
IMAGE_TAG=$2
REPO=$3
AUTHOR_COMMIT=$4
SERVICE=$5

echo "Author commit: ${AUTHOR_COMMIT}"
echo "Service: ${SERVICE}"
echo "Image Tag: ${IMAGE_TAG}"
echo "Service location: ${SERVICE_LOCATION}"
echo "Argo repo: ${REPO}"

HOST_RELEASEBOT="release.prod.hubhub.asia/release_image"
# HOST_RELEASEBOT="localhost:8080/release_image"
CMD_OPTION="--fail"
CMD_OPTION_DEBUG="-v"

CMD_EXEC=`curl ${CMD_OPTION} \
    --location --request POST "${HOST_RELEASEBOT}" \
    --header 'Content-Type: application/json' \
    --data-raw '{ \
            "git_server": "gitlab.com", \
            "repo_url": "'${REPO}'", \
            "path": "'${SERVICE_LOCATION}'", \
            "branch": "master", \
            "field_values": [{ \
                "file": "values.yaml", \
                "values": { \
                        "image.tag": "'$IMAGE_TAG'" \
                    } \
                } \
            ], \
            "created_by": "'$AUTHOR_COMMIT'", \
            "commit_msg": " svc '$SERVICE' tag '$IMAGE_TAG' "
        }'`

# echo $CMD_EXEC


