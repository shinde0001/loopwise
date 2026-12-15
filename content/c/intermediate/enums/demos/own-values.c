#include <stdio.h>

enum note { NOTE_TEN = 10, NOTE_TWENTY = 20, NOTE_FIFTY = 50 };
enum level { LEVEL_LOW = 1, LEVEL_MIDDLE, LEVEL_HIGH, LEVEL_TOP = 10, LEVEL_BEYOND };

int main(void) {
    printf("%d %d %d\n", NOTE_TEN, NOTE_TWENTY, NOTE_FIFTY);
    printf("%d %d %d %d %d\n", LEVEL_LOW, LEVEL_MIDDLE, LEVEL_HIGH, LEVEL_TOP, LEVEL_BEYOND);
    printf("%d\n", NOTE_FIFTY * 2 + LEVEL_HIGH);
    return 0;
}
