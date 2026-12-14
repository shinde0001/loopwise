#include <stdio.h>

int main(void) {
    char answer = 'Y';

    switch (answer) {
        case 'y':
        case 'Y':
            printf("Paying out\n");
            break;
        case 'n':
        case 'N':
            printf("Cancelled\n");
            break;
        default:
            printf("Please press y or n\n");
    }
    return 0;
}
