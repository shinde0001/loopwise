#include <stdio.h>

char *text(int x) {
    static char buf[32];
    snprintf(buf, sizeof buf, "balance: %d", x);
    return buf;
}

int main(void) {
    char *first = text(100);
    char *second = text(250);
    printf("%s | %s\n", first, second);
    return 0;
}
