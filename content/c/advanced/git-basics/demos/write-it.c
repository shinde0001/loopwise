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

static int count = 0;
static struct commit history[10];

static void commit(const char *snapshot, const char *message) {
    unsigned before = count > 0 ? history[count - 1].id : 0;
    history[count].id = fingerprint(snapshot, before);
    history[count].parent = count - 1;
    history[count].message = message;
    count++;
}

int main(void) {
    commit("return amount / 20;", "Add the fee rule");
    commit("if (amount <= 100) return 2;", "Cheap fee for small amounts");
    /* add a third commit here: the limit of 50 */
    for (int i = count - 1; i >= 0; i = history[i].parent) {
        printf("%08x %s\n", history[i].id, history[i].message);
    }
    return 0;
}
