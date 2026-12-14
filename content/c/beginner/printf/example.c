#include <stdio.h>

int main(void) {
    int machine = 7;
    int hour = 9;
    int minute = 5;
    double withdrawal = 240.0;
    double fee = 2.5;

    printf("Machine %03d     %02d:%02d\n", machine, hour, minute);
    printf("Withdrawal %10.2f\n", withdrawal);
    printf("Fee        %10.2f\n", fee);
    printf("Total      %10.2f\n", withdrawal + fee);
    printf("Daily limit used: 48%%\n");
    return 0;
}
