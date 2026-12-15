// file: fees.c
double fee_percent(void) {
    return 1.5;
}
// file: main.c
#include <stdio.h>

int main(void) {
    printf("Fee: %.1f percent\n", fee_percent());
    return 0;
}
