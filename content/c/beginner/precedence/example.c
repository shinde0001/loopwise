#include <stdio.h>

int main(void) {
    int morning = 100;
    int evening = 50;
    int cents = 28000;
    double average = (morning + evening) / 2.0;
    int fee = 50 + cents * 2 / 100;
    int left = 100000 - cents - fee;

    printf("Average: %.2f\n", average);
    printf("Fee: %d cents\n", fee);
    printf("Left: %d cents\n", left);
    printf("Change: %d\n", -morning + evening);
    return 0;
}
