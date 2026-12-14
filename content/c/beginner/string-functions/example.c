#include <stdio.h>
#include <string.h>

int main(void) {
    const char stored[5] = "0042";
    char typed[20] = "";

    printf("PIN?\n");
    scanf("%19s", typed);

    if (strlen(typed) != 4) {
        printf("A PIN has 4 digits, not %zu signs\n", strlen(typed));
    } else if (strcmp(typed, stored) == 0) {
        printf("Welcome\n");
    } else {
        printf("Wrong PIN\n");
    }
    return 0;
}
