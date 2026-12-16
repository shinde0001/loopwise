#include <stdio.h>

char *label(int number) {
    char text[16];
    snprintf(text, sizeof text, "No. %d", number);
    return text;
}

int main(void) {
    char *shown = label(5);
    printf("[%s]\n", shown != NULL ? shown : "null");
    return 0;
}
