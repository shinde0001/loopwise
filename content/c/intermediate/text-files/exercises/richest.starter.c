#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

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
        return 1;
    }
    struct customer c;
    /* Read the customers here. */

    fclose(in);
    return 0;
}
