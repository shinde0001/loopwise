#include <stdio.h>

void fee(int n) {
    int doubled = n * 2;
    printf("fee %d gives %d\n", n, doubled);
}

void report(void) {
    int day = 7;
    printf("report for day %d\n", day);
    fee(1);
    fee(2);
}

int main(void) {
    int branch = 3;
    report();
    printf("branch %d done\n", branch);
    return 0;
}
