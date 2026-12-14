#include <stdio.h>

int main(void) {
    int notes = 0;
    int room = 0;

    scanf("%d %d", &notes, &room);
    double percent = notes * 100.0 / room;
    int rounded = (int)(percent + 0.5);

    printf("Full: %.1f%%\n", percent);
    printf("Rounded: %d%%\n", rounded);
    return 0;
}
