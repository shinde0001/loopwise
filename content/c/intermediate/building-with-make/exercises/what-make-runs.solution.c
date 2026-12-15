#include <stdio.h>
#include <string.h>

struct rule {
    const char *object;
    const char *source;
    const char *deps[3];
};

static const struct rule rules[3] = {
    { "main.o", "main.c", { "main.c", "fees.h", "report.h" } },
    { "fees.o", "fees.c", { "fees.c", "fees.h", NULL } },
    { "report.o", "report.c", { "report.c", "report.h", NULL } },
};

/* 1 if the rule lists the file name among its prerequisites */
int depends_on(const struct rule *r, const char *file) {
    for (int i = 0; i < 3; i++) {
        if (r->deps[i] != NULL && strcmp(r->deps[i], file) == 0) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    char changed[40];
    scanf("%39s", changed);
    int compiled = 0;
    for (int i = 0; i < 3; i++) {
        if (depends_on(&rules[i], changed)) {
            printf("gcc -c %s\n", rules[i].source);
            compiled = compiled + 1;
        }
    }
    if (compiled > 0) {
        printf("gcc main.o fees.o report.o -o atm\n");
    } else {
        printf("make: 'atm' is up to date.\n");
    }
    return 0;
}
