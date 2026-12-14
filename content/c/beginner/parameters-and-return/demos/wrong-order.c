#include <stdio.h>

int notes_needed(int amount, int note) {
    return amount / note;
}

int main(void) {
    printf("%d notes\n", notes_needed(240, 20));
    printf("%d notes\n", notes_needed(20, 240));
    return 0;
}
