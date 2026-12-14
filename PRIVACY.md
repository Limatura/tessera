# Privacy policy

Last updated: 2026-12-14

## Who operates Tessera

Tessera is self-hosted software. The Tessera project distributes the software
but does not operate a general hosted file-sharing service. Each person or
organization that runs a Tessera server (the “operator”) decides who can use
that server, what data it collects, where it stores data, and how long it keeps
it. The operator is responsible for answering privacy requests about that
instance.

This policy describes data handled by the Tessera command-line client and by a
server running the software. An operator may have additional practices; read
the privacy information provided by the particular instance you use.

## Information sent to a server

When you upload using the CLI, it sends the files or note you selected and the
information needed to create the share. Depending on the content and options,
that may include file names and paths within a shared folder, a note title or
language, a link destination, expiry and retrieval limits, and photo metadata
if you ask to keep it. The CLI does not send unrelated files on your device.

When you sign in, upload, list or delete shares, the server also receives the
requests needed to provide those features. This includes your network address
and request metadata. If you use `tess login`, the CLI identifies itself to the
server as “tessera CLI on” your machine's hostname when that hostname can be
read.

If you provide an API token, the CLI sends it to the server it was issued for
over the connection. The CLI saves the token as plain text in its local
configuration file (`config.toml` in the operating system's Tessera
configuration directory). On Unix-like systems, the file is written with
owner-only permissions. On Windows, it is protected by the permissions of
your Windows profile and configuration directory. The token is not encrypted
by the CLI; protect that file and revoke a token with the server operator if
you believe it was exposed.

For an interrupted file upload, the CLI may keep temporary resume state under
its local Tessera state directory. An encrypted upload's state includes the
key and nonce needed to continue that upload. The state file is access
restricted where the operating system supports it and is removed when the
upload finishes; you can also remove it by clearing the relevant incomplete
upload state.

## Content, encryption and server access

Without end-to-end encryption, the server processes the uploaded content and
the operator, server administrators, and storage providers may be able to
access it. A share link is a bearer credential: anyone who obtains a working
link may be able to view or download that share, subject to its password,
expiry and retrieval limits.

End-to-end encryption is optional and must be selected by the uploader. When
used by the CLI, content and supported descriptive fields are encrypted on
the user's machine before upload. The server does not receive the link key or
the share password. In link-key mode, the key is in the link fragment, which
is not sent in an HTTP request. In password mode, the server receives a
derived access token to enforce the password gate, not the password itself.
The server and storage provider cannot decrypt the encrypted content using
the stored data alone.

Encryption does not hide all information. The server still handles such
information as the uploader's network address, share code, encrypted object
sizes, file count, expiry, retrieval activity and the time of requests.
Encryption also cannot protect a key or content from someone who already has
access to the user's device or complete share link.

## Storage and other configured providers

The operator chooses the database and storage backends. Small content may be
stored in the database; other content may be stored on the server's local
filesystem or with a configured object-storage or WebDAV provider, including
S3-compatible, Azure Blob or Google Cloud Storage services. Those providers
receive the content and connection information required for their configured
role. End-to-end encryption protects content from those providers, but does
not hide the metadata described above.

If an operator enables direct browser access to a supported storage provider,
the browser may upload to or download from that provider directly. In that
case the provider receives the browser's network address. An operator may
also configure other services, such as an email relay, identity provider,
webhook destination or malware scanner; information sent to those services
depends on the feature and the operator's configuration.

## Retention and deletion

The operator sets the server's share-expiration defaults and retention
settings. Shares may also have an expiry or retrieval limit chosen by their
uploader. The server removes expired shares and their stored objects during
maintenance. Signed-in users can delete their own shares with the CLI's
`tess rm` command or through the instance's interface. A person who cannot
delete a share themselves should contact that instance's operator.

Operators configure retention for server logs and optional share-access logs.
The applicable periods therefore vary by instance. Deleting a share from
Tessera does not by itself guarantee immediate deletion from provider
versioning, backups, replicas or logs; those are controlled by the operator
and the configured providers.

To request access to or deletion of account information, contact the operator
of the instance where the account exists. The Tessera project cannot access or
delete data on independently operated servers.

## Contact

For a privacy question about a specific server or a request concerning data
stored there, contact that server's operator using the contact method they
publish. For a question about this policy or the Tessera software, use the
[Tessera project issue tracker](https://github.com/Limatura/tessera/issues).
