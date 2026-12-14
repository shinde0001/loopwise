#include <stdio.h>

int main(void) {
    char answer = 'y';

    switch (answer) {
        case 'y' || 'Y':
            printf("Paying out\n");
            break;
        default:
            printf("Please press y or n\n");
    }
    return 0;
}
