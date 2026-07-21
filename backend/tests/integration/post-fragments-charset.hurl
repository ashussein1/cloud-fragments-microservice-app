# Confirm posting a fragment Content-Type with charset works
POST http://localhost:8080/v1/fragments
Content-Type: text/plain; charset=utf-8
[BasicAuth]
user1@email.com:password1
`This is a fragment!`

HTTP/1.1 201
[Asserts]
# It should strip the charset and just save text/plain
jsonpath "$.fragment.type" == "text/plain"
