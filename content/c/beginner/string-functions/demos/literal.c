#include <stdio.h>

int main(void) {
    char answer[5] = "yes";

    if (answer == "yes") {
        printf("Confirmed\n");
    } else {
        printf("Cancelled\n");
    }
    return 0;
}
