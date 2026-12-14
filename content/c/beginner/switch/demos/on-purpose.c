#include <stdio.h>

int main(void) {
    char card = 'G';

    switch (card) {
        case 'G':
            printf("Free parking\n");
            // fall through
        case 'S':
            printf("No fees\n");
            break;
        default:
            printf("Normal conditions\n");
    }
    return 0;
}
