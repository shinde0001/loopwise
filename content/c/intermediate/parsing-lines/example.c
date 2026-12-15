#include <stdio.h>

int main(void) {
    char line[100];
    char name[20];
    int balance;
    int number = 0;
    while (fgets(line, sizeof line, stdin) != NULL) {
        number++;
        if (sscanf(line, "%19s %d", name, &balance) == 2) {
            printf("%s has %d cents\n", name, balance);
        } else {
            printf("Line %d skipped: %s", number, line);
        }
    }
    return 0;
}
