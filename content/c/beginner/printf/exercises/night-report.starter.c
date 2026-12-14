#include <stdio.h>

int main(void) {
    int first_machine = 7;
    int first_notes = 1236;
    double first_full = 61.8;
    int second_machine = 104;
    int second_notes = 98;
    double second_full = 4.9;

    printf("Machine|  Notes|  Full\n");
    printf("%d|%d|%f\n", first_machine, first_notes, first_full);
    printf("%d|%d|%f\n", second_machine, second_notes, second_full);
    return 0;
}
