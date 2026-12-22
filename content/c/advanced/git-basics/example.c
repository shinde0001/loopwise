#include <stdio.h>

struct commit {
    unsigned id;
    int parent;
    const char *message;
};

unsigned fingerprint(const char *text, unsigned seed) {
    unsigned h = 2166136261u ^ seed;
    for (const char *p = text; *p != '\0'; p++) {
        h = (h ^ (unsigned char)*p) * 16777619u;
    }
    return h;
}

int main(void) {
    const char *snapshots[3] = {
        "return amount / 20;",
        "if (amount <= 100) return 2;",
        "if (amount > 1000) return 50;",
    };
    const char *messages[3] = {"Add the fee rule", "Cheap fee for small amounts", "Limit the fee to 50"};
    struct commit history[3];
    int count = 0;
    for (int i = 0; i < 3; i++) {
        unsigned before = count > 0 ? history[count - 1].id : 0;
        history[count].id = fingerprint(snapshots[i], before);
        history[count].parent = count - 1;
        history[count].message = messages[i];
        count++;
    }
    for (int i = count - 1; i >= 0; i = history[i].parent) {
        printf("%08x %s\n", history[i].id, history[i].message);
    }
    return 0;
}
