#include <stdio.h>
#include <stdlib.h>

int main(void) {
    long lost = 0;
    for (int request = 1; request <= 10000; request++) {
        int *report = malloc(1000 * sizeof *report);
        if (report == NULL) {
            return 1;
        }
        report[0] = request;
        lost = lost + 1000 * (long)sizeof *report;
    }
    printf("%ld bytes reserved, and nothing leads to them\n", lost);
    return 0;
}
