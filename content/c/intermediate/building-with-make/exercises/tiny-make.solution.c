#include <stdio.h>

/* The places in the array times. 0 means: this file does not exist. */
enum file { MAIN_C, FEES_C, REPORT_C, FEES_H, REPORT_H, MAIN_O, FEES_O, REPORT_O, ATM, FILE_COUNT };

struct rule {
    enum file target;
    enum file deps[3];
    int dep_count;
    const char *command;
};

static const struct rule objects[3] = {
    { MAIN_O, { MAIN_C, FEES_H, REPORT_H }, 3, "gcc -c main.c" },
    { FEES_O, { FEES_C, FEES_H }, 2, "gcc -c fees.c" },
    { REPORT_O, { REPORT_C, REPORT_H }, 2, "gcc -c report.c" },
};
static const struct rule program = { ATM, { MAIN_O, FEES_O, REPORT_O }, 3, "gcc main.o fees.o report.o -o atm" };

/* Runs the command of r if its target is missing or older than a prerequisite.
   A file that is built gets the time *clock + 1, the newest of all. Returns 1 if it ran. */
int update(const struct rule *r, int times[], int *clock) {
    int old = times[r->target] == 0;
    for (int i = 0; i < r->dep_count; i++) {
        if (times[r->deps[i]] > times[r->target]) {
            old = 1;
        }
    }
    if (old) {
        printf("%s\n", r->command);
        *clock = *clock + 1;
        times[r->target] = *clock;
        return 1;
    }
    return 0;
}

int main(void) {
    int times[FILE_COUNT];
    int clock = 0;
    for (int i = 0; i < FILE_COUNT; i++) {
        scanf("%d", &times[i]);
        if (times[i] > clock) {
            clock = times[i];
        }
    }
    int ran = 0;
    for (int i = 0; i < 3; i++) {
        ran = ran + update(&objects[i], times, &clock);
    }
    ran = ran + update(&program, times, &clock);
    if (ran == 0) {
        printf("make: 'atm' is up to date.\n");
    }
    return 0;
}
