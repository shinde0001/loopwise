#include <stdio.h>
#include <string.h>

#define MAX 20

struct commit {
    unsigned id;
    char text[80];
};

unsigned fingerprint(const char *text, unsigned seed) {
    unsigned h = 2166136261u ^ seed;
    for (const char *p = text; *p != '\0'; p++) {
        h = (h ^ (unsigned char)*p) * 16777619u;
    }
    return h;
}

int main(void) {
    struct commit history[MAX];
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1 || n > MAX) {
        return 1;
    }
    char line[200];
    fgets(line, sizeof line, stdin); /* the rest of the first line */
    for (int i = 0; i < n; i++) {
        if (fgets(line, sizeof line, stdin) == NULL) {
            return 1;
        }
        line[strcspn(line, "\n")] = '\0';
        /* Store the text. The id comes from the text and from the id of the commit before (0 for the first). */
        strcpy(history[i].text, line);
        history[i].id = fingerprint(line, i > 0 ? history[i - 1].id : 0);
    }
    /* Print the log: newest first, one line per commit: the id in 8 hex digits, a space, the text. */
    for (int i = n - 1; i >= 0; i--) {
        printf("%08x %s\n", history[i].id, history[i].text);
    }
    return 0;
}
