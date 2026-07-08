
#!/bin/sh

set -e



if [ "$1" = "npm" ] || [ "$1" = "npx" ]; then

  npx prisma migrate deploy

  exec "$@"

fi



npx prisma migrate deploy

exec "$@"
