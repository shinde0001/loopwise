#include <stdio.h>
#include <string.h>

int main(void) {
    char stored[5] = "4711";
    char typed[5] = "1234";

    if (strcmp(typed, stored)) {
        printf("Welcome\n");
    }
    return 0;
}
