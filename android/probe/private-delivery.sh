#!/usr/bin/env bash
# Only the public transport certificate may enter the workflow.
set -euo pipefail
umask 077
case "${1:-}" in
  prepare)
    [[ $# == 2 && ! -e "$2" ]]
    mkdir -m 700 "$2"
    cd "$2"
    printf '%s' "${RECIPIENT_DER:?Missing public recipient certificate}" | base64 -d > recipient.der
    openssl x509 -inform DER -in recipient.der -out recipient.pem
    # Reject extra recipients, noncanonical encoding and appended data.
    openssl x509 -in recipient.pem -outform DER | cmp - recipient.der
    openssl x509 -in recipient.pem -checkend 0 -noout
    openssl x509 -in recipient.pem -pubkey -noout | openssl rsa -pubin -noout
    openssl x509 -in recipient.pem -noout -fingerprint -sha256
    ;;
  encrypt)
    [[ $# == 4 && -s "$2/recipient.pem" && -s "$3" && ! -e "$4" ]]
    openssl cms -encrypt -binary -aes-256-gcm -in "$3" -outform DER \
      -out "$4" -recip "$2/recipient.pem" -keyopt rsa_padding_mode:oaep \
      -keyopt rsa_oaep_md:sha256
    test -s "$4"
    ;;
  *) exit 2 ;;
esac
