#include <stdio.h>

int main(void) {
    char stored[5] = "4711";
    char typed[5] = "4711";

    if (typed == stored) {
        printf("Welcome\n");
    } else {
        printf("Wrong PIN\n");
    }
    return 0;
}
