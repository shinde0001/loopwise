#include <stdio.h>

unsigned fingerprint(const char *text, unsigned seed) {
    unsigned h = 2166136261u ^ seed;
    for (const char *p = text; *p != '\0'; p++) {
        h = (h ^ (unsigned char)*p) * 16777619u;
    }
    return h;
}

int main(void) {
    printf("%08x\n", fingerprint("return amount / 20;", 0));
    printf("%08x\n", fingerprint("return amount / 20;", 0));
    printf("%08x\n", fingerprint("return amount / 25;", 0));
    return 0;
}
