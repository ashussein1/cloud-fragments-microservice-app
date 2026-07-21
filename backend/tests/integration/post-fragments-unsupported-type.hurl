# Confirm that posting an unsupported Content-Type produces a 415 error
POST http://localhost:8080/v1/fragments
Content-Type: application/xml
[BasicAuth]
user1@email.com:password1
`<xml>unsupported</xml>`

# We expect an HTTP 415 Unsupported Media Type
HTTP/1.1 415
