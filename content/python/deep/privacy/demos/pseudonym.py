import hashlib
import hmac

KEY = b"a secret that lives in a safe place, not in the code"  # a stand-in


def pseudonym(member, key):
    return hmac.new(key, member.encode(), hashlib.sha256).hexdigest()[:8]


plain = hashlib.sha256(b"M0142").hexdigest()[:8]
print("plain hash of M0142:", plain)
print("with the key:       ", pseudonym("M0142", KEY))
print("same member again:  ", pseudonym("M0142", KEY))
print("another member:     ", pseudonym("M0143", KEY))
# Anybody can try every member number against the plain hash:
for number in range(140, 145):
    guess = f"M0{number}"
    if hashlib.sha256(guess.encode()).hexdigest()[:8] == plain:
        print("found by trying numbers:", guess)
