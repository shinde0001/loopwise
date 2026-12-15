#include <stdio.h>

int main(void) {
    const char *menu[] = {"Balance", "Withdraw", "Deposit", NULL};

    for (const char **item = menu; *item != NULL; item++) {
        printf("%td: %s\n", item - menu, *item);
    }
    return 0;
}
