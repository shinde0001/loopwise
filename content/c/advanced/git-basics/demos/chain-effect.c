#include <stdio.h>

unsigned fingerprint(const char *text, unsigned seed) {
    unsigned h = 2166136261u ^ seed;
    for (const char *p = text; *p != '\0'; p++) {
        h = (h ^ (unsigned char)*p) * 16777619u;
    }
    return h;
}

static void show(const char *first) {
    const char *snapshots[3] = {first, "if (amount <= 100) return 2;", "if (amount > 1000) return 50;"};
    unsigned id = 0;
    for (int i = 0; i < 3; i++) {
        id = fingerprint(snapshots[i], id);
        printf(i == 0 ? "%08x" : " %08x", id);
    }
    printf("\n");
}

int main(void) {
    show("return amount / 20;");
    show("return amount / 25;");
    return 0;
}
