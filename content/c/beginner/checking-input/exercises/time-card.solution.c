#include <stdio.h>

int main(void) {
    int hour = 0;
    int minute = 0;
    int result = 0;

    result = scanf("%d:%d", &hour, &minute);
    printf("Time: %02d:%02d\n", hour, minute);
    printf("Values read: %d\n", result);
    return 0;
}
