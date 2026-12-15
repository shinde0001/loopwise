#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const char *text = "12OO";
    char *end;
    long value = strtol(text, &end, 10);
    printf("value %ld, %td signs used, rest [%s]\n", value, end - text, end);
    if (end == text) {
        printf("No number at all\n");
    } else if (*end != '\0') {
        printf("Something follows the number\n");
    } else {
        printf("A clean number\n");
    }
    return 0;
}
