# Confirm that posting a fragment when not authenticated produces a 401 error
POST http://localhost:8080/v1/fragments
Content-Type: text/plain
# Notice we are NOT including the [BasicAuth] section here!
`This is a fragment!`

# We expect an HTTP 401 Unauthorized
HTTP/1.1 401
