#include <stdio.h>
#include <stdlib.h>

int *make_report(int customers) {
    int *report = malloc(customers * sizeof *report);
    if (report != NULL) {
        report[0] = customers;
    }
    return report;
}

int main(void) {
    for (int request = 1; request <= 3; request++) {
        int *report = make_report(1000);
        if (report == NULL) {
            return 1;
        }
        printf("Report %d for %d customers\n", request, report[0]);
    }
    return 0;
}
