#include <stdio.h>
#include <string.h>

/* Returns the fingerprint of the text: start with 2166136261u, and for every character
   do  h = (h ^ (unsigned char)c) * 16777619u. */
unsigned fingerprint(const char *text) {
    unsigned h = 2166136261u;
    for (const char *p = text; *p != '\0'; p++) {
        h = (h ^ (unsigned char)*p) * 16777619u;
    }
    return h;
}

int main(void) {
    char line[200];
    if (fgets(line, sizeof line, stdin) == NULL) {
        return 1;
    }
    line[strcspn(line, "\n")] = '\0';
    printf("%08x\n", fingerprint(line));
    return 0;
}
