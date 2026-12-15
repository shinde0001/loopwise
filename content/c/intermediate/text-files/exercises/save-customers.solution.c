#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

/* Shows the file. Do not change it. */
void show_file(const char *path) {
    char line[100];
    FILE *in = fopen(path, "r");
    if (in == NULL) {
        printf("No file\n");
        return;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        printf("%s", line);
    }
    fclose(in);
}

/* Writes one line per customer: the name, a space, the balance.
   Returns 1 if it worked, and 0 if the file cannot be opened. */
int save(const struct customer *list, int n, const char *path) {
    FILE *out = fopen(path, "w");
    if (out == NULL) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        fprintf(out, "%s %d\n", list[i].name, list[i].balance);
    }
    fclose(out);
    return 1;
}

int main(void) {
    struct customer list[10];
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 0 || n > 10) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%19s %d", list[i].name, &list[i].balance) != 2) {
            return 1;
        }
    }
    if (save(list, n, "customers.txt")) {
        printf("Saved %d customers\n", n);
    } else {
        printf("Not saved\n");
    }
    show_file("customers.txt");
    return 0;
}
