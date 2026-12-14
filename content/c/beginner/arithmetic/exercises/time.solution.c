#include <stdio.h>

int main(void) {
    int seconds = 0;

    scanf("%d", &seconds);
    int hours = seconds / 3600;
    seconds = seconds % 3600;
    int minutes = seconds / 60;
    seconds = seconds % 60;

    printf("%d h %d min %d s\n", hours, minutes, seconds);
    return 0;
}
