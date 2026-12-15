#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *report = malloc(3 * sizeof *report);
    if (report == NULL) {
        return 1;
    }
    int *copy = report;
    report[0] = 120;
    printf("%d\n", copy[0]);
    free(report);
    free(copy);
    return 0;
}
