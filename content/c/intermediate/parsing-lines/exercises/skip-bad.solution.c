#include <stdio.h>

/* Copies what the test types into a file. Do not change it. */
void make_file(const char *path) {
    char line[100];
    FILE *out = fopen(path, "w");
    if (out == NULL) {
        return;
    }
    while (fgets(line, sizeof line, stdin) != NULL) {
        fputs(line, out);
    }
    fclose(out);
}

int main(void) {
    make_file("customers.txt");
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        perror("customers.txt");
        return 1;
    }
    char line[100];
    char name[20];
    int balance = 0;
    int good = 0;
    int bad = 0;
    int total = 0;
    while (fgets(line, sizeof line, in) != NULL) {
        if (sscanf(line, "%19s %d", name, &balance) == 2) {
            good++;
            total = total + balance;
        } else {
            bad++;
        }
    }
    fclose(in);
    printf("Good: %d, bad: %d, total: %d\n", good, bad, total);
    return 0;
}
