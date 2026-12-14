#include <stdio.h>

int main(void) {
    int machine = 0;
    int hour = 0;
    int minute = 0;

    scanf("%d %d %d", &machine, &hour, &minute);
    printf("Machine %03d opens at %02d:%02d\n", machine, hour, minute);
    return 0;
}
