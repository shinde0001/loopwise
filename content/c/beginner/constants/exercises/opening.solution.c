#include <stdio.h>

#define BOXES 4
#define NOTES_PER_BOX 2500

int main(void) {
    printf("Boxes: %d\n", BOXES);
    printf("Notes: %d\n", BOXES * NOTES_PER_BOX);
    return 0;
}
