#include <stdio.h>

void report(int week[7]) {
    printf("In report: %zu\n", sizeof week);
}

int main(void) {
    int week[7] = {120, 40, 300, 0, 75, 60, 210};

    printf("In main: %zu\n", sizeof week);
    report(week);
    return 0;
}
