#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

void save_one(const struct customer *c) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return;
    }
    fprintf(out, "%s %d\n", c->name, c->balance);
    fclose(out);
}

int main(void) {
    struct customer list[3] = {{"Nora", 240}, {"Ben", 75}, {"Ada", 1200}};
    for (int i = 0; i < 3; i++) {
        save_one(&list[i]);
    }

    char line[80];
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        return 1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        printf("%s", line);
    }
    fclose(in);
    return 0;
}
